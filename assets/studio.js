const tasks = [
    {
        name: "Корзина магазина",
        description: "На двух строках даны целые числа — цена одного товара и количество. Выведи общую стоимость.",
        data: "450\n3", answer: "1350",
        hints: ["Считай цену и количество двумя вызовами input().", "Преобразуй обе строки через int() и перемножь числа."],
        topic: "Стоимость заказа",
        note: "Храни деньги в целых рублях или копейках. Умножай цену за единицу на количество. Если в заказе есть доставка, прибавляй её к сумме один раз.",
        example: "tickets = 2\nsubtotal = 300 * tickets\nprint(subtotal + 50)  # 650"
    },
    {
        name: "Места на концерт",
        description: "Считай вместимость зала и число проданных билетов с отдельных строк. Выведи число свободных мест. При перепродаже выведи 0.",
        data: "80\n92", answer: "0",
        hints: ["Вычти проданные билеты из вместимости.", "Сравни остаток с нулём через max()."],
        topic: "Ограничение результата",
        note: "Функция max выбирает большее значение. С её помощью можно задать нижнюю границу, например при списании скидки. Для верхней границы используй min.",
        example: "price = 500\ndiscount = 600\nprint(max(0, price - discount))  # 0"
    },
    {
        name: "Поиск по каталогу",
        description: "На первой строке дан запрос, на второй — названия через запятую. Выведи число названий, содержащих запрос без учёта регистра.",
        data: "чай\nЗелёный чай,Кофе,Чайник", answer: "2",
        hints: ["Раздели каталог по запятым с помощью split(',').", "Перебери названия. Если query.casefold() in name.casefold(), увеличь счётчик на один."],
        topic: "Поиск без учёта регистра",
        note: "Метод casefold приводит текст к форме для сравнения. Проверка in находит подстроку в любом месте названия. Даже если слово встречается дважды, товар учитывается один раз.",
        example: "for title in 'Кофе,Молоко'.split(','):\n    if 'коф' in title.casefold():\n        print(title)  # Кофе"
    }
];

const series = [
    ["Температура", "Даны целые температуры через пробел. Используй их как ряд значений.", "-2 5 5 1 -2 6", [-2,5,5,1,-2,6], "a = list(map(int, input().split()))"],
    ["Слова", "Даны слова через пробел. Замени каждое его длиной.", "мир я кот море мы я", [3,1,3,4,2,1], "a = [len(w) for w in input().split()]"],
    ["Пульс", "Дана строка цифр. Каждая цифра задаёт отдельное значение.", "420471", [4,2,0,4,7,1], "a = list(map(int, input()))"],
    ["Баланс", "Даны изменения счёта через пробел. Начни с нуля и запиши баланс после каждого изменения.", "2 -3 4 0 -2 1", [2,-1,3,3,1,2], "from itertools import accumulate\na = list(accumulate(map(int, input().split())))"],
    ["Высоты", "Даны высоты через пробел. Из каждой высоты, кроме первой, вычти предыдущую. Работай с рядом перепадов.", "4 7 5 5 8 6 7", [3,-2,0,3,-2,1], "h = list(map(int, input().split()))\na = [y-x for x,y in zip(h,h[1:])]"],
    ["Голоса", "Дана строка строчных латинских букв. Выпиши частоты разных букв в порядке их первого появления.", "abaacddbeff", [3,2,1,2,1,2], "from collections import Counter\na = list(Counter(input()).values())"],
    ["Матчи", "Даны счета через пробел в формате A:B. Для каждого матча вычисли разность A − B.", "3:1 0:2 2:2 5:3 1:0 1:3", [2,-2,0,2,1,-2], "a = []\nfor pair in input().split():\n    x, y = map(int, pair.split(':'))\n    a.append(x-y)"]
];

