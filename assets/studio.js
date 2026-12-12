const levels = ["Лёгкая","Средняя","Сложная"];
const colors = ["#76e5b3","#ffc775","#ff889c"];
const tasks = [];
const exercises = [];
const modules = [];
function unit(topic, note, example, rows) {
    const level = Math.floor(modules.length/4);
    modules.push({topic,note,example});
    for (const [title,goal,hint] of rows) {
        exercises.push({title,goal,hint,topic,note,example,level});
    }
}

unit("Запуск PyScript", "Подключи core.js как модуль, а Python помести в script с типом py. Редактор уже создаёт обе обёртки. В поле Python пиши только содержимое блока. display добавляет результат в документ.", 'from pyscript import display\ndisplay("Готово", target="result")', [
    ["Первый запуск","Выведи название проекта через display в #result.","Передай target без решётки."],
    ["Две строки","Покажи название и статус двумя вызовами display в одной области.","Второй вызов добавляет содержимое."],
    ["Разные адреса","Добавь вторую область output и выведи название и статус в разные элементы.","Передай каждому вызову свой target."],
    ["Замена статуса","Сначала покажи «Загрузка», затем замени её статусом без дублирования.","Попробуй append=False во втором display."],
    ["Стартовая разметка","Создай в HTML заголовок и подпись. При загрузке заполни их из Python.","Задай каждому элементу уникальный id."],
    ["Диагностика","Покажи версию Python рядом с названием проекта. Отдельно подпиши версию среды PyScript в HTML.","Импортируй sys и возьми sys.version.split()[0]."]
]);
unit("Элементы страницы", "document представляет текущую страницу. querySelector возвращает первый подходящий узел или None. Свойство textContent безопасно выводит введённый текст.", 'from pyscript import document\nheading = document.querySelector("h2")\nheading.textContent = "Мой проект"', [
    ["Заголовок","Измени текст h2 на статус проекта при загрузке.","Выбери элемент по имени тега."],
    ["Перенос текста","Прочитай h2 и скопируй его текст в #result с префиксом «Сейчас».","Сначала прочитай textContent."],
    ["Подпись кнопки","Добавь span внутрь кнопки и измени из Python только надпись в нём.","Выбери #go span."],
    ["Подсказка при наведении","Добавь кнопке всплывающую подсказку со статусом и проверь наведением.","Используй свойство title."],
    ["Необязательный блок","Выведи статус в #extra, а если блока нет — в #result. Проверь оба случая.","Используй or между двумя вызовами querySelector."],
    ["Группа подписей","Добавь три элемента с классом label и пронумеруй их из Python.","Перебери document.querySelectorAll('.label') через enumerate."]
]);
unit("Кнопки и ввод", "Декоратор @when соединяет событие и CSS-селектор. Внутри функции читай value заново, чтобы получать актуальный ввод.", '@when("click", "#go")\ndef show(event):\n    result.textContent = field.value', [
    ["Подтверждение","По нажатию выведи статус проекта в #result.","Замени pass присваиванием textContent."],
    ["Именная карточка","Покажи введённое имя рядом с названием проекта после клика.","Собери строку через f-строку."],
    ["Очистка","После вывода текста очищай поле и возвращай в него курсор.","Назначь value пустую строку и вызови focus()."],
    ["Пустая строка","Если введены только пробелы, попроси заполнить поле. Иначе покажи введённое.","Проверь field.value.strip()."],
    ["Сброс","Добавь вторую кнопку, которая очищает результат и восстанавливает начальное значение поля.","Используй field.defaultValue."],
    ["Одно действие","Разреши подтверждение только один раз и поменяй подпись кнопки после клика.","Обратись к event.currentTarget.disabled."]
]);
unit("Стили и состояния", "Свойство style меняет одно правило. Для нескольких связанных изменений объяви класс в CSS и переключай его через classList.", '@when("click", "#go")\ndef switch(event):\n    result.classList.toggle("accent")', [
    ["Акцент","При клике окрась текст результата в цвет проекта.","Свойство style.color принимает строку цвета."],
    ["Заливка","По кнопке добавь фоновую заливку и контрастную надпись.","Установи style.backgroundColor и style.color."],
    ["Переключатель","Создай CSS-класс с рамкой и переключай его повторными кликами.","Вызови classList.toggle с именем без точки."],
    ["Скрытая подсказка","Скрывай и возвращай блок подсказки, меняя текст кнопки на противоположное действие.","Переключай hidden и проверяй его новое значение."],
    ["Размер текста","Добавь ползунок от 12 до 32 и применяй выбранный размер к результату.","К значению ползунка добавь px."],
    ["Тема страницы","Создай светлую и тёмную темы и синхронизируй с ними aria-pressed кнопки.","Переключай класс у document.body и используй setAttribute."]
]);
unit("События и формы", "Событие input срабатывает при редактировании, change — при подтверждении изменения. Обрабатывай submit на форме, чтобы работали и кнопка, и Enter.", '@when("submit", "form")\ndef send(event):\n    event.preventDefault()\n    result.textContent = field.value.strip()', [
    ["Живой ввод","Покажи текст во время набора и число оставшихся символов до 40.","Используй input и maxlength."],
    ["Отправка","Помести поле и кнопку в форму. Покажи результат без перезагрузки при Enter и клике.","Отмени стандартное действие submit."],
    ["Выбор режима","Добавь select с тремя вариантами. По change меняй подсказку и подпись кнопки.","Прочитай event.target.value."],
    ["Согласие","Активируй кнопку только при отмеченном флажке и непустом вводе.","Проверяй checked и value в общей функции."],
    ["Проверка полей","Добавь повторный ввод. Выведи разные ошибки для пустых и несовпадающих значений.","Сначала проверь пустоту, затем равенство."],
    ["Горячие клавиши","По Enter подтверждай ввод, по Escape очищай его и возвращай исходный статус.","Сравни event.key в обработчике keydown."]
]);
unit("Динамический DOM", "Создавай узлы через createElement. Добавляй их через appendChild. Для динамических кнопок удобно слушать клики на общем родителе.", 'item = document.createElement("li")\nitem.textContent = field.value\ndocument.querySelector("ul").appendChild(item)', [
    ["Новая запись","Создай список ul и добавляй в него по одному li с текстом поля.","Создавай новый узел при каждом клике."],
    ["Удаление","Добавь каждой записи кнопку удаления, работающую и у новых строк.","Проверь event.target.closest('button') и найди родительский li."],
    ["Редактирование","По клику на строку перенеси её в поле и сохрани правку в ту же строку.","Запоминай выбранный узел между событиями."],
    ["Карточки","Создавай article с заголовком из поля и отдельной подписью статуса.","Добавь дочерние элементы до вставки карточки."],
    ["Перестановка","Добавь каждой строке действие «Выше». Первая строка остаётся на месте.","Используй previousElementSibling и insertBefore."],
    ["Шаблон","Собирай новые элементы из template с названием, номером и кнопкой удаления.","Скопируй template.content.cloneNode(True)."]
]);
unit("Списки и фильтры", "Храни данные в списке Python. Функция render строит интерфейс по текущему состоянию. После изменения данных вызывай её повторно.", 'items = ["Один", "Два"]\ndef render():\n    result.textContent = " · ".join(items)\nrender()', [
    ["Защита от дублей","Веди список записей, отбрасывая повторы независимо от регистра. Отображай исходное написание.","Сравнивай casefold(), сохраняя исходные строки."],
    ["Поиск","Фильтруй список по подстроке при наборе. Очистка возвращает все записи.","Отдели отфильтрованный список от оригинала."],
    ["Сортировка","Переключай порядок по алфавиту, по длине и по времени добавления.","Используй sorted с разными key."],
    ["Статусы","Помечай записи завершёнными и показывай количество оставшихся.","Храни текст и флаг в словаре каждой записи."],
    ["Страницы","Показывай по три записи с переходами вперёд и назад и текущим номером страницы.","Используй срез и блокируй кнопки на границах."],
    ["Группировка","Добавь выбор категории при создании и показывай группы с отдельными счётчиками.","Разложи данные по словарю списков перед render."]
]);
unit("Таймеры и анимация", "Асинхронный обработчик отдаёт управление браузеру во время await. Для плавных переходов меняй CSS-классы, а ожидание в Python используй для управления этапами.", 'import asyncio\n@when("click", "#go")\nasync def delay(event):\n    await asyncio.sleep(1)\n    result.textContent = "Готово"', [
    ["Уведомление","Покажи статус на две секунды и затем скрой. Исключи повторный запуск во время показа.","Отключай кнопку на время ожидания."],
    ["Обратный отсчёт","Запусти отсчёт от пяти до нуля с шагом в секунду и финальным сообщением.","Помести await внутрь цикла."],
    ["Секундомер","Создай секундомер с паузой, продолжением и сбросом без ускорения при повторном старте.","Измеряй время по time.monotonic()."],
    ["Плавная шкала","Анимируй заполнение шкалы до введённого процента. Ограничь ввод диапазоном 0–100.","Свяжи transition: width с изменением style.width."],
    ["Смена слайдов","Показывай три подписи по кругу каждые две секунды. Добавь паузу.","Вычисляй индекс по модулю длины списка."],
    ["Отложенный поиск","Обновляй результат спустя 300 мс после последнего изменения, отбрасывая прошлые запросы.","Сравни номер запуска до и после await."]
]);
unit("API и асинхронность", "Запрос можно проверить без внешнего сервиса. В редакторе переменная API содержит адрес учебного JSON с массивом объектов id, name и score. Для внешнего сервиса нужен доступ из браузера через CORS.", 'import json\nfrom pyodide.http import pyfetch\nresponse = await pyfetch(API)\nrows = json.loads(await response.string())', [
    ["Загрузка","Загрузи JSON по кнопке. Покажи состояние ожидания, затем список имён и баллов.","Используй async def и await pyfetch(API)."],
    ["Ошибка сети","Добавь выбор между API и ошибочным адресом. Выводи ошибку и кнопку повторного запроса.","Проверяй response.ok и перехватывай исключения."],
    ["Порог баллов","Отфильтруй загруженные записи по введённому минимуму без повторных запросов.","Сохрани полученный список в памяти."],
    ["Параллельная загрузка","Создай второй JSON-адрес. Загрузи оба параллельно и объедини данные по id.","Запусти две корутины через asyncio.gather."],
    ["Тайм-аут","Сымитируй задержку ответа 3 секунды. Прерви ожидание через 1 секунду и предложи повтор.","Используй asyncio.wait_for и обработай TimeoutError."],
    ["Свежий ответ","Добавь поиск с разными задержками. При быстром вводе показывай только последний результат.","Сравни идентификатор запроса с текущим после загрузки."]
]);
unit("Хранение данных", "В изолированном предпросмотре функции save_data и load_data передают JSON родительской странице. Она хранит данные в localStorage отдельно для каждого задания. Проверяй восстановление кнопкой запуска.", 'state = load_data() or {"count": 0}\nstate["count"] += 1\nsave_data(state)\nresult.textContent = str(state["count"])', [
    ["Черновик","Сохраняй текст поля, восстанавливай его после перезапуска и добавь очистку.","Сохраняй строку по input, а при старте проверяй None."],
    ["Настройки","Сохраняй тему, размер текста и выбранный режим. Восстанавливай и оформление, и элементы формы.","Объедини параметры в словарь."],
    ["История","Сохраняй пять последних отправок с временем. При шестой удаляй самую старую.","Сохраняй срез последних пяти записей."],
    ["Избранное","Показывай список объектов и сохраняй идентификаторы избранных. Добавь фильтр избранного.","Преобразуй множество в список перед записью."],
    ["Экспорт JSON","Дай пользователю выгрузить список в текстовое поле и восстановить из него. Проверь структуру до замены.","Используй json.dumps и json.loads, проверяй тип каждого элемента."],
    ["Версии данных","Сохрани старый формат — список строк. При запуске перенеси его в словарь с версией и массивом объектов без потери записей.","Проверяй isinstance и не повторяй перенос для новой версии."]
]);
unit("Графика Canvas", "Для графики используй <canvas id='plot' width='300' height='180'></canvas>. Координаты отсчитываются от левого верхнего угла. Очищай кадр через clearRect перед повторной отрисовкой.", 'plot = document.querySelector("#plot")\nctx = plot.getContext("2d")\nctx.fillStyle = "teal"\nctx.fillRect(10, 10, 80, 40)', [
    ["Диаграмма","Построй столбцы по введённым положительным числам через пробел. Подпиши их и масштабируй по максимуму.","Рассчитай ширину по количеству и высоту по отношению к максимуму."],
    ["Линия тренда","Соедини значения ломаной, учитывая отрицательные числа и одинаковые значения.","Используй moveTo и lineTo после нормализации координат."],
    ["Кисть","Рисуй указателем с выбором цвета и толщины. Добавь очистку.","Пересчитай координаты из getBoundingClientRect в разрешение холста."],
    ["Отмена штриха","Сохраняй штрихи как наборы точек. Добавь отмену и повтор последнего действия.","Используй два стека и перерисовывай сцену."],
    ["Орбита","Анимируй точку по окружности с регулируемой скоростью и паузой.","Вычисляй угол по времени, координаты — через sin и cos."],
    ["Выбор объекта","Нарисуй круги из массива данных и показывай имя выбранного по клику. Обработай промах.","Сравни квадрат расстояния с квадратом радиуса."]
]);
unit("Веб-приложения", "Раздели проект на состояние, обработчики и render. Проверь пустой экран, ошибку ввода и повторное открытие. Сохраняй только данные, из которых можно заново построить страницу.", 'state = load_data() or []\ndef render():\n    result.textContent = f"Записей: {len(state)}"\n    save_data(state)\nrender()', [
    ["Планировщик","Создай доску с добавлением, удалением и переносом записей между тремя колонками. Сохраняй изменения.","Каждая запись должна иметь постоянный id и статус."],
    ["Бюджет","Создай журнал доходов и расходов с категориями, фильтром и итогами. Сохраняй операции.","Храни суммы в целых копейках."],
    ["Викторина","Построй тест из пяти вопросов с подсчётом баллов, разбором ошибок и сохранением рекорда.","Запоминай ответы и не засчитывай один вопрос дважды."],
    ["Каталог","Загрузи карточки из API, реализуй поиск, сортировку и избранное с восстановлением.","Храни избранное отдельно от результатов запроса."],
    ["Панель аналитики","Добавь ввод данных, расчёт среднего и диаграмму Canvas с фильтром по диапазону. Сохраняй данные.","Передавай один и тот же отфильтрованный набор в расчёты и график."],
    ["Личный кабинет","Объедини настройки темы, профиль и список записей во вкладках. Реализуй экспорт, восстановление и сброс с подтверждением.","Храни всё состояние в одном версионированном объекте."]
]);

