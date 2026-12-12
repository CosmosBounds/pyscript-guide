const idleMessage = "Здесь появится вывод программы.";
const editors = document.querySelectorAll(".editor");
const runtimeUrl = "https://pyscript.net/releases/2026.7.3/core.js";
const runnerUrl = new URL("../python/runner.py", import.meta.url);
let runtime;
let running = false;

const tokens = /(#.*?$)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\b(False|True|None|and|as|def|elif|else|for|from|if|import|in|not|or|return|while)\b|\b(print|range|len|str|int|input)\b|\b(\d+(?:\.\d+)?)\b/gm;
const tokenStyles = ["comment", "string", "keyword", "builtin", "number"];

function syncScroll(input, code, gutter) {
    code.scrollTop = input.scrollTop;
    code.scrollLeft = input.scrollLeft;
    gutter.scrollTop = input.scrollTop;
}

function paint(input, code, gutter) {
    const text = input.value;
    const fragment = document.createDocumentFragment();
    let cursor = 0;
    for (const token of text.matchAll(tokens)) {
        fragment.append(text.slice(cursor, token.index));
        const styled = document.createElement("span");
        styled.className = "syntax-" + tokenStyles[token.slice(1).findIndex(value => value !== undefined)];
        styled.textContent = token[0];
        fragment.append(styled);
        cursor = token.index + token[0].length;
    }
    fragment.append(text.slice(cursor), "\n");
    code.replaceChildren(fragment);
    const lines = text.split("\n").length;
    gutter.textContent = Array.from({ length: lines }, (_, index) => index + 1).join("\n") + "\n";
    syncScroll(input, code, gutter);
}

async function loadText(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Не удалось загрузить файл.");
    return response.text();
}

function withTimeout(promise, seconds, message) {
    let timer;
    const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(message)), seconds * 1000);
    });
    return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

async function pythonWorker() {
    if (runtime) return runtime;
    const { PyWorker } = await import(runtimeUrl);
    const starting = PyWorker(runnerUrl.href, {
        config: JSON.stringify({ sync_main_only: true }),
    });
    try {
        runtime = await withTimeout(starting, 60, "Среда Python загружается слишком долго. Проверьте подключение к интернету и попробуйте снова.");
        return runtime;
    } catch (error) {
        void starting.then(worker => worker.terminate()).catch(() => {});
        throw error;
    }
}