const sum = a => a.reduce((total,x) => total+x,0);
const sorted = a => [...a].sort((x,y) => x-y);
const pairs = a => a.flatMap((x,i) => a.slice(i+1).map(y => [x,y]));
const windows = a => a.flatMap((_,i) => a.slice(i).map((_,j) => a.slice(i,i+j+1)));
const rising = a => a.every((x,i) => !i || x>a[i-1]);
const unique = a => new Set(a).size;
const lengths = groups => Math.max(0,...groups.map(g => g.length));
const operations = [
    ["Итог", "сумму значений", "Используй sum для всего ряда.", sum],
    ["Пик", "максимум", "Примени max к ряду.", a=>Math.max(...a)],
    ["Нижняя граница", "минимум", "Примени min к ряду.", a=>Math.min(...a)],
    ["Размах", "разность максимума и минимума", "Вычти min из max.", a=>Math.max(...a)-Math.min(...a)],
    ["Чётные", "количество чётных значений", "Проверь остаток от деления на 2.", a=>a.filter(x=>x%2===0).length],
    ["Нечётная сумма", "сумму нечётных значений", "Отбери числа с ненулевым остатком по модулю 2.", a=>sum(a.filter(x=>x%2))],
    ["Первый рекорд", "номер первого максимума, начиная с 1", "Метод index возвращает позицию с нуля.", a=>a.indexOf(Math.max(...a))+1],
    ["Зеркало", "ряд в обратном порядке через пробел", "Попробуй срез с шагом −1.", a=>[...a].reverse()],
    ["Амплитуда", "сумму модулей значений", "Примени abs перед сложением.", a=>sum(a.map(Math.abs))],
    ["Повтор старта", "сколько раз встречается первое значение, включая его самого", "Вызови count для первого элемента.", a=>a.filter(x=>x===a[0]).length],
    ["Через один", "сумму значений на местах 1, 3, 5 и так далее", "Начни с индекса 0 и двигайся с шагом 2.", a=>sum(a.filter((_,i)=>!(i%2)))],
    ["Выше среднего", "количество значений строго выше среднего арифметического", "Сравни x * len(a) с sum(a).", a=>a.filter(x=>x*a.length>sum(a)).length],
    ["Квадраты", "сумму квадратов", "Возведи каждое число во вторую степень.", a=>sum(a.map(x=>x*x))],
    ["Крайние точки", "модуль разности первого и последнего значений", "Последний индекс равен −1.", a=>Math.abs(a[0]-a.at(-1))],
    ["Порог", "сколько значений не меньше 2", "Учитывай и саму двойку.", a=>a.filter(x=>x>=2).length],
    ["Сдвиг", "ряд после циклического сдвига вправо на одно место через пробел", "Перенеси последний элемент в начало.", a=>[a.at(-1),...a.slice(0,-1)]],
    ["Контрольная сумма", "остаток от деления суммы на 10 в диапазоне от 0 до 9", "В Python используй % 10.", a=>((sum(a)%10)+10)%10],
    ["Без повторов", "разные значения в порядке первого появления через пробел", "dict.fromkeys сохраняет порядок.", a=>[...new Set(a)]],
    ["Второе место", "второе по величине различное значение или НЕТ, если его нет", "Отсортируй множество.", a=>sorted(new Set(a)).at(-2)??"НЕТ"],
    ["Частый гость", "самое частое значение, при равенстве — наименьшее", "Составь таблицу частот и сравни пары (−частота, значение).", a=>sorted(a).sort((x,y)=>a.filter(v=>v===y).length-a.filter(v=>v===x).length)[0]],
    ["Медиана", "нижнюю медиану (левое из двух центральных при чётной длине)", "После сортировки возьми индекс (n−1)//2.", a=>sorted(a)[Math.floor((a.length-1)/2)]],
    ["Соседи", "число соседних пар со строго возрастающими значениями", "Сопоставь ряд и его хвост через zip.", a=>a.slice(1).filter((x,i)=>x>a[i]).length],
    ["Вершины", "число внутренних элементов строго больше обоих соседей", "Пропусти крайние позиции.", a=>a.filter((x,i)=>x>a[i-1]&&x>a[i+1]).length],
    ["Разгон", "длину самого длинного строго возрастающего непрерывного участка", "При нарушении роста начинай серию с единицы.", a=>lengths(windows(a).filter(rising))],
    ["Плато", "максимальную длину серии одинаковых соседних значений", "Сравнивай с предыдущим и обновляй максимум.", a=>lengths(windows(a).filter(g=>unique(g)===1))],
    ["Тройки", "наибольшую сумму трёх соседних значений", "Передвигай окно длины три.", a=>Math.max(...windows(a).filter(g=>g.length===3).map(sum))],
    ["Одиночки", "сумму значений, встретившихся ровно один раз", "Отфильтруй ключи по частоте.", a=>sum(a.filter(x=>a.indexOf(x)===a.lastIndexOf(x)))],
    ["До рекорда", "сумму элементов до первого максимума, исключая его", "Найди границу среза через index.", a=>sum(a.slice(0,a.indexOf(Math.max(...a))))],
    ["На весах", "минимальный модуль разности сумм двух непустых частей при одном разрезе", "Веди сумму слева, сумму справа получай вычитанием.", a=>Math.min(...a.slice(1).map((_,i)=>Math.abs(2*sum(a.slice(0,i+1))-sum(a))))],
    ["Двойники", "число пар позиций i < j с равными значениями", "Для частоты k добавь k(k−1)/2.", a=>pairs(a).filter(([x,y])=>x===y).length],
    ["Новые рекорды", "число элементов строго больше всех предыдущих, считая первый", "Храни максимум просмотренной части.", a=>a.filter((x,i)=>x>Math.max(...a.slice(0,i))).length],
    ["Взвешенный итог", "сумму произведений значений на их номера с 1", "Начни enumerate с единицы.", a=>sum(a.map((x,i)=>x*(i+1)))],
    ["Зигзаг", "сумму с чередованием знаков, начиная с плюса", "Вычти сумму нечётных индексов из суммы чётных при отсчёте с нуля.", a=>sum(a.map((x,i)=>i%2?-x:x))],
    ["Близнецы", "минимальный модуль разности значений на разных позициях", "После сортировки достаточно соседей.", a=>Math.min(...pairs(a).map(([x,y])=>Math.abs(x-y)))],
    ["Инверсии", "число пар i < j, где левое значение больше правого", "При слиянии отсортированных частей учитывай остаток левой половины.", a=>pairs(a).filter(([x,y])=>x>y).length],
    ["Длинный рост", "длину максимальной строго возрастающей подпоследовательности с пропусками", "Поддерживай минимальные хвосты через bisect_left.", a=>lengths(subsets(a).filter(rising))],
    ["Покрытие", "длину кратчайшего непрерывного участка со всеми различными значениями исходного ряда", "Расширяй окно до покрытия и сужай слева по частотам.", a=>Math.min(...windows(a).filter(g=>unique(g)===unique(a)).map(g=>g.length))],
    ["Разные внутри", "длину самого длинного участка без повторов", "Храни последнюю позицию значения и левый край окна.", a=>lengths(windows(a).filter(g=>unique(g)===g.length))],
    ["Чётный отрезок", "число непустых участков с чётной суммой", "Подсчитай пары префиксов одинаковой чётности, включая пустой.", a=>windows(a).filter(g=>sum(g)%2===0).length],
    ["Кратность трём", "длину самого длинного участка с суммой, кратной трём, или 0", "Для каждого остатка запомни первый индекс префикса.", a=>lengths(windows(a).filter(g=>sum(g)%3===0))],
    ["Ровно два", "число участков с ровно двумя различными значениями", "Из числа окон с максимум двумя видами вычти окна с одним.", a=>windows(a).filter(g=>unique(g)===2).length],
    ["Кольцо", "максимальную сумму непустого участка кольцевого ряда длиной не более длины ряда", "Сравни обычный максимум с суммой без минимального участка. Проверь случай всех отрицательных.", a=>Math.max(...a.map((_,i)=>Math.max(...a.map((_,j)=>sum(a.concat(a).slice(i,i+j+1))))))],
    ["Без соседей", "максимальную сумму выбранных элементов без соседних позиций. Можно ничего не брать", "Сравни пропуск с выбором текущего и лучшей суммой два шага назад.", a=>best(a)],
    ["Ближайший больший", "для каждого элемента номер ближайшего строго большего справа или 0 через пробел. Нумерация с 1", "Веди монотонный стек индексов справа налево.", a=>a.map((x,i)=>1+a.findIndex((y,j)=>j>i&&y>x))],
    ["Расстояния", "сумму модулей разностей по всем парам позиций i < j", "В сортированном ряду вклад очередного x слева равен i*x минус сумма предыдущих.", a=>sum(pairs(a).map(([x,y])=>Math.abs(x-y)))],
    ["Сила минимумов", "сумму минимумов по всем непустым участкам", "Определи границы вклада каждого минимума монотонным стеком. Равенство учитывай с одной стороны.", a=>sum(windows(a).map(g=>Math.min(...g)))],
    ["Равновесие", "максимальную длину участка с одинаковым количеством чётных и нечётных чисел или 0", "Замени чётные на 1, остальные на −1. Ищи равные префиксы.", a=>lengths(windows(a).filter(g=>g.filter(x=>x%2).length*2===g.length))],
    ["Сумма троек", "число троек i < j < k, сумма которых кратна 5", "Веди частоты остатков одиночных чисел и пар, обновляя их после подсчёта троек.", a=>subsets(a).filter(g=>g.length===3&&sum(g)%5===0).length],
    ["Прямоугольник", "площадь наибольшего прямоугольника под гистограммой модулей ряда. Ширина столбца равна 1", "Стек возрастающих высот поможет найти максимальную ширину.", a=>Math.max(...windows(a).map(g=>g.length*Math.min(...g.map(Math.abs))))],
    ["Водосбор", "сколько единиц воды останется после дождя между столбцами высотой в модуль значения и шириной 1", "Уровень воды задаёт меньший из максимумов слева и справа.", a=>sum(a.map(Math.abs).map((x,i,b)=>Math.min(Math.max(...b.slice(0,i+1)),Math.max(...b.slice(i)))-x))],
    ["Разбиения", "число способов разрезать ряд на непустые части без повторов внутри каждой. Ответ по модулю 1000000007", "Сочетай левую границу окна без повторов с префиксными суммами числа разбиений.", a=>partitions(a)]
];