// Each project adds a different acceptance criterion within the current module.
const extensions = [
    ["Покажи результат под кнопкой.","Добавь отдельный вывод даты через datetime.date.today().","Выведи название заглавными буквами.","Поставь текстовый префикс перед каждым сообщением.","Добавь область с подсказкой о версии через sys.version_info."],
    ["Проверь, что изменился только нужный элемент.","Продублируй результат в подписи внизу страницы.","Отрази статус в title заголовка.","Добавь aria-label к изменённому элементу.","Покажи количество элементов страницы с атрибутом id."],
    ["Проверь действие на двух разных именах.","Отображай счётчик нажатий.","Запрети ввод длиннее 25 символов.","Вызывай действие также по Enter.","Добавь отдельный сброс всех полей."],
    ["Используй цвет проекта для акцентов.","Покажи код текущего цвета.","Учитывай prefers-color-scheme в CSS.","Добавь видимый фокус и управление с клавиатуры.","Добавь кнопку восстановления исходного оформления."],
    ["Проверь ввод с пробелами по краям.","Выводи длину последнего подтверждённого текста.","Добавь проверку максимальной длины.","Свяжи текст ошибки с полем через aria-describedby.","Выводи журнал трёх последних действий."],
    ["Сделай пустое состояние списка.","Отображай количество узлов после каждого изменения.","Выделяй последний изменённый узел.","Возвращай фокус в поле после добавления.","Реализуй очистку всего списка с подтверждением."],
    ["Покажи число видимых записей.","Добавь массовый ввод через запятую.","Добавь переключатель порядка отображения.","Покажи подсказку для пустой выборки.","Восстанавливай предыдущий список по кнопке отмены."],
    ["Проверь повторное нажатие во время работы.","Сделай длительность настраиваемой.","Добавь кнопку немедленной остановки.","Предусмотри режим без анимации.","Показывай фактическое время работы."],
    ["Покажи число полученных строк.","Добавь кнопку повторной загрузки.","Выведи время последнего успешного ответа.","Покажи понятное сообщение при пустом массиве.","Сохраняй последний успешный результат при ошибке."],
    ["Проверь восстановление повторным запуском.","Добавь время последнего сохранения.","Предусмотри очистку сохранённых данных.","Покажи сообщение при недопустимом формате.","Добавь ручное резервное копирование в текстовое поле."],
    ["Добавь подпись к холсту.","Дай выбрать цвет графики.","Адаптируй рисунок к ширине контейнера.","Добавь текстовое описание текущей сцены.","Добавь экспорт рисунка в PNG через toDataURL."],
    ["Добавь экран первого запуска.","Показывай краткую сводку состояния.","Сделай адаптивный вид для телефона.","Обеспечь управление с клавиатуры и сообщения aria-live.","Реализуй отмену последнего изменения."]
];
const projects = [
    ["Мастерская","Готово","#286547"],
    ["Фестиваль","Открыто","#963b53"],
    ["Обсерватория","На связи","#37519a"],
    ["Библиотека","Доступно","#764321"],
    ["Экспедиция","Старт","#006675"]
];