function setupEditor(editor) {
    const input = editor.querySelector("textarea");
    const code = editor.querySelector(".highlighted-code");
    const gutter = editor.querySelector(".line-numbers");
    const reset = editor.querySelector(".reset-button");
    const run = editor.querySelector(".run-button");
    const result = editor.querySelector(".result");
    const standardInput = editor.querySelector(".standard-input");
    const draftKey = editor.dataset.draftKey;
    let original;

    function show(message, kind = "") {
        result.dataset.kind = kind;
        result.textContent = message;
    }

    async function prepare() {
        try {
            original = (await loadText(editor.dataset.source)).trimEnd();
            try {
                input.value = draftKey ? localStorage.getItem(draftKey) ?? original : original;
                if (draftKey && standardInput) standardInput.value = localStorage.getItem(draftKey + ".input") ?? standardInput.value;
            } catch {
                input.value = original;
            }
            input.disabled = step.disabled = run.disabled = false;
            reset.disabled = input.value === original;
            paint(input, code, gutter);
        } catch {
            show("Файл примера не открылся. Запустите сайт через локальный веб-сервер и обновите страницу.", "error");
        }
    }

    const step = editor.querySelector(".step");
    const panel = editor.querySelector(".trace");
    const prev = panel.querySelector(".prev");
    const next = panel.querySelector(".next");

    function clearTrace() {
        panel.hidden = true;
        show(idleMessage);
    }

    function replay(steps, source, output, error) {
        const lines = source.split("\n");
        const truncated = steps.length > 200;
        if (truncated) steps.length = 200;
        if (!steps.length || steps.at(-1).line !== null) {
            steps.push({line: null, values: {}});
        }
        let index = 0;
        function render() {
            const frame = steps[index];
            const variables = Object.entries(frame.values).map(([name,value]) => name + " = " + value);
            const title = frame.line ? "Перед строкой " + frame.line + " · " + lines[frame.line - 1]
                : truncated ? "Показаны первые 200 шагов. Итог программы ниже." : "Конец выполнения";
            panel.querySelector("strong").textContent = (index + 1) + " / " + steps.length;
            panel.querySelector("pre").textContent = [title, ...variables].join("\n");
            prev.disabled = index === 0;
            next.disabled = index === steps.length - 1;
            if (frame.line) show(frame.output || "Вывода пока нет.");
            else show([output,error].filter(Boolean).join("\n") || "Нет вывода.", error ? "error" : "success");
        }
        prev.onclick = () => { index--; render(); };
        next.onclick = () => { index++; render(); };
        panel.hidden = false;
        render();
        panel.scrollIntoView({block:"nearest"});
    }

    step.addEventListener("click", () => execute(true));
    input.addEventListener("input", clearTrace);
    standardInput.addEventListener("input", clearTrace);
    reset.addEventListener("click", clearTrace);

    async function execute(trace = false) {
        if (input.disabled) return;
        if (running) {
            show("Другой пример ещё выполняется. Дождитесь его окончания.");
            return;
        }
        clearTrace();
        running = step.disabled = run.disabled = input.readOnly = standardInput.readOnly = reset.disabled = true;
        const source = input.value;
        let worker;
        try {
            show(runtime ? "Выполняем Python…" : "Загружаем Python. При первом запуске это может занять несколько секунд…");
            worker = await pythonWorker();
            show("Выполняем Python…");
            const raw = await withTimeout(worker.sync.run_example(source, standardInput.value, trace), 5, "Выполнение остановлено через 5 секунд. Проверьте, может ли программа завершиться.");
            const { output, error, steps } = JSON.parse(raw);
            if (trace && steps?.length) return replay(steps, source, output, error);
            show([output, error].filter(Boolean).join("\n\n") || "Код выполнился. Для вывода используйте print().", error ? "error" : "success");
        } catch (error) {
            console.error("PyScript:", error);
            if (worker) {
                runtime = undefined;
                worker.terminate();
            }
            const message = error.message?.startsWith("Выполнение остановлено") || error.message?.startsWith("Среда Python")
                ? error.message
                : "Не удалось запустить Python. Проверьте доступ к интернету и попробуйте снова.";
            show(message, "error");
        } finally {
            running = step.disabled = run.disabled = input.readOnly = standardInput.readOnly = false;
            reset.disabled = input.value === original;
        }
    }

    input.addEventListener("input", () => {
        paint(input, code, gutter);
        reset.disabled = input.value === original;
        if (draftKey) {
            try { localStorage.setItem(draftKey, input.value); } catch {}
        }
    });
    standardInput?.addEventListener("input", () => {
        if (draftKey) {
            try { localStorage.setItem(draftKey + ".input", standardInput.value); } catch {}
        }
    });
    input.addEventListener("scroll", () => syncScroll(input, code, gutter));
    input.addEventListener("keydown", event => {
        if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
            event.preventDefault();
            void execute();
        }
    });
    reset.addEventListener("click", () => {
        input.value = original;
        if (draftKey) {
            try { localStorage.setItem(draftKey, original); } catch {}
        }
        paint(input, code, gutter);
        input.focus();
        reset.disabled = true;
    });
    run.addEventListener("click", () => execute());

    const visibility = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
            visibility.disconnect();
            void prepare();
        }
    }, { rootMargin: "260px 0px" });
    visibility.observe(editor);
}

editors.forEach(setupEditor);