// Exhaustive reference calculations are only used on the short example rows.
function subsets(a) {
    return a.reduce((groups,x)=>groups.concat(groups.map(g=>[...g,x])), [[]]);
}
function best(a) {
    return a.length ? Math.max(best(a.slice(1)),a[0]+best(a.slice(2))) : 0;
}
function partitions(a) {
    if (!a.length) return 1;
    let count = 0;
    for (let i=1; i<=a.length && unique(a.slice(0,i))===i; i++) count += partitions(a.slice(i));
    return count;
}
const secondExamples = {
    "Температура": ["3 3 -5 7 9", [3,3,-5,7,9]],
    "Слова": ["сон море мир июль поле", [3,4,3,4,4]],
    "Пульс": ["91711", [9,1,7,1,1]],
    "Баланс": ["-3 4 2 -4 0", [-3,1,3,-1,-1]],
    "Высоты": ["2 0 4 7 3 2", [-2,4,3,-4,-1]],
    "Голоса": ["cabbaaa", [1,4,2]],
    "Матчи": ["0:0 3:2 2:5 1:0 4:0", [0,1,-3,1,4]]
};
const formatAnswer = value => Array.isArray(value) ? value.join(" ") : String(value);
const challenges = [
    {
        name: "Посылки по рейсам", topic: "Жадные алгоритмы", level: 1,
        description: "Даны грузоподъёмность машины и на следующей строке массы посылок через пробел. Каждая посылка помещается в машину. За рейс можно взять не более двух. Выведи минимальное число рейсов.",
        data: "10\n2 8 4 6 9", answer: "3", second: ["7\n4 4 4","3"],
        hints: ["Начни с самой тяжёлой посылки.", "Если вместе с ней помещается самая лёгкая, отправь обе."],
        note: "Отсортируй массы и поставь два указателя на края ряда. Каждая отправка сдвигает правую границу, а отправка пары сдвигает и левую.",
        example: "weights = sorted(map(int, input().split()))"
    },
    {
        name: "Курьерский маршрут", topic: "Кратчайшие пути", level: 2,
        description: "Первая строка содержит число городов n и дорог m. Далее идут m строк с началом, концом и временем проезда по односторонней дороге через пробел. Время положительно. Найди минимальное время из города 1 в город n или выведи −1, если пути нет. До 100000 городов и 200000 дорог.",
        data: "3 3\n1 2 4\n2 3 5\n1 3 12", answer: "9", second: ["3 1\n1 2 4","-1"],
        hints: ["Сохраняй исходящие дороги каждого города отдельно.", "Используй алгоритм Дейкстры с очередью heapq. Пропускай устаревшие расстояния."],
        note: "Сначала известна только стоимость пути до старта. Извлекай ближайшую вершину и проверяй, можно ли через неё улучшить путь до соседей.",
        example: "from heapq import heappush, heappop\nqueue = [(0, 1)]"
    }
];
const levels = ["Лёгкая","Средняя","Сложная"];
const colors = ["#76e5b3","#ffc775","#ff889c"];
for (const [index,[title,goal,hint,solve]] of operations.entries()) {
    const level = Math.floor(index/17);
    if (index === 17) tasks.push(challenges[0]);
    if (index === 34) tasks.push(challenges[1]);
    for (const [topic,prep,data,row,example] of series) {
        if (level === 0 && tasks.length === 120) break;
        const [otherInput,otherRow] = secondExamples[topic];
        const answer = solve(row);
        const limit = [1000,10000,100000][level];
        tasks.push({
            name: topic+" · "+title, topic, data, example, level,
            description: prep+" В полученном ряду от 3 до "+limit+" значений. Выведи "+goal+".",
            hints: ["Проверь подготовку данных. Для примера получится ряд "+row.join(" ")+".", hint],
            note: prep+" Участок — это подряд идущие элементы. Подпоследовательность допускает пропуски.",
            answer: formatAnswer(answer), second: [otherInput,formatAnswer(solve(otherRow))]
        });
    }
}
tasks.forEach((task,i)=>{
    task.id = i+1;
    task.level ??= 0;
    task.second ??= [["15\n4","60"],["80\n15","65"],["мёд\nМёд,Хлеб,Чай","1"]][i];
    task.url = "playground.html?task="+task.id;
});