for(const [moduleIndex,moduleInfo] of modules.entries()){
    for(const [variant,[project,status,color]] of projects.entries()){
        const extra=extensions[moduleIndex][variant];
        for(const exercise of exercises.filter(item=>item.topic===moduleInfo.topic)){
            const id=tasks.length+1;
            tasks.push({...exercise,id,project,status,color,moduleIndex,extra,
                url:"playground.html?task="+id,
                name:exercise.title+" · "+project,
                description:exercise.goal+" "+extra+" Проект «"+project+"», статус «"+status+"», цвет "+color+".",
                hints:[exercise.hint,moduleInfo.note]
            });
        }
    }
}

function escapeMarkup(text){
    return text.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
}
function notes(task){
    return `<details><summary>${task.topic}</summary><p>${escapeMarkup(task.note)}</p><pre>${escapeMarkup(task.example)}</pre></details>`;
}

const practiceChecks = [
    "После повторного запуска вывод появляется в нужном месте и в правильном порядке.",
    "Изменились только выбранные узлы страницы.",
    "Проверены повторный клик и пустое поле.",
    "После смены состояния текст остаётся читаемым.",
    "Проверены ввод с клавиатуры и исправление ошибки.",
    "Действия работают и с элементами, созданными после загрузки.",
    "Проверены пустой список и несколько записей.",
    "Повторный запуск не ускоряет таймер и не дублирует действие.",
    "Проверены успешная загрузка и ошибка запроса.",
    "После перезапуска восстановлены нужные данные.",
    "Повторная отрисовка не оставляет лишних следов.",
    "Проверены пустой экран, обычный сценарий и повторное открытие."
];

function readChecks(id){
    try {
        const saved=JSON.parse(localStorage.getItem("pystudio.checks."+id));
        if(Array.isArray(saved) && saved.length===3) return saved;
    } catch {}
    return [false,false,false];
}

function checkpointTools(root,key,fields,restore){
    const select=root.querySelector("#history");
    const back=root.querySelector("#restore");
    const status=root.querySelector("#history-status");
    let history=[];
    try { history=JSON.parse(localStorage.getItem(key+".history")) || []; } catch {}
    function render(){
        select.replaceChildren(...history.map((entry,i)=>new Option(entry.label,i)));
        if(!history.length) select.add(new Option("Нет версий",""));
        select.disabled=back.disabled=!history.length;
    }
    function snapshot(label){
        const code=fields.map(field=>field.value);
        const stamp=new Date().toLocaleString("ru-RU",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",second:"2-digit"});
        const updated=[{code,label:label+" · "+stamp},...history].slice(0,8);
        try { localStorage.setItem(key+".history",JSON.stringify(updated)); }
        catch { status.textContent="Не хватило места для версии."; return false; }
        history=updated;
        render();
        return true;
    }
    root.querySelector("#snapshot").onclick=()=>{
        if(snapshot("Версия")) status.textContent="Сохранено в этом браузере";
    };
    back.onclick=()=>{
        const entry=history[select.value];
        if(!entry || !snapshot("До возврата")) return;
        restore(entry.code);
        status.textContent="Версия восстановлена. Предыдущий код сохранён.";
    };
    render();
}

const grandTasks=[
    {
        "id": 361,
        "title": "Полярный атлас",
        "name": "Полярный атлас",
        "project": "Северный полюс",
        "description": "Создай интерактивную карту звёздного неба. Введи название звезды, выбери точку на Canvas и сохрани её. Поиск должен подсвечивать найденную звезду. Добавь соединение звёзд в созвездия и отмену последнего действия.",
        "goal": "На Canvas отображаются звёзды и линии созвездий.",
        "extra": "Поиск выделяет звезду, отмена возвращает прошлое состояние.",
        "note": "Сохраняй координаты как доли ширины и высоты холста. При изменении размера заново рисуй карту из списка звёзд. У каждой звезды должен быть постоянный идентификатор, чтобы связи сохранялись после удаления соседних точек.",
        "example": "def position(event, canvas):\n    box = canvas.getBoundingClientRect()\n    x = (event.clientX - box.left) / box.width\n    y = (event.clientY - box.top) / box.height\n    return x, y",
        "hint": "Добавь обработчик @when(\"click\", \"#plot\"). Перед каждым изменением сохраняй копию карты для отмены.",
        "topic": "Северный полюс",
        "moduleIndex": 11,
        "level": 3,
        "color": "#151618",
        "url": "playground.html?task=361"
    },
    {
        "id": 362,
        "title": "Южная станция",
        "name": "Южная станция",
        "project": "Южный полюс",
        "description": "Собери пульт управления полярной станцией. На старте есть 100 кВт·ч. Добавь приборы с разной мощностью, переключатели и кнопку «Следующий час». Строй график запаса энергии и предупреждай при остатке меньше 20 кВт·ч.",
        "goal": "За час вычитается суммарный расход включённых приборов.",
        "extra": "График обновляется, при нуле станция отключается.",
        "note": "Раздели расчёт и отображение. Один шаг симуляции равен часу. Для каждого шага добавляй остаток энергии в историю, затем обновляй шкалу и график. Храни состояние станции в одном словаре.",
        "example": "def next_hour(energy, devices):\n    load = sum(d[\"kw\"] for d in devices\n               if d[\"on\"])\n    return max(0, energy - load)",
        "hint": "Начни с двух устройств по 4 и 7 кВт. Через час при обоих включённых устройствах должно остаться 89 кВт·ч.",
        "topic": "Южный полюс",
        "moduleIndex": 11,
        "level": 3,
        "color": "#151618",
        "url": "playground.html?task=362"
    }
];
const allTasks=tasks.concat(grandTasks);
const zeroLessons = [
    ["Первый запуск","На обычной странице браузер сам по себе не запускает Python. PyStudio подключает core.js и помещает код вкладки Python внутрь <script type=\"py\">. Функция display выводит результат прямо на страницу.","Замени слово «Земля» на «Марс».","В окне результата появится «Привет, Марс!».","Земля","Марс",'from pyscript import display\n\ndisplay("Привет, Земля!", target="result")',"Привет, Марс!"],
    ["Место для вывода","Открой вкладку HTML. У блока вывода есть id=\"result\". Параметр target указывает PyScript, куда поместить текст. Здесь нужен сам идентификатор без знака #.","Вернись в Python и замени target=\"other\" на target=\"result\".","Слово «Старт» переместится из нижней строки в зелёный блок.",'target="other"','target="result"','from pyscript import display\n\ndisplay("Старт", target="other")',"Старт"],
    ["Находим элемент","document — это открытая страница. querySelector ищет на ней элемент по CSS-селектору. В отличие от target, селектор #result начинается с решётки. Свойство textContent меняет текст найденного блока.","Найди в Python селектор #other и замени его на #result.","В зелёном блоке появится «Связь есть».","#other","#result",'from pyscript import document\n\nbox = document.querySelector("#other")\nbox.textContent = "Связь есть"',"Связь есть"],
    ["Читаем поле","Текст внутри абзаца читают через textContent. У поля ввода текущее значение хранится в value. Код без обработчика выполняется один раз при загрузке страницы.","Замени field.textContent на field.value.","Увидишь «Луна». Попробуй изменить поле в результате. Копия пока не обновляется.","field.textContent","field.value",'from pyscript import document\n\nfield = document.querySelector("#field")\nbox = document.querySelector("#result")\nbox.textContent = field.textContent',"Луна"],
    ["Оживляем кнопку","@when связывает событие браузера с функцией Python. Первый аргумент — событие, второй — селектор. Код с отступом сработает только при событии. event содержит сведения о нём.","Замени dblclick на click, чтобы хватило одного нажатия.","Дождись готовности PyScript и нажми «Сигнал» один раз. Появится «Получено».","dblclick","click",'from pyscript import document, when\n\n@when("dblclick", "#go")\ndef signal(event):\n    document.querySelector("#result").textContent = "Получено"',"Получено"],
    ["Ввод без кнопки","Событие input возникает при каждом изменении поля. event.target — элемент, в котором произошло событие. Через event.target.value получаем свежий текст.","В @when замени click на input.","После запуска введи «Орбита» в поле предпросмотра. Текст должен меняться сразу.","click","input",'from pyscript import document, when\n\n@when("click", "#field")\ndef mirror(event):\n    box = document.querySelector("#result")\n    box.textContent = event.target.value',"Орбита"],
    ["Меняем оформление","Открой CSS. Правило .night задаёт тёмный фон. Из PyScript можно включить его через classList.add. Имя класса передаётся без точки.","Во вкладке Python замени remove на add.","После запуска нажми «Ночной режим». Блок результата станет тёмным.","remove","add",'from pyscript import document, when\n\n@when("click", "#go")\ndef night(event):\n    box = document.querySelector("#result")\n    box.classList.remove("night")',"night"],
    ["Собираем мини-приложение","Соедини поле, кнопку и результат. Важно считывать value внутри обработчика, чтобы при каждом нажатии получать новое имя. В строке с буквой f выражение в фигурных скобках заменяется его значением.","Вместо фиксированной строки «Гость» подставь field.value без кавычек.","Запусти код, введи «Мира» и нажми «Поздороваться». Должно получиться «Привет, Мира!».",'"Гость"',"field.value",'from pyscript import document, when\n\nfield = document.querySelector("#field")\nbox = document.querySelector("#result")\n\n@when("click", "#go")\ndef greet(event):\n    name = "Гость"\n    box.textContent = f"Привет, {name}!"',"Привет, Мира!"]
];
function zeroUrl(n){return "playground.html?zero="+n;}
function zeroDone(n){
    try{return localStorage.getItem("pystudio.zero.done."+n)==="1";}catch{return false;}
}
function zeroStarter(n){
    const input=[4,6,8].includes(n)?'<label>Текст <input id="field" value="'+(n===4?"Луна":"")+'"></label>\n':"";
    const button={5:"Сигнал",7:"Ночной режим",8:"Поздороваться"}[n];
    return [input+(button?'<button id="go">'+button+'</button>\n':"")+
        '<div id="result">'+(n===7?"Панель станции":"")+'</div>'+(n===2||n===3?'\n<p id="other"></p>':""),
        'body { font: 18px system-ui; padding: 6%; color: #233832; background: #f7f6ef; }\ninput, button { font: inherit; padding: 10px; max-width: 100%; box-sizing: border-box; border-radius: 12px; border: 1px solid #afbfaf; }\nbutton { background: #20533f; color: white; cursor: pointer; margin-top: 12px; }\n#result { margin-top: 18px; min-height: 28px; padding: 20px; background: #d3efce; border-radius: 16px; }\n#result:empty::after { content: "Здесь появится результат"; color: #415f49; }\n#result.night { background: #14213c; color: #ffd895; }',
        zeroLessons[n-1][6]];
}
function zeroGuide(root,n,fields,choose,run){
    const [title,note,edit,test,before,after]=zeroLessons[n-1];
    document.title=title+" · С нуля · PyStudio";
    root.querySelector("#legacy").hidden=true;
    root.querySelector("#assignment").innerHTML=
        '<div class="steps"><a href="./#tasks">← Все задания</a><span>Уровень 0 · Шаг '+n+' из 8</span>'+
        (n>1?'<a href="'+zeroUrl(n-1)+'">← Назад</a>':'')+'</div>'+
        '<div class="zero"><div><small>Как работает PyScript</small><h1>'+title+'</h1><p>'+escapeMarkup(note)+'</p>'+
        '<details><summary>Как выглядит подключение в HTML</summary><pre>&lt;script type="module" src="https://pyscript.net/releases/2026.7.3/core.js"&gt;&lt;/script&gt;\n&lt;div id="result"&gt;&lt;/div&gt;\n&lt;script type="py"&gt;\nfrom pyscript import display\ndisplay("Привет!", target="result")\n&lt;/script&gt;</pre><p>Это пример для отдельного сайта. В редакторе подключение уже настроено.</p></details></div>'+
        '<div><strong>Попробуй сам</strong><ol><li>'+escapeMarkup(edit)+'</li><li>Нажми «Запустить» или дождись автозапуска.</li><li>'+escapeMarkup(test)+'</li></ol>'+
        '<button id="point">Выделить в коде</button> <button id="assist">Показать правку</button></div></div>'+
        '<div class="steps coach"><output role="status" id="feedback"></output><a id="nextZero" href="'+(n===8?'playground.html?task=1':zeroUrl(n+1))+'">'+(n===8?'К первому заданию':'Следующий шаг')+' →</a></div>';
    const feedback=root.querySelector("#feedback"), next=root.querySelector("#nextZero");
    const field=fields[2];
    next.hidden=!zeroDone(n);
    function point(){
        choose(2);
        const pos=field.value.indexOf(before);
        if(pos<0){feedback.textContent="Ищи замену "+before+" → "+after+". Если уже исправил, проверь результат.";return false;}
        field.focus();
        field.setSelectionRange(pos,pos+before.length);
        return true;
    }
    root.querySelector("#point").onclick=point;
    root.querySelector("#assist").onclick=()=>{
        if(!point())return;
        field.setRangeText(after,field.selectionStart,field.selectionEnd,"select");
        field.dispatchEvent(new Event("input"));
        run();
    };
    return (state,data)=>{
        if(state==="loading"){feedback.textContent="Загружаем PyScript…";return;}
        if(state==="edit"){feedback.textContent="Код изменён. Запусти его для проверки.";return;}
        if(state==="error"){feedback.textContent="Запуск не завершился. Проверь подключение, кавычки и отступы в Python.";return;}
        const ok=n===7?data.night:data.value===zeroLessons[n-1][7];
        if(ok && (n!==5||!field.value.includes("dblclick")) && (n!==6||!field.value.includes('"click"'))){
            feedback.textContent=n===8?"✓ Приложение работает! Теперь попробуй задачу без подсказок.":"✓ Получилось! "+["","Python вывел текст на страницу.","target нашёл нужный блок.","Селектор связал Python с HTML.","value вернуло текст поля.","Один клик вызвал функцию.","Текст обновляется при вводе.","Python включил стиль из CSS."][n];
            next.hidden=false;
            try{localStorage.setItem("pystudio.zero.done."+n,"1");}catch{}
        } else feedback.textContent=n<5?"Ожидаем «"+zeroLessons[n-1][7]+"». Проверь замену "+before+" → "+after+".":test;
    };
}
function watchZero(){
    const report=()=>{
        const box=document.getElementById("result");
        parent.postMessage(JSON.stringify({zeroResult:{value:box?.textContent.trim(),night:box?.classList.contains("night")}}),"*");
    };
    window.addEventListener("message",e=>{
        if(e.source!==parent||e.data!=="check-zero")return;
        report();
        new MutationObserver(report).observe(document.body,{subtree:true,attributes:true,childList:true,characterData:true});
    },{once:false});
}
function workshop(){
    const params=new URLSearchParams(location.search);
    const zero=/^[1-8]$/.test(params.get("zero"))?Number(params.get("zero")):0;
    const task=!zero && allTasks.find(t=>String(t.id)===params.get("task"));
    const consoleView=document.querySelector(".playground-main");
    if(params.has("console")){
        consoleView.hidden=false;
        const old=params.get("console");
        if(/^[1-9]\d*$/.test(old) && Number(old)<=362){
            const editor=consoleView.querySelector(".editor");
            editor.dataset.draftKey+="."+old;
            editor.dataset.source="./python/task.py";
        }
        return;
    }
    const root=document.querySelector("#work");
    root.hidden=false;
    const project=task?.project || "Мастерская";
    const color=task?.color || "#286547";
    const key="pystudio.web.v1."+(zero?"zero."+zero:task?.id || "sandbox");
    const fields=[...root.querySelectorAll("textarea")];
    const message=root.querySelector("#message");
    const previousStarter=[
        `<h2>${project}</h2>
<label for="field">Название</label>
<input id="field" value="${project}">
<button id="go">Показать</button>
<output id="result">Ожидание</output>`,
        `body { font: 17px system-ui; padding: 18px; color: #233127; }
input, button { padding: 10px; font: inherit; max-width: 100%; }
button { background: ${color}; color: white; border: 0; border-radius: 8px; }
output { display: block; margin-top: 16px; }
.accent { border: 2px solid ${color}; }`,
        `from pyscript import document, when, display

field = document.querySelector("#field")
result = document.querySelector("#result")

@when("click", "#go")
def handle(event):
    ${task ? "pass  # Добавь действие" : "result.textContent = field.value"}`
    ];
    if(task && task.moduleIndex<2) previousStarter[2]='from pyscript import document, display\n\n# Напиши код для запуска при загрузке\n';
    if(task?.moduleIndex===10) previousStarter[0]+='\n<canvas id="plot" width="300" height="180"></canvas>';
    const analytics=task?.title==="Панель аналитики";
    const intro=task && task.moduleIndex<2;
    const starter=[
        `<main>
<header>
  <small>${task ? "№ "+task.id+"  /  "+task.title : "Песочница PyScript"}</small>
  <h2>${project}</h2>
</header>
<section>
  <label for="field">${analytics?"Новое измерение":"Название проекта"}</label>
  <div class="row">
    <input id="field" ${analytics?'type="number" placeholder="Например, 24"':'value="'+project+'"'}>
    <button id="go" ${intro?'hidden':''}>${analytics?"Добавить":"Показать"} →</button>
  </div>
  <small>Результат</small>
  <output id="result" aria-live="polite">${intro?"Напиши код во вкладке Python и нажми «Запустить».":analytics?"Введи число и нажми «Добавить».":"Измени название и нажми «Показать»."}</output>${task?.moduleIndex===10 || task?.level===3?'\n  <canvas id="plot" width="300" height="180"></canvas>':''}
</section>
</main>`,
        `:root { --ink: ${color}; }
* { box-sizing: border-box; }
body { margin: 0; padding: 5%; font: 16px/1.5 system-ui; color: #233832; background: #f5f6ef; }
main { margin: auto; max-width: 540px; background: white; border-radius: 22px; overflow: hidden; box-shadow: 0 10px 32px #253c3012; }
header, section { padding: clamp(16px,5vw,28px); }
header { background: var(--ink) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 130'%3E%3Ccircle cx='145' cy='38' r='21' fill='%23ffd595'/%3E%3Cpath fill='%23fff' opacity='.25' d='M0 130L90 30L132 87L175 53L200 84V130Z'/%3E%3Cpath fill='%23002423' opacity='.45' d='M48 130L119 72L141 90L200 42V130Z'/%3E%3C/svg%3E") right bottom / 43% auto no-repeat; color: white; }
small, label { display: block; font-size: 13px; font-weight: 650; }
header small { max-width: 66%; }
h2 { margin: 6px 0; font-size: clamp(21px,6vw,32px); }
.row { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0 20px; }
input, button { padding: 11px 14px; font: inherit; border-radius: 12px; }
input { flex: 3 1 135px; min-width: 0; border: 1px solid #ccd8d4; color: inherit; }
button { flex: 1; background: var(--ink); color: white; border: none; cursor: pointer; white-space: nowrap; }
button:hover { filter: brightness(1.16); }
button:active { transform: translateY(2px); }
output { display: block; margin-top: 7px; padding: 14px; background: color-mix(in srgb,var(--ink) 7%,white); color: var(--ink); border-radius: 12px; }
canvas { max-width: 100%; }
.accent { border: 2px solid var(--ink); }`,
        intro?previousStarter[2]:previousStarter[2].replace("pass  # Добавь действие",analytics?
            'if not field.value:\n        result.textContent = "Сначала введи число"\n        return\n    result.textContent = f"Измерение: {field.value}"\n    # Теперь добавь хранение измерений и расчёт среднего':
            'result.textContent = field.value  # Измени под задачу')
    ];
    if(task){
        document.title=task.name+" · PyStudio";
        const prev=allTasks[task.id-2],next=allTasks[task.id];
        const checks=readChecks(task.id);
        const criteria=[task.goal,task.extra,task.level===3?"После перезагрузки проект восстанавливается из сохранённых данных.":practiceChecks[task.moduleIndex]];
        root.querySelector("#assignment").innerHTML=`
            <div class="steps"><a href="./#tasks">← Все задания</a>
                <span>${task.level===3?'Гранд-задача':'Модуль '+(task.moduleIndex+1)+' из 12'} · ${task.topic}</span>
                <div>${prev?`<a href="${prev.url}">← № ${prev.id}</a>`:""}
                ${next?`<a href="${next.url}">№ ${next.id} →</a>`:""}</div>
            </div>
            <details open class="reading">
                <summary>Конспект · ${task.topic}</summary>
                <div><p>${escapeMarkup(task.note)}</p><pre>${escapeMarkup(task.example)}</pre></div>
            </details>
            <div class="brief">
              <div><small style="color:${colors[task.level]||'#ffda94'}">№ ${task.id} · ${levels[task.level]||'Гранд-задача'}</small>
                <h1>${task.name}</h1><p>${escapeMarkup(task.description)}</p>
                <details><summary>Подсказка</summary><p>${escapeMarkup(task.hint)}</p></details>
              </div>
              <div class="review"><strong>Самопроверка</strong><output id="score"></output>
                ${criteria.map((text,i)=>`<label><input type="checkbox" ${checks[i]?"checked":""}>${escapeMarkup(text)}</label>`).join("")}
              </div>
            </div>`;
        function score(){
            const n=checks.filter(Boolean).length;
            root.querySelector("#score").textContent=n===3?"✓ Выполнено":n+" / 3";
        }
        root.querySelectorAll(".review input").forEach((box,i)=>{
            box.onchange=()=>{
                checks[i]=box.checked;
                save("pystudio.checks."+task.id,checks);
                score();
            };
        });
        score();
    }
    const legacy=root.querySelector("#legacy");
    legacy.href="playground.html?console="+(task?.id||"");
    function load(name,fallback){
        try{return JSON.parse(localStorage.getItem(name))??fallback;}catch{return fallback;}
    }
    function save(name,value){
        try{localStorage.setItem(name,JSON.stringify(value));}
        catch{message.textContent="Не удалось сохранить данные в браузере.";}
    }
    function fill(values){
        fields.forEach((field,i)=>field.value=values[i]);
    }

    if(task?.level===3){
        starter[0]=starter[0].replace("Название проекта",task.id===361?"Название звезды":"Название прибора").replace('value="'+project+'"','placeholder="Введите название"').replace("Показать →","Добавить →").replace("Измени название и нажми «Показать».","Добавь первый элемент, затем нарисуй его на холсте.");
        starter[1]+="\ncanvas { display:block; margin-top:14px; background:#0b141a; border-radius:12px; }";
        starter[2]=starter[2].replace("@when", 'canvas = document.querySelector("#plot")\nctx = canvas.getContext("2d")\nstate = load_data() or {}\n\n@when');
    }
    if(zero) starter.splice(0,3,...zeroStarter(zero));
    const draft=load(key,starter);
    fill(draft.every((value,i)=>value===previousStarter[i])?starter:draft);
    const tabs=[...root.querySelectorAll("[data-tab]")];
    function choose(index){
        fields.forEach((field,i)=>{
            field.hidden=i!==index;
            tabs[i].setAttribute("aria-pressed",String(i===index));
        });
    }
    tabs.forEach((tab,i)=>tab.onclick=()=>choose(i));
    choose(2);
    const coach=zero?zeroGuide(root,zero,fields,choose,run):null;
    let frame, page;
    let timer;
    let pending=false;
    function run(){
        coach?.("loading");
        pending=false;
        clearTimeout(timer);
        const [html,css,python]=fields.map(field=>field.value);
        const stored=JSON.stringify(load(key+".data",null));
        const data=[project,"Парк","Студия"].map((name,i)=>({name,id:i+1,score:10*(i+1)}));
        const code=`from pyscript import document, window
import json
API = "data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data))}"
def load_data():
    return json.loads(${JSON.stringify(stored)})
def save_data(value):
    window.parent.postMessage(json.dumps({"save":value}), "*")

${python}
window.parent.postMessage('{"ready":true}', "*")`;
        const safe=code.replace(/<\/script/gi,"<\\/script");
        const preview=document.createElement("iframe");
        preview.title="Результат PyScript";
        preview.setAttribute("sandbox","allow-scripts allow-same-origin");
        const url=new URL("playground.html?preview",location.href);
        if(url.hostname==="127.0.0.1") url.hostname="localhost";
        else if(url.hostname==="localhost") url.hostname="127.0.0.1";
        preview.src=url.href;
        page=`<!doctype html><html lang="ru"><head><meta charset="utf-8">
            <meta name="viewport" content="width=device-width,initial-scale=1">
            <style>body{overflow-wrap:anywhere}pre{white-space:pre-wrap}script[type=py]{display:none}${css}</style>
            <script type="module" src="https://pyscript.net/releases/2026.7.3/core.js"><\/script>
            </head><body>${html}${zero?"<script>("+watchZero.toString()+")();</script>":""}<script type="py">\n${safe}\n<\/script></body></html>`;
        frame=preview;
        root.querySelector("#preview").replaceChildren(frame);
        message.textContent="Запускаем PyScript…";
        timer=setTimeout(()=>{coach?.("error");message.textContent="Проверь код в предпросмотре и доступ к сети.";},20000);
    }
    window.addEventListener("message",event=>{
        if(!frame || event.source!==frame.contentWindow || event.origin!==new URL(frame.src).origin || typeof event.data!=="string") return;
        let payload;
        try{payload=JSON.parse(event.data);}catch{return;}
        if(payload?.request) frame.contentWindow.postMessage({page},event.origin);
        if(payload?.ready && !pending){
            clearTimeout(timer);
            message.textContent="PyScript готов";
            if(zero) frame.contentWindow.postMessage("check-zero",event.origin);
        }
        if(payload?.zeroResult && !pending)coach?.("result",payload.zeroResult);
        if(payload && typeof payload==="object" && Object.hasOwn(payload,"save")) save(key+".data",payload.save);
    });
    fields.forEach(field=>{
        field.oninput=()=>{
            coach?.("edit");
            pending=true;
            save(key,fields.map(input=>input.value));
            clearTimeout(timer);
            if(root.querySelector("#auto").checked) timer=setTimeout(run,1100);
            else message.textContent="Изменения сохранены. Нажми «Запустить».";
        };
        field.onkeydown=e=>{
            if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){
                e.preventDefault();
                run();
            }
        };
    });
    root.querySelector("#auto").onchange=event=>{
        if(!pending) return;
        clearTimeout(timer);
        if(event.target.checked) run();
    };
    checkpointTools(root,key,fields,values=>{
        fill(values);
        save(key,values);
        run();
    });
    root.querySelector("#launch").onclick=run;
    root.querySelector("#reset").onclick=()=>{
        if(!confirm("Заменить текущий код стартовым шаблоном?")) return;
        fill(starter);
        save(key,starter);
        run();
    };
    run();
}
if(document.querySelector("#work")) workshop();