function notes(task) {
    return `<details><summary>${task.topic}</summary><p>${task.note}</p><pre>${task.example}</pre></details>`;
}

const editor = document.querySelector(".playground-editor");
if (editor) {
    const id = new URLSearchParams(location.search).get("task");
    const task = tasks.find((item, index) => String(index + 1) === id);
    if (task) {
        document.querySelector("h1").textContent = task.name;
        document.title = task.name + " · PyStudio";
        document.querySelector(".eyebrow").textContent = "Задание " + id + " из 360 · " + levels[task.level];
        document.querySelector(".eyebrow").style.color = colors[task.level];
        document.body.classList.add("lesson");
        const aside = document.createElement("aside");
        aside.innerHTML = '<a href="./#tasks">‹ Все задания</a><h3>Python · Практика</h3>' +
            tasks.map(item => `<a href="${item.url}" class="${item===task?'active':''}">${item.id}　${item.name}</a>`).join("");
        document.body.append(aside);
        const current = aside.querySelector(".active");
        const alignTask = () => {
            aside.scrollTop = Math.max(0,current.offsetTop - 170);
        };
        alignTask();
        window.addEventListener("load", () => document.fonts.ready.then(alignTask), {once:true});
        document.querySelector(".playground-intro").textContent = task.description;
        const previous = tasks[task.id-2];
        const next = tasks[task.id];
        document.querySelector(".doc-link").parentElement.insertAdjacentHTML("beforeend",
            (previous ? `<a class="doc-link" href="${previous.url}">← № ${previous.id}</a>` : "") +
            (next ? `<a class="doc-link" href="${next.url}">№ ${next.id} →</a>` : ""));
        editor.dataset.draftKey += "." + id;
        editor.dataset.source = "./python/task.py";
        editor.querySelector(".standard-input").value = task.data;
        document.querySelector(".guide").innerHTML = `
            <table><thead><tr><th>Ввод</th><th>Нужно получить</th></tr></thead><tbody><tr><td>${task.data}</td><td>${task.answer}</td></tr><tr><td>${task.second[0]}</td><td>${task.second[1]}</td></tr></tbody></table>
            ${task.hints.map((hint,i)=>`<details><summary>Подсказка ${i+1}</summary><p>${hint}</p></details>`).join("")}
            ${notes(task)}`;
    }
    document.querySelector(task ? 'nav a[href="./#tasks"]' : 'nav a[href="playground.html"]').setAttribute("aria-current","page");
}
function catalog() {
    const search = document.querySelector("#tasks input");
    let level = -1;
    let topic = "";
    function render() {
        const query = search.value.trim().toLowerCase().replace(/^№\s*/, "");
        const results = tasks.filter(task =>
            (level < 0 || task.level === level) && (!topic || topic === task.topic) &&
            (!query || String(task.id) === query || task.name.toLowerCase().includes(query)));
        document.querySelector("#count").textContent = "Найдено заданий: " + results.length;
        document.querySelector("#exercises").innerHTML = results.map(task =>
            `<a href="${task.url}"><span>№ ${task.id}</span><b>${task.name}</b>
            <span style="color:${colors[task.level]}">● ${levels[task.level]}</span></a>`).join("");
    }
    function filters(id, options, apply) {
        const group = document.getElementById(id);
        options.forEach((text,index) => {
            const button = document.createElement("button");
            button.textContent = text;
            button.classList.toggle("active",index===0);
            button.onclick = () => {
                group.querySelector(".active").classList.remove("active");
                button.classList.add("active");
                apply(index);
                render();
            };
            group.append(button);
        });
    }
    filters("levels",["Все уровни",...levels],index => level=index-1);
    const topics = ["Все темы",...new Set(tasks.map(task=>task.topic))];
    filters("topics",topics,index => topic=index ? topics[index] : "");
    search.oninput = render;
    render();
    const library = document.querySelector("#library");
    for (const topic of topics.slice(1)) {
        const task = tasks.find(item=>item.topic===topic);
        library.insertAdjacentHTML("beforeend",`<article>${notes(task)}<a href="${task.url}">К заданию ↗</a></article>`);
    }
}

function globe(canvas) {
    const ctx = canvas.getContext("2d");
    const panel = document.querySelector(".focus");
    const caption = document.querySelector(".caption");
    const pause = document.querySelector("#pause");
    const points = [];
    const {sin,cos,PI} = Math;
    // Each level occupies a continuous sector, with narrower rows near the poles.
    const half = [3,5,7,8,9,9,9,10];
    const rows = [...half,...half.slice().reverse()];
    levels.forEach((level,index)=>{
        const group = tasks.filter(task=>task.level===index);
        let offset = 0;
        rows.forEach((count,row)=>{
            const lat = (row-7.5)*.167;
            const spacing = 2*PI/(3*count);
            for(let col=0;col<count;col++){
                const lon = index*2*PI/3+(col-(count-1)/2)*spacing;
                points.push({task:group[offset++],lat,lon,width:spacing*cos(lat)*.94});
            }
        });
    });
    let yaw=.56, pitch=0, zoom=1, radius=1;
    const target = {yaw,pitch,zoom};
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let playing = !reduced;
    const groups = document.createElement("div");
    groups.className="group-picker";
    levels.forEach((label,index)=>{
        const button=document.createElement("button");
        button.style.color=colors[index];
        button.textContent=label+" · 120";
        button.onclick=()=>{
            motion(false);
            turnTo(-index*2*PI/3);
            target.pitch=0;
            target.zoom=1;
        };
        groups.append(button);
    });
    canvas.after(groups);
    let visible=[], selected=null;
    const pointers = new Map();
    const clamp = (x,min,max)=>Math.max(min,Math.min(x,max));
    function select(point) {
        if (selected === point) return;
        selected = point;
        panel.hidden = !point;
        caption.hidden = !!point;
        if (!point) return;
        const t = point.task;
        panel.innerHTML = `<small style="color:${colors[t.level]}">● ${levels[t.level]} · № ${t.id}</small>
            <h3>${t.name}</h3><p>${t.description}</p><a class="cta" href="${t.url}">Решить ↗</a>`;
    }
    // Build two immutable sheets once. Reuse the glyphs at every camera angle.
    const sheets = [false,true].map(detailed=>{
        const sheet=typeof OffscreenCanvas==="function"
            ? new OffscreenCanvas(4080,2736)
            : document.createElement("canvas");
        sheet.width=4080;
        sheet.height=2736;
        const brush=sheet.getContext("2d",{willReadFrequently:true});
        for(const [index,p] of points.entries()){
            p.left=(index%20)*204+2;
            p.top=Math.floor(index/20)*152+2;
            brush.save();
            brush.setTransform(2,0,0,2,p.left+100,p.top+74);
            paintCard(brush,p.task,detailed);
            brush.restore();
        }
        return sheet.transferToImageBitmap?.() ?? sheet;
    });
    function paintCard(ctx,t,detailed){
        const hue=[153,35,350][t.level];
        ctx.beginPath();
        ctx.roundRect(-50,-37,100,74,8);
        ctx.clip();
        const gradient=ctx.createLinearGradient(-40,-35,38,38);
        gradient.addColorStop(0,`hsl(${hue} 52% 21%)`);
        gradient.addColorStop(1,`hsl(${hue+20} 58% 9%)`);
        ctx.fillStyle=gradient;
        ctx.fillRect(-50,-37,100,74);
        ctx.strokeStyle=colors[t.level];
        ctx.lineWidth=1;
        ctx.stroke();
        ctx.save();
        ctx.translate(27,11);
        ctx.rotate(t.id);
        ctx.globalAlpha*=.46;
        for(let k=0;k<8;k++){
            ctx.rotate(.17+t.id%9*.06);
            ctx.beginPath();
            const span = 12+t.id%19;
            switch(t.id%5){
                case 0:
                    ctx.roundRect(-span,-span,2*span,2*span,3);
                    break;
                case 1:
                    ctx.arc(10+k,0,span*.6,0,2*PI);
                    break;
                case 2:
                    ctx.moveTo(-span,15);
                    ctx.lineTo(0,-span);
                    ctx.lineTo(span,15);
                    ctx.closePath();
                    break;
                case 3:
                    ctx.moveTo(-35,k*3);
                    ctx.bezierCurveTo(-10,-50,20,45,38,-7);
                    break;
                default:
                    ctx.ellipse(6,0,span,5+k,0,0,2*PI);
            }
            ctx.stroke();
        }
        ctx.restore();
        ctx.fillStyle=colors[t.level];
        ctx.font="bold 21px monospace";
        ctx.fillText("№"+t.id,-42,-10);
        if(detailed){
            ctx.fillStyle="#fff";
            ctx.font="bold 11px Segoe UI";
            t.name.split(" · ").forEach((line,i)=>ctx.fillText(line,-42,8+i*14,85));
        }
    }
    function draw() {
        if (!canvas.clientWidth) return;
        const width=canvas.clientWidth, height=canvas.clientHeight;
        const scale=Math.min(devicePixelRatio,1.25);
        if(canvas.width!==Math.round(width*scale)||canvas.height!==Math.round(height*scale)){
            canvas.width=Math.round(width*scale);
            canvas.height=Math.round(height*scale);
        }
        ctx.setTransform(scale,0,0,scale,0,0);
        ctx.clearRect(0,0,width,height);
        const narrow=width<780;
        const cx = width * (narrow ? .5 : .59);
        const cy = height * (narrow ? (.49-.17*clamp((zoom-1)/.9,0,1)) : .47);
        radius=Math.min(width * (narrow ? .46 : .39),height*.43)*zoom;
        const halfWidth=width/2+radius*.17;
        const halfHeight=height/2+radius*.17;
        const pitchSin=sin(pitch), pitchCos=cos(pitch);
        visible=[];
        for (const p of points) {
            const angle=p.lon+yaw;
            const x=cos(p.lat)*sin(angle);
            if(Math.abs(cx+x*radius-width/2)>halfWidth) continue;
            const depth=cos(p.lat)*cos(angle);
            const y=sin(p.lat)*pitchCos-depth*pitchSin;
            const z=sin(p.lat)*pitchSin+depth*pitchCos;
            if(z<.055) continue;
            p.x=cx+x*radius;
            p.y=cy+y*radius;
            p.z=z;

            if(Math.abs(p.y-height/2)>halfHeight) continue;
            visible.push(p);
        }

        if(zoom<=1.3) select(null);
        else if(!pointers.size && Math.abs(target.yaw-yaw)+Math.abs(target.pitch-pitch)<.025) {
            select(visible.reduce((best,p)=>!best || p.z>best.z ? p : best,null));
        }
        const sheet=sheets[zoom>1.3 ? 1 : 0];
        for(const p of visible){
            const t=p.task;
            const size=radius*.172;

            ctx.save();
            ctx.translate(p.x,p.y);
            // Project the local east and south axes to keep adjacent tiles aligned.
            const angle=p.lon+yaw;
            ctx.transform(cos(angle), sin(angle)*sin(pitch),
                -sin(p.lat)*sin(angle), cos(p.lat)*cos(pitch)+sin(p.lat)*cos(angle)*sin(pitch), 0, 0);
            ctx.scale(radius*p.width/100,size/100);
            ctx.globalAlpha=Math.min(1,(p.z-.055)*7)*(.22+.78*p.z*p.z);
            ctx.drawImage(sheet,p.left,p.top,200,148,-50,-37,100,74);
            if(p===selected){
                ctx.strokeStyle=colors[t.level];
                ctx.lineWidth=3;
                ctx.beginPath();
                ctx.roundRect(-50,-37,100,74,8);
                ctx.stroke();
            }

            ctx.restore();
        }
    }

    function motion(on) {
        if(playing===on && pause.dataset.ready) return;
        pause.dataset.ready="true";
        playing=on;
        pause.textContent=on?"Ⅱ":"▶";
        pause.setAttribute("aria-label",on?"Приостановить вращение":"Вращать");
    }
    function turnTo(angle) {
        const delta=angle-yaw;
        target.yaw=yaw+Math.atan2(sin(delta),cos(delta));
    }
    function focusPoint(p) {
        if(!p) return;
        turnTo(-p.lon);
        target.pitch=p.lat;
        target.zoom=Math.max(2.4,target.zoom);
        motion(false);
    }
    function resize(value) {
        target.zoom=clamp(value,1,6);
        motion(false);
    }
    function nearest(event) {
        const rect=canvas.getBoundingClientRect();
        const distance=p=>Math.hypot(p.x-event.clientX+rect.left,p.y-event.clientY+rect.top);
        return visible.reduce((best,p)=>!best||distance(p)<distance(best)?p:best,null);
    }
    canvas.onwheel=event=>{
        if(!event.shiftKey && !event.ctrlKey && zoom<=1.3) return;
        if(event.deltaY>0 && target.zoom===1) return;
        event.preventDefault();
        const delta=(event.deltaY || event.deltaX)*(event.deltaMode===1?16:1);
        if(delta<0 && target.zoom===1){
            const point=nearest(event);
            if(point && Math.hypot(point.x-event.offsetX,point.y-event.offsetY)<radius*.15){
                turnTo(-point.lon);
                target.pitch=point.lat;
            }
        }
        resize(target.zoom*Math.exp(-clamp(delta,-150,150)*(event.ctrlKey ? .008 : .0016)));
    };
    let moved=false;
    const spread=()=>{
        const [a,b]=pointers.values();
        return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
    };
    canvas.onpointerdown=e=>{
        canvas.setPointerCapture(e.pointerId);
        pointers.set(e.pointerId,e);
        moved=pointers.size>1;
        target.yaw=yaw;
        target.pitch=pitch;
        target.zoom=zoom;
        motion(false);
    };
    canvas.onpointermove=e=>{
        const last=pointers.get(e.pointerId);
        if(!last) return;
        const dx=e.clientX-last.clientX, dy=e.clientY-last.clientY;
        if(!moved && Math.hypot(dx,dy)<4) return;
        moved=true;
        const old=pointers.size===2?spread():0;
        pointers.set(e.pointerId,e);
        if(old) resize(target.zoom*spread()/old);
        else {
            target.yaw+=dx/radius;
            target.pitch=clamp(target.pitch-dy/radius,-1.26,1.26);
        }
    };
    canvas.onpointerup=e=>{
        pointers.delete(e.pointerId);
        if(!moved) {
            const point=nearest(e);
            if(point && Math.hypot(point.x-e.offsetX,point.y-e.offsetY)<radius*.15) focusPoint(point);
        }
        else if(!pointers.size) draw();
    };
    canvas.onpointercancel=e=>pointers.delete(e.pointerId);
    pause.onclick=()=>{
        if(playing) target.yaw=yaw;
        motion(!playing);
    };
    document.querySelector("#fit").onclick=()=>{ target.pitch=0; resize(1); };
    document.querySelector("#plus").onclick=()=>resize(target.zoom*1.5);
    document.querySelector("#minus").onclick=()=>resize(target.zoom/1.5);
    canvas.onkeydown=e=>{
        if(e.key.startsWith("Arrow")){
            e.preventDefault();
            const direction=["ArrowLeft","ArrowUp"].includes(e.key)?-1:1;
            const id = selected ? (selected.task.id-1+direction+tasks.length)%tasks.length+1 : (direction>0 ? 1 : tasks.length);
            focusPoint(points.find(p=>p.task.id===id));
        } else if(e.key==="Enter" && selected) location.href=selected.task.url;
        else if(e.key==="+") resize(target.zoom*1.5);
        else if(e.key==="-") resize(target.zoom/1.5);
        else if(e.key==="Escape") resize(1);
    };
    let inView=false;
    new IntersectionObserver(([entry])=>{
        inView=entry.isIntersecting;
        if(inView) draw();
    }).observe(canvas);
    let lastTime=0;
    function frame(time){
        const dt=Math.min(32,time-lastTime);
        lastTime=time;
        if(inView && canvas.clientWidth){
            if(playing) target.yaw+=dt*.000035/zoom;
            const smoothing=reduced?1:1-Math.exp(-dt/(pointers.size?26:130));
            const delta=Math.abs(target.yaw-yaw)+Math.abs(target.pitch-pitch)+Math.abs(target.zoom-zoom);
            if(delta>.00005){
                yaw+=(target.yaw-yaw)*smoothing;
                pitch+=(target.pitch-pitch)*smoothing;
                zoom+=(target.zoom-zoom)*smoothing;
                draw();
            }
        }
        requestAnimationFrame(frame);
    }
    motion(playing);
    new ResizeObserver(draw).observe(canvas);
    requestAnimationFrame(frame);
}

if(document.querySelector("#library")){
    document.querySelector("#lesson-code").textContent=document.querySelector(".lab code").textContent;
    setTimeout(()=>{
        if(document.querySelector("#hello").disabled){
            document.querySelector("#result").textContent="Python ещё загружается. Проверь подключение к интернету и обнови страницу.";
        }
    },20000);
    catalog();
    globe(document.querySelector("canvas"));
    function route(){
        const hash=["#tasks","#notes","#sites"].includes(location.hash)?location.hash:"#home";
        document.querySelectorAll("main section").forEach(s=>s.hidden="#"+s.id!==hash);
        for(const link of document.querySelectorAll("nav a")){
            if(link.hash===hash){
                link.setAttribute("aria-current","page");
                document.title="PyStudio · "+link.textContent;
            } else link.removeAttribute("aria-current");
        }
        window.scrollTo(0,0);
    }
    window.addEventListener("hashchange",route);
    route();
}