function catalog() {
    const search = document.querySelector("#tasks input");
    const path=document.createElement("div");
    path.className="zeroPath";
    document.querySelector("#count").before(path);
    let level = -1;
    let topic = "";
    function render() {
        const query = search.value.trim().toLowerCase().replace(/^№\s*/, "");
        const guided=level===-2;
        const showGuides=(guided||level===-1)&&!topic;
        const lessons=zeroLessons.map(([name],i)=>({name,n:i+1})).filter(t=>t.name.toLowerCase().includes(query)||query==="0");
        path.hidden=!showGuides||!lessons.length;
        path.innerHTML='<small>УРОВЕНЬ 0 · С НУЛЯ</small><h3>Как Python работает на странице</h3><p>8 коротких шагов с проверкой результата. Начни с готового кода.</p><div>'+lessons.map(t=>'<a href="'+zeroUrl(t.n)+'">'+(zeroDone(t.n)?"✓ ":"0."+t.n+"  ")+t.name+'</a>').join("")+'</div>';
        document.querySelector("#exercises").hidden=guided;
        document.querySelector("#count").hidden=guided;
        const finals=document.querySelector(".finals");
        if(finals)finals.hidden=level!==-1||!!topic||!!query;
        if(guided)return;
        const results = tasks.filter(task =>
            (level < 0 || task.level === level) && (!topic || topic === task.topic) &&
            (!query || String(task.id) === query || (task.name+" "+task.topic).toLowerCase().includes(query)));
        const done=new Set(tasks.filter(t=>readChecks(t.id).every(Boolean)).map(t=>t.id));
        document.querySelector("#count").textContent = "Найдено заданий: " + results.length + " · Выполнено " + done.size + " из 360";
        document.querySelector("#exercises").innerHTML = results.map(task =>
            `<a href="${task.url}"><span>№ ${task.id}</span><b>${done.has(task.id)?"✓ ":""}${task.name}</b>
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
    filters("levels",["Все уровни","0 · С нуля",...levels],index => {
        level=index===0?-1:index===1?-2:index-2;
        if(level===-2){
            search.value="";
            topic="";
            const topics=document.querySelector("#topics");
            topics.querySelector(".active").classList.remove("active");
            topics.firstElementChild.classList.add("active");
        }
        document.querySelector("#topics").hidden=level===-2;
        document.querySelector("#topics").previousElementSibling.hidden=level===-2;
    });
    const topics = ["Все темы",...new Set(tasks.map(task=>task.topic))];
    filters("topics",topics,index => topic=index ? topics[index] : "");
    search.oninput = render;
    window.addEventListener("pageshow",render);
    render();
    const finals=document.createElement("div");
    finals.className="finals";
    finals.innerHTML=grandTasks.map(t=>'<a href="'+t.url+'">✦ Гранд-задача № '+t.id+' · '+t.name+' ↗</a>').join("");
    document.querySelector("#exercises").before(finals);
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
    const poles=grandTasks.map((task,i)=>{
        const link=document.createElement("a");
        link.href=task.url;
        link.className="polar";
        link.innerHTML='<b>✦</b><span><small>Гранд-задача '+(i+1)+'</small>'+task.title+'</span>↗';
        canvas.after(link);
        return link;
    });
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
    // Render the atmosphere and orbital paths once, then rescale with the globe.
    const sky=document.createElement("canvas");
    sky.width=sky.height=1200;
    const g=sky.getContext("2d");
    g.translate(600,600);
    const aura=g.createRadialGradient(0,0,0,0,0,600);
    ["#fffce2","#fff3a4","#ffb65c","#c77a32","#2f8074","#10453f","#133e38","#77faca88","#5becc525","#53eeb900"].forEach((c,i)=>
        aura.addColorStop([0,.07,.115,.12,.21,.36,.66,.69,.74,1][i],c));
    g.fillStyle=aura;
    g.fillRect(-600,-600,1200,1200);
    for(const [a,b,r] of [[565,204,-.36],[506,301,.58],[438,438,0],[162,162,0],[112,112,0]]){
        g.save();
        g.rotate(r);
        g.beginPath();
        g.ellipse(0,0,a,b,0,0,2*PI);
        g.lineWidth=1.6;
        g.strokeStyle="#b9ffdf60";
        g.stroke();
        g.fillStyle="#ffda91";
        g.beginPath();
        g.arc(a,0,5,0,2*PI);
        g.fill();
        g.restore();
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
        radius=Math.min(width * (narrow ? .46 : .39),narrow ? height*.5-161 : height*.43)*zoom;
        const extent=radius/.69;
        const overview=clamp((1.65-zoom)/.65,0,1);
        if(overview>0){
            ctx.globalAlpha=overview;
            ctx.drawImage(sky,cx-extent,cy-extent,extent*2,extent*2);
            ctx.globalAlpha=1;
        }
        const pitchSin=sin(pitch), pitchCos=cos(pitch);
        poles.forEach((link,i)=>{
            const sign=i?1:-1;
            const y=cy+sign*radius*.966*pitchCos;
            const hide=zoom>1.3 || sign*pitchSin<-.16 || y<24 || y>height-24;
            if(link.hidden!==hide) link.hidden=hide;
            if(!hide){
                const pos="translate("+Math.round(cx)+"px,"+Math.round(y)+"px) translate(-50%,-50%)";
                if(link.style.transform!==pos) link.style.transform=pos;
            }
        });
        const halfWidth=width/2+radius*.17;
        const halfHeight=height/2+radius*.17;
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

        if(zoom<=1.3 && target.zoom<=1.3) select(null);
        else if(zoom>1.3 && !pointers.size && Math.abs(target.yaw-yaw)+Math.abs(target.pitch-pitch)<.025) {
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
            ctx.globalAlpha=Math.min(1,(p.z-.055)*7)*(.22+.78*p.z*p.z)*(1-overview*(.08+.81*Math.max(0,1-(1-p.z)*14)));
            ctx.drawImage(sheet,p.left,p.top,200,148,-50,-37,100,74);
            if(overview && p.z>.96){
                ctx.globalAlpha=overview*Math.min(1,(p.z-.96)*50);
                ctx.font="bold 21px monospace";
                ctx.fillStyle="#10221d";
                ctx.fillRect(-46,-30,65,24);
                ctx.fillStyle=colors[t.level];
                ctx.fillText("№"+t.id,-42,-10);
            }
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
        select(p);
        turnTo(-p.lon);
        target.pitch=p.lat;
        target.zoom=Math.max(2.4,target.zoom);
        motion(false);
    }
    function resize(value) {
        target.zoom=clamp(value,1,6);
        if(target.zoom<=1.3) select(null);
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
    function updateProgress(){
        const states=tasks.map(t=>readChecks(t.id));
        const count=states.filter(row=>row.every(Boolean)).length;
        document.querySelector("#completed").textContent=count+" из 360";
        document.querySelector(".journey progress").value=count;
        const next=tasks.find((t,i)=>states[i].some(Boolean)&&!states[i].every(Boolean))||tasks.find((t,i)=>!states[i].every(Boolean));
        const link=document.querySelector(".intro .cta");
        const unfinished=zeroLessons.findIndex((_,i)=>!zeroDone(i+1));
        const start=document.querySelector("#startZero");
        start.href=zeroUrl(unfinished<0?1:unfinished+1);
        start.textContent=unfinished<0?"✓ Повторить уровень 0":unfinished?"Уровень 0 · Шаг "+(unfinished+1)+" →":"С нуля · 8 шагов →";
        link.href=next?.url||"#tasks";
        link.textContent=!next?"Повторить задания →":count||states.some(row=>row.some(Boolean))?"Продолжить · № "+next.id+" →":"Начать практику →";
    }
    window.addEventListener("pageshow",updateProgress);
    updateProgress();
    function route(){
        const hash=["#tasks","#notes","#sites"].includes(location.hash)?location.hash:"#home";
        document.querySelectorAll("main section").forEach(s=>s.hidden="#"+s.id!==hash);
        for(const link of document.querySelectorAll("nav a")){
            if(link.hash===hash){
                link.setAttribute("aria-current","page");
                document.title="PyStudio · "+link.textContent;
            } else link.removeAttribute("aria-current");
        }
        if(location.hash==="#atlas") document.querySelector(".atlas").scrollIntoView();
        else window.scrollTo(0,0);
    }
    window.addEventListener("hashchange",route);
    route();
}
