/* Python з нуля · 9 клас — уроки й автоперевірка  */
/* Налаштування курсу */
/* назви уроків в адресах, англійською: lesson/2-break-and-continue і #lesson-2-break-and-continue; порядок — як у LESSONS */
const SLUGS=["introduction", "random", "break-and-continue", "lists", "list-input-and-output", "list-methods", "sum-min-max", "grade-book", "sorting-lists", "searching-lists", "functions-and-turtle", "strings", "dictionaries", "math-and-datetime", "custom-modules", "pygame-zero-game", "try-except", "files", "caesar-cipher", "grid"];
const COURSE={g:9,key:'lpy9:',url:'https://whyuxavier.github.io/learn-python-9/',other:{g:8,url:'../learn-python-8/'},
 title:'Списки, рядки, модулі та ігри',zero:true,ver:3,
 stages:[['Старт','start',0,2],['Списки','list',3,9],['Функції й рядки','fn',10,12],['Модулі','mod',13,15],['Бонус','win',16,19]],qAt:15,
 /* самоперевірка наприкінці розділу: тест відкривається в новій вкладці; k — ключ збереження тесту (зірки) */
 checks:[
  {at:2,u:'https://whyuxavier.github.io/it-maysternia/test/review-8/',t:'Повторення 8 класу: що виведе програма?',d:'Вивід, умови, цикли й вікна tkinter',k:'review8.v1'},
  {at:9,u:'https://whyuxavier.github.io/it-maysternia/test/lists/',t:'Списки: що виведе програма?',d:'Індекси, split, sort і пошук у списках',k:'lists.v1'},
  {at:12,u:'https://whyuxavier.github.io/it-maysternia/test/strings/',t:'Рядки й словники: що виведе програма?',d:'Функції, зрізи, методи рядків і словники',k:'strings.v1'},
  {at:15,u:'https://whyuxavier.github.io/it-maysternia/test/modules/',t:'Модулі: що виведе програма?',d:'math, datetime, random і власні модулі',k:'modules.v1'}
 ],
 mk:["анкета нового сезону", "жеребкування турніру", "вхід у гостьовий Wi-Fi", "графік чергувань", "список покупок до свята", "речі для походу", "звіт метеостанції", "журнал оцінок", "рейтинг забігу", "бюро знахідок", "план евакуації", "перевірка пароля", "облік бібліотеки", "помічник ремонту", "тести модуля від ШІ", "власна гра", "каса ярмарку", "журнал гуртка", "шифратор для квесту", "калькулятор закону Ома"]};

/* Схеми інтерфейсу курсу для уроку 0 (кольори — з теми сайту) */
const GD={
tabs:`<svg viewBox="0 0 150 90" aria-hidden="true"><rect x="1" y="1" width="148" height="88" rx="12" style="fill:var(--sf2);stroke:var(--bd)"/><rect x="10" y="10" width="62" height="22" rx="8" style="fill:var(--ac)"/><text x="41" y="25" text-anchor="middle" font-size="11" fill="#fff" font-weight="600">Теорія</text><text x="104" y="25" text-anchor="middle" font-size="11" style="fill:var(--mu)">Завдання</text><rect x="12" y="44" width="110" height="6" rx="3" style="fill:var(--bd)"/><rect x="12" y="56" width="126" height="6" rx="3" style="fill:var(--bd)"/><rect x="12" y="68" width="84" height="6" rx="3" style="fill:var(--bd)"/></svg>`,
run:`<svg viewBox="0 0 150 90" aria-hidden="true"><rect x="1" y="1" width="148" height="52" rx="10" style="fill:var(--ed);stroke:var(--bd)"/><text x="10" y="22" font-size="10" font-family="monospace" style="fill:var(--c-b)">print<tspan style="fill:var(--tx)">(</tspan><tspan style="fill:var(--c-s)">"Привіт!"</tspan><tspan style="fill:var(--tx)">)</tspan></text><rect x="86" y="32" width="56" height="16" rx="6" style="fill:var(--ok)"/><path d="M95 36v8l6-4z" fill="#fff"/><text x="104" y="44" font-size="8.5" fill="#fff" font-weight="600">Запустити</text><rect x="1" y="59" width="148" height="30" rx="10" style="fill:var(--cn);stroke:var(--bd)"/><text x="10" y="78" font-size="10" font-family="monospace" style="fill:var(--tx)">Привіт!</text></svg>`,
check:`<svg viewBox="0 0 150 90" aria-hidden="true"><rect x="1" y="1" width="148" height="88" rx="12" style="fill:var(--sf2);stroke:var(--bd)"/><rect x="12" y="14" width="14" height="14" rx="4" style="fill:var(--ok)"/><path d="M15 21l3 3 5-6" fill="none" stroke="#fff" stroke-width="2"/><rect x="34" y="18" width="80" height="6" rx="3" style="fill:var(--bd)"/><path d="M128 14l-6 9h5l-2 7 7-10h-5z" style="fill:var(--ac2)"/><rect x="12" y="38" width="14" height="14" rx="4" style="fill:var(--ok)"/><path d="M15 45l3 3 5-6" fill="none" stroke="#fff" stroke-width="2"/><rect x="34" y="42" width="96" height="6" rx="3" style="fill:var(--bd)"/><rect x="12" y="62" width="14" height="14" rx="4" fill="none" style="stroke:var(--mu)"/><rect x="34" y="66" width="70" height="6" rx="3" style="fill:var(--bd)"/></svg>`,
share:`<svg viewBox="0 0 150 90" aria-hidden="true"><rect x="1" y="1" width="148" height="88" rx="12" style="fill:var(--sf2);stroke:var(--bd)"/><rect x="112" y="8" width="28" height="20" rx="7" style="fill:var(--sf);stroke:var(--bd)"/><circle cx="119" cy="18" r="1.6" style="fill:var(--tx)"/><circle cx="126" cy="18" r="1.6" style="fill:var(--tx)"/><circle cx="133" cy="18" r="1.6" style="fill:var(--tx)"/><rect x="40" y="34" width="100" height="22" rx="7" style="fill:var(--sf);stroke:var(--ac)"/><text x="52" y="49" font-size="10" style="fill:var(--tx)" font-weight="600">Здати роботу</text><rect x="10" y="64" width="130" height="16" rx="5" style="fill:var(--cn);stroke:var(--bd)"/><text x="16" y="75" font-size="8" font-family="monospace" style="fill:var(--mu)">https://…#s=…</text></svg>`,
err:`<svg viewBox="0 0 150 90" aria-hidden="true"><rect x="1" y="1" width="148" height="88" rx="12" style="fill:var(--cn);stroke:var(--bd)"/><circle cx="18" cy="20" r="7" style="fill:var(--er)"/><path d="M18 16v5M18 24v.5" stroke="#fff" stroke-width="2" stroke-linecap="round"/><text x="31" y="24" font-size="10" font-weight="600" style="fill:var(--er)">Рядок 3</text><rect x="12" y="38" width="120" height="6" rx="3" style="fill:var(--bd)"/><rect x="12" y="52" width="96" height="6" rx="3" style="fill:var(--bd)"/><rect x="12" y="66" width="110" height="6" rx="3" style="fill:var(--bd)"/></svg>`
};
const gd=(k,t)=>'<div class="gd">'+GD[k]+'<p>'+t+'</p></div>';

const LESSONS=[
/* ===== 0 ===== */
{t:`Знайомство: повертаємось у студію`,s:`Знайомство`,
sit:`Новий навчальний рік — і ти знову в шкільній ІТ-студії. Цього року замовлення серйозніші: програми працюватимуть з даними, списками, файлами, а наприкінці — власна гра. Спершу згадаймо головне й налаштуємо робоче місце.`,
th:`<p>У 8 класі ти навчився основ Python. Коротко нагадаємо:</p>
<ul><li><code>print()</code> виводить дані, <code>input()</code> питає користувача (завжди повертає рядок, тому числа перетворюють: <code>int(input())</code>).</li>
<li><b>Змінні</b> зберігають значення, <b>f-рядки</b> підставляють їх у текст: <code>f"Привіт, {name}!"</code>.</li>
<li><b>Розгалуження</b> <code>if / elif / else</code> обирає дію, <code>and</code>, <code>or</code>, <code>not</code> поєднують умови.</li>
<li><b>Цикли</b>: <code>for i in range(n)</code> — коли відомо, скільки повторень, <code>while умова</code> — поки умова істинна.</li>
<li><b>Функції</b> <code>def</code> і віконні програми <b>tkinter</b>.</li></ul>
<p>Цього року додамо <b>списки</b> й <b>словники</b> — способи зберігати багато даних, <b>рядки</b> як дані, роботу з <b>файлами</b>, обробку помилок, тестування і створення гри.</p>
<h3>Як працювати з курсом</h3>
`+gd('tabs',`Урок відкривається <b>завданням</b> — замовленням студії. Кнопка <b>Теорія</b> відкриває пояснення й приклади, які можна запустити.`)+
gd('run',`Код пиши в редакторі й натискай <b>Запустити</b> (або <kbd>Ctrl</kbd>+<kbd>Enter</kbd>). Що вивела програма — з'явиться в полі <b>Результат</b>.`)+
gd('err',`Помилки курс пояснює українською й показує номер рядка.`)+
gd('check',`Вимоги з блискавкою ⚡ курс відмічає сам. Коли виконано всі — урок зараховано.`)+
gd('share',`Здати роботу: меню <b>⋯</b> → <b>Здати роботу</b> → прізвище та ім'я → посилання в Google Classroom.`)+
`<p>На спільному комп'ютері увімкни <b>Шкільний комп'ютер</b> у вікні <b>[i]</b>.</p>`,
cm:[[`input(), int(), float()`,`Введення й перетворення на числа.`],[`f"…{x}…"`,`Підстановка значень у текст.`],[`if / elif / else`,`Розгалуження.`],[`for i in range(n):`,`Повторити n разів.`],[`while умова:`,`Повторювати, поки умова істинна.`],[`def name():`,`Оголосити функцію.`]],
exs:[{t:`Розминка: вік у днях`,c:`name = input("Як тебе звати? ")\nage = int(input("Скільки тобі років? "))\nprint(f"{name}, ти прожив(ла) приблизно {age * 365} днів")`},
{t:`Розминка: цикл і умова`,c:`for n in range(1, 11):\n    if n % 2 == 0:\n        print(n, "— парне")\n    else:\n        print(n, "— непарне")`}],
how:[[`age * 365`,`Обчислення просто у фігурних дужках f-рядка.`],[`n % 2 == 0`,`Остача від ділення на 2 дорівнює 0 — число парне.`]],
err:[`Обчислення з рядком без <code>int()</code>.`,`Забута двокрапка після <code>if</code>, <code>for</code>, <code>def</code>.`,`Немає відступу всередині блоку.`],
task:`Анкета нового сезону. Доробити: гілку else з порадою для тих, хто програмує 5 годин і більше, а потім цикл for, який виводить, скільки годин набереться за кожен із 4 тижнів.`,
io:`Ім'я: Максим\nГодин програмування на тиждень: 3\nВітаємо в студії, Максим!\nПорада: додай ще годину — і прогрес буде помітніший.\nТиждень 1: 3 год\nТиждень 2: 6 год\nТиждень 3: 9 год\nТиждень 4: 12 год`,
ok:[`Два запитання через <code>input()</code>, години перетворено на число.`,`Привітання виведено f-рядком.`,`Порада залежить від кількості годин (<code>if / else</code>).`,`Тижні виводить цикл <code>for</code>, години накопичуються.`,`Роботу здано: ⋯ → «Здати роботу».`],
hints:[`Накопичення: перед циклом <code>total = 0</code>, у циклі <code>total += hours</code>.`,`Цикл по тижнях: <code>for week in range(1, 5):</code>.`],
sol:[`name = input("Ім'я: ")\nhours = int(input("Годин програмування на тиждень: "))\nprint(f"Вітаємо в студії, {name}!")\nif hours < 5:\n    print("Порада: додай ще годину — і прогрес буде помітніший.")\nelse:\n    print("Порада: чудовий темп! Спробуй власний проєкт.")\ntotal = 0\nfor week in range(1, 5):\n    total += hours\n    print(f"Тиждень {week}: {total} год")\n`,`name = input("Ім'я: ").strip().title()\nhours = float(input("Годин програмування на тиждень: "))\nprint(f"Вітаємо в студії, {name}!")\nif hours < 2:\n    print("Порада: почни з 20 хвилин щодня — це вже 2 години на тиждень.")\nelif hours < 5:\n    print("Порада: додай ще годину — і прогрес буде помітніший.")\nelse:\n    print("Порада: чудовий темп! Спробуй власний проєкт.")\ntotal = 0\nfor week in range(1, 5):\n    total += hours\n    print(f"Тиждень {week}: {total:g} год " + "■" * int(total))\n`],
c:`name = input("Ім'я: ")\nhours = int(input("Годин програмування на тиждень: "))\nprint(f"Вітаємо в студії, {name}!")\nif hours < 5:\n    print("Порада: додай ще годину — і прогрес буде помітніший.")\n`},
/* ===== 1 ===== */
{t:`Випадкові числа: модуль random`,s:`Випадкові числа`,
sit:`Школа проводить турнір з кіберфутболу. Щоб ніхто не сказав, що команди склали «за дружбою», жеребкування доручили програмі. Вона чесно розподіляє учасників і визначає, хто починає.`,
th:`<p>Комп'ютер не кидає кубик, але вміє генерувати <b>псевдовипадкові</b> числа — їх неможливо передбачити, тож для ігор і жеребкувань вони підходять ідеально. Функції для цього — у модулі <b>random</b>, його підключають на початку: <code>import random</code>.</p>
<ul><li><code>random.randint(1, 6)</code> — ціле число від 1 до 6 <b>включно</b> (як кубик);</li>
<li><code>random.random()</code> — дробове число від 0 до 1 (зручно для ймовірностей: <code>if random.random() &lt; 0.3</code> — подія з шансом 30 %);</li>
<li><code>random.choice(["орел", "решка"])</code> — випадковий елемент з набору.</li></ul>
<p>Можна підключити лише потрібну функцію: <code>from random import randint</code> — тоді пишемо просто <code>randint(1, 6)</code>.</p>
<p>Випадковість у циклі: кожне повторення дає нове число. Так моделюють серію кидків чи розподіляють багато учасників.</p>`,
cm:[[`import random`,`Підключити модуль.`],[`random.randint(a, b)`,`Ціле від a до b включно.`],[`random.random()`,`Дробове від 0 до 1.`],[`random.choice([…])`,`Випадковий елемент.`],[`from random import randint`,`Підключити одну функцію.`]],
exs:[{t:`Кубик`,c:`import random\nroll = random.randint(1, 6)\nprint("Випало:", roll)\nif roll == 6:\n    print("Шістка! Ходиш ще раз")`},
{t:`10 кидків монетки`,d:`Запусти кілька разів — результат щоразу інший.`,c:`import random\nheads = 0\nfor i in range(10):\n    side = random.choice(["орел", "решка"])\n    print(side)\n    if side == "орел":\n        heads += 1\nprint("Орлів:", heads)`}],
how:[[`random.randint(1, 6)`,`Обидві межі входять: можливі 1, 2, 3, 4, 5, 6.`],[`random.choice(["орел", "решка"])`,`Одне з двох значень навмання.`]],
err:[`Забули <code>import random</code> — NameError.`,`<code>randint(1, 6)</code> без <code>random.</code>, хоча підключено <code>import random</code>.`,`Випадкове число згенеровано один раз до циклу — тоді в циклі воно не змінюється.`],
task:`Жеребкування турніру. Доробити: порахуй гравців обох команд, виведи підсумок і випадково визнач, хто починає матч.`,
io:`Скільки учасників? 4\nІм'я: Оля → Сині\nІм'я: Петро → Жовті\nІм'я: Даня → Жовті\nІм'я: Іра → Сині\nСиніх: 2, Жовтих: 2\nМатч починають: Жовті`,
ok:[`Підключено модуль <code>random</code>.`,`Імена вводяться в циклі (стільки разів, скільки учасників).`,`Команду обирає <code>randint</code> або <code>choice</code>.`,`Програма рахує гравців у кожній команді.`,`Хто починає — визначено випадково.`,`Бонус: якщо різниця між командами більша за 1, програма повідомляє «Команди нерівні — переграємо жеребкування!».`],
hints:[`Цикл по учасниках: <code>for i in range(n):</code>, усередині <code>input("Ім'я: ")</code>.`,`<code>team = random.choice(["Сині", "Жовті"])</code>, далі <code>if team == "Сині": blue += 1</code>.`,`Різниця без знака: <code>abs(blue - yellow)</code>.`],
sol:[`import random\ncount = int(input("Скільки учасників? "))\nblue = 0\nyellow = 0\nfor i in range(count):\n    name = input("Ім'я: ")\n    team = random.choice(["Сині", "Жовті"])\n    print(name, "→", team)\n    if team == "Сині":\n        blue += 1\n    else:\n        yellow += 1\nprint(f"Синіх: {blue}, Жовтих: {yellow}")\nprint("Матч починають:", random.choice(["Сині", "Жовті"]))\n`,`from random import choice, randint\nTEAMS = ["Сині", "Жовті"]\ncount = int(input("Скільки учасників? "))\nblue = 0\nyellow = 0\nfor i in range(count):\n    name = input("Ім'я: ")\n    team = choice(TEAMS)\n    print(name, "→", team)\n    if team == "Сині":\n        blue += 1\n    else:\n        yellow += 1\nprint(f"Синіх: {blue}, Жовтих: {yellow}")\nif abs(blue - yellow) > 1:\n    print("Команди нерівні — переграємо жеребкування!")\nprint("Матч починають:", TEAMS[randint(0, 1)])\n`],
c:`import random\ncount = int(input("Скільки учасників? "))\nblue = 0\nfor i in range(count):\n    name = input("Ім'я: ")\n    team = random.choice(["Сині", "Жовті"])\n    print(name, "→", team)\n    if team == "Сині":\n        blue += 1\n`},
/* ===== 2 ===== */
{t:`Цикли: break і continue`,s:`Цикли: break і continue`,
sit:`У школі гостьова Wi-Fi мережа для батьків на зборах. Адміністратор просить програму входу: три спроби ввести пароль, порожнє введення не рахувати, а після трьох помилок — пауза.`,
th:`<p>Ти вже знаєш цикли <code>for</code> і <code>while</code>. Ними можна керувати зсередини:</p>
<ul><li><code>break</code> — негайно <b>зупинити</b> цикл (наприклад, пароль правильний — далі питати не треба);</li>
<li><code>continue</code> — <b>пропустити</b> решту команд цього повторення й перейти до наступного (наприклад, порожнє введення не рахуємо).</li></ul>
<p>Часто цикл пишуть як <code>while True:</code> — «повторювати завжди» — і виходять з нього через <code>break</code>, коли досягли мети.</p>
<p>Лічильник спроб дозволяє обмежити повторення: <code>attempts += 1</code> і <code>if attempts == 3: break</code>.</p>
<p>Щоб після циклу знати, чим він закінчився, використовують змінну-<b>прапорець</b>: <code>ok = False</code> до циклу, <code>ok = True</code> перед <code>break</code>.</p>`,
cm:[[`break`,`Вийти з циклу.`],[`continue`,`Перейти до наступного повторення.`],[`while True:`,`Нескінченний цикл — вихід через break.`],[`ok = False … ok = True`,`Прапорець: чим закінчився цикл.`]],
exs:[{t:`Вгадай число з break`,c:`import random\nsecret = random.randint(1, 10)\nwhile True:\n    guess = int(input("Твоє число (1–10): "))\n    if guess == secret:\n        print("Вгадав!")\n        break\n    print("Ні, ще раз")`},
{t:`continue: лише парні`,c:`for n in range(1, 11):\n    if n % 2 != 0:\n        continue\n    print(n)`}],
how:[[`while True:`,`Питаємо, доки не вгадає.`],[`break`,`Вгадав — виходимо з циклу.`],[`continue`,`Непарне число пропускаємо: print не виконується.`]],
err:[`<code>while True</code> без <code>break</code> — нескінченний цикл.`,`<code>continue</code> перед зміною лічильника в while — лічильник не росте, цикл «застрягає».`,`<code>break</code> поза циклом — SyntaxError.`],
task:`Вхід у гостьовий Wi-Fi. Доробити: порожнє введення не рахується як спроба (continue з повідомленням). Після трьох помилок — «Мережу заблоковано» і відлік 5…1 через for і range(5, 0, -1).`,
io:`Пароль: \nПорожній пароль не рахується\nПароль: lider\nНеправильно. Залишилось спроб: 2\nПароль: Lider2026\nПідключено!`,
ok:[`Цикл <code>while</code> з лічильником спроб.`,`Правильний пароль — <code>break</code>.`,`Порожнє введення пропускається через <code>continue</code> і не зменшує спроби.`,`Після помилки виводиться, скільки спроб залишилось.`,`Після трьох помилок — повідомлення про блокування і відлік циклом <code>for</code> з <code>range(5, 0, -1)</code>.`,`Бонус: пароль приймається без зайвих пробілів по краях (<code>strip()</code>).`],
hints:[`Цикл <code>while attempts &lt; 3:</code>, перед ним <code>attempts = 0</code> і прапорець <code>connected = False</code>.`,`Після циклу: <code>if not connected:</code> — блокування й відлік.`],
sol:[`PASSWORD = "Lider2026"\ntries = 0\nconnected = False\nwhile tries < 3:\n    text = input("Пароль: ")\n    if text == "":\n        print("Порожній пароль не рахується")\n        continue\n    if text == PASSWORD:\n        print("Підключено!")\n        connected = True\n        break\n    tries += 1\n    print("Неправильно. Залишилось спроб:", 3 - tries)\nif not connected:\n    print("Мережу заблоковано")\n    for sec in range(5, 0, -1):\n        print(sec, "с")\n`,`PASSWORD = "Lider2026"\ntries = 0\nwhile tries < 3:\n    text = input("Пароль: ").strip()\n    if not text:\n        print("Порожній пароль не рахується")\n        continue\n    if text == PASSWORD:\n        print("Підключено!")\n        break\n    tries += 1\n    print(f"Неправильно. Залишилось спроб: {3 - tries}")\nelse:\n    print("Мережу заблоковано. Нова спроба через:")\n    for sec in range(5, 0, -1):\n        print(f"{sec} с")\n`],
c:`PASSWORD = "Lider2026"\ntries = 0\nwhile tries < 3:\n    text = input("Пароль: ")\n    if text == PASSWORD:\n        print("Підключено!")\n        break\n    tries += 1\n    print("Неправильно. Залишилось спроб:", 3 - tries)\n`},
/* ===== 3 ===== */
{t:`Списки: створення, індекси, заміна`,s:`Списки`,
sit:`Класна керівниця 9-Б щотижня складає графік чергувань і щоразу переписує його, коли хтось захворів. Студія робить програму: графік зберігається списком, а заміну можна зробити однією командою.`,
th:`<p><b>Список</b> (<code>list</code>) зберігає багато значень в одній змінній. Елементи записують у квадратних дужках через кому: <code>names = ["Оля", "Петро", "Іра"]</code>.</p>
<p>Кожен елемент має номер — <b>індекс</b>. Нумерація з нуля: <code>names[0]</code> — перший елемент, <code>names[-1]</code> — останній. Довжина списку — <code>len(names)</code>.</p>
<p>Елемент можна замінити: <code>names[1] = "Даня"</code>. Перевірити, чи є значення у списку: <code>"Іра" in names</code> (результат True або False).</p>
<p>Перебрати список можна двома способами: <code>for name in names:</code> — по елементах, або <code>for i in range(len(names)):</code> — по індексах (коли потрібен і номер, і значення).</p>
<p>Два списки однакової довжини можна обробляти «паралельно»: <code>days[i]</code> і <code>names[i]</code> належать одне одному.</p>`,
cm:[[`a = [10, 20, 30]`,`Створити список.`],[`a[0], a[-1]`,`Перший і останній елемент.`],[`len(a)`,`Кількість елементів.`],[`a[1] = 25`,`Замінити елемент.`],[`x in a`,`Чи є x у списку.`],[`a.index(x)`,`Індекс першого входження x.`],[`for i in range(len(a)):`,`Перебір за індексами.`]],
exs:[{t:`Плейлист`,c:`songs = ["Обійми", "Мало мені", "Шум", "Квітка"]\nprint("Пісень:", len(songs))\nprint("Перша:", songs[0])\nprint("Остання:", songs[-1])\nsongs[2] = "Червона рута"\nprint(songs)`},
{t:`Чи є в списку`,c:`club = ["Оля", "Тарас", "Віка"]\nname = input("Ім'я: ")\nif name in club:\n    print("Є в гуртку, номер", club.index(name) + 1)\nelse:\n    print("Такого учня немає")`}],
how:[[`songs[-1]`,`Від'ємний індекс рахує з кінця.`],[`songs[2] = "Червона рута"`,`Третій елемент (індекс 2) замінено.`],[`club.index(name)`,`Індекс знайденого імені.`]],
err:[`Індекс за межами: у списку з 5 елементів немає <code>a[5]</code> — IndexError.`,`Номер для людей і індекс плутають: «третій» — це <code>[2]</code>.`,`<code>a.index(x)</code> без перевірки <code>x in a</code> — ValueError, якщо x немає.`],
task:`Графік чергувань. Доробити: запитай, хто захворів. Якщо такий учень є в графіку — запитай, хто його замінить, заміни ім'я за індексом (index) і виведи оновлений графік. Інакше повідом, що такого учня в графіку немає.`,
io:`Пн — Оля\nВт — Петро\nСр — Іра\nЧт — Даня\nПт — Соня\nХто захворів? Іра\nХто замінить? Марко\nПн — Оля\nВт — Петро\nСр — Марко\nЧт — Даня\nПт — Соня`,
ok:[`Два списки: дні й чергові (по 5 елементів).`,`Графік виводиться циклом по індексах (<code>range(len(…))</code>).`,`Перевірка, чи є учень у списку (<code>in</code>).`,`Заміна елемента за індексом (<code>index</code> і присвоєння).`,`Якщо учня немає — повідомлення.`,`Бонус: обмін двох чергових місцями (два імені вводить користувач).`],
hints:[`Індекс хворого: <code>i = duty.index(sick)</code>, заміна: <code>duty[i] = new</code>.`,`Обмін місцями: <code>duty[i], duty[j] = duty[j], duty[i]</code>.`],
sol:[`days = ["Пн", "Вт", "Ср", "Чт", "Пт"]\nduty = ["Оля", "Петро", "Іра", "Даня", "Соня"]\nfor i in range(len(days)):\n    print(days[i], "—", duty[i])\nsick = input("Хто захворів? ")\nif sick in duty:\n    new = input("Хто замінить? ")\n    pos = duty.index(sick)\n    duty[pos] = new\n    for i in range(len(days)):\n        print(days[i], "—", duty[i])\nelse:\n    print(sick, "немає в графіку")\n`,`days = ["Пн", "Вт", "Ср", "Чт", "Пт"]\nduty = ["Оля", "Петро", "Іра", "Даня", "Соня"]\n\ndef show():\n    for i in range(len(days)):\n        print(f"{days[i]} — {duty[i]}")\n\nshow()\nsick = input("Хто захворів? ").strip().title()\nif sick in duty:\n    duty[duty.index(sick)] = input("Хто замінить? ").strip().title()\n    show()\nelse:\n    print(f"{sick} немає в графіку")\na, b = input("Кого поміняти місцями? Два імені через пробіл: ").split()\nif a in duty and b in duty:\n    i, j = duty.index(a), duty.index(b)\n    duty[i], duty[j] = duty[j], duty[i]\n    show()\n`],
c:`days = ["Пн", "Вт", "Ср", "Чт", "Пт"]\nduty = ["Оля", "Петро", "Іра", "Даня", "Соня"]\nfor i in range(len(days)):\n    print(days[i], "—", duty[i])\n`},
/* ===== 4 ===== */
{t:`Введення й виведення списків`,s:`Введення й виведення`,
sit:`Клас готує новорічне свято. Староста збирає в чаті, що купити, — усі пишуть через кому, з зайвими пробілами, і список губиться в повідомленнях. Студія робить програму: вставив рядок — отримав охайний нумерований список покупок.`,
th:`<p>Досі списки були записані просто в коді. Але дані зазвичай вводить користувач. Є два способи <b>ввести список</b>:</p>
<ul><li><b>Одним рядком.</b> Метод <code>split()</code> розрізає рядок на частини й повертає список: <code>"10 7 12".split()</code> → <code>["10", "7", "12"]</code> (ділить за пробілами). <code>text.split(",")</code> ділить за комою.</li>
<li><b>По одному елементу.</b> Створюємо порожній список <code>items = []</code> і в циклі додаємо кожне значення в кінець: <code>items.append(x)</code>.</li></ul>
<p>Після <code>split()</code> елементи — це <b>рядки</b>. Числа треба перетворити, а зайві пробіли — прибрати. Для цього проходимо циклом і будуємо новий список: <code>for part in text.split(","): items.append(part.strip())</code>.</p>
<p>Способи <b>вивести список</b>:</p>
<ul><li><code>print(items)</code> — як є, з дужками й лапками (зручно для перевірки);</li>
<li>циклом — кожен елемент окремим рядком; <code>enumerate(items, start=1)</code> одразу дає номер і елемент;</li>
<li><code>", ".join(items)</code> — склеює рядки списку в один рядок через вказаний роздільник.</li></ul>`,
cm:[[`text.split()`,`Розрізати рядок за пробілами — отримати список.`],[`text.split(",")`,`Розрізати за комою.`],[`items = []`,`Порожній список.`],[`items.append(x)`,`Додати елемент у кінець.`],[`part.strip()`,`Прибрати пробіли з країв.`],[`for n, x in enumerate(items, start=1):`,`Перебір з номерами від 1.`],[`", ".join(items)`,`Склеїти список рядків в один рядок.`]],
exs:[{t:`Оцінки одним рядком`,d:`Введи кілька чисел через пробіл.`,c:`text = input("Оцінки через пробіл: ")
marks = []
for m in text.split():
    marks.append(int(m))
print(marks)
print("Перша:", marks[0], "остання:", marks[-1])
print("Усього:", len(marks))`},
{t:`Друзі по одному`,d:`Кількість відома — вводимо в циклі for і додаємо append.`,c:`n = int(input("Скільки друзів запросити? "))
friends = []
for i in range(n):
    friends.append(input(f"Друг {i + 1}: "))
for num, name in enumerate(friends, start=1):
    print(f"{num}) {name}")
print("Запрошені:", " · ".join(friends))`}],
how:[[`text.split()`,`Рядок «10 7 12» стає списком ["10", "7", "12"].`],[`marks.append(int(m))`,`Кожну частину перетворюємо на число й додаємо в новий список.`],[`enumerate(friends, start=1)`,`На кожному кроці дає пару: номер і ім'я.`],[`" · ".join(friends)`,`Усі імена в одному рядку через « · ».`]],
err:[`Обчислення з елементами після <code>split()</code> без <code>int()</code> — вони рядки.`,`<code>join</code> для списку чисел — TypeError: склеювати можна лише рядки.`,`<code>items = items.append(x)</code> — append нічого не повертає, і список зникне (стане None).`,`Забули <code>strip()</code> — у списку « торт » з пробілами.`],
task:`Список покупок до свята. Доробити: прибери зайві пробіли в кожному товарі (новий список через append і strip), виведи кількість товарів, нумерований список і всі товари одним рядком через кому (join).`,
io:`Що купити (через кому): мандарини,  торт ,свічки, сік\nТоварів: 4\n1. мандарини\n2. торт\n3. свічки\n4. сік\nКупити: мандарини, торт, свічки, сік`,
ok:[`Рядок розрізано за комою: <code>split(",")</code>.`,`Новий список без зайвих пробілів (<code>strip()</code> і <code>append</code>).`,`Виведено кількість товарів (<code>len</code>).`,`Нумерований список (<code>enumerate</code> або <code>range(len(…))</code>).`,`Усі товари одним рядком через <code>join</code>.`,`Бонус: після цього програма питає «Додати ще?», поки не введуть порожній рядок (<code>while</code>), і показує оновлений список.`],
hints:[`Новий список: <code>items = []</code>, далі <code>for part in text.split(","): items.append(part.strip())</code>.`,`Нумерація: <code>for n, item in enumerate(items, start=1): print(f"{n}. {item}")</code>.`,`Один рядок: <code>print("Купити:", ", ".join(items))</code>.`],
sol:[`text = input("Що купити (через кому): ")
items = []
for part in text.split(","):
    items.append(part.strip())
print("Товарів:", len(items))
for n, item in enumerate(items, start=1):
    print(f"{n}. {item}")
print("Купити:", ", ".join(items))
`,`text = input("Що купити (через кому): ")
items = []
for part in text.split(","):
    if part.strip() != "":
        items.append(part.strip())
while True:
    extra = input("Додати ще (Enter — готово): ").strip()
    if extra == "":
        break
    items.append(extra)
print("Товарів:", len(items))
for n, item in enumerate(items, start=1):
    print(f"{n}. {item}")
print("Купити:", ", ".join(items))
`],
c:`text = input("Що купити (через кому): ")
items = text.split(",")
print(items)
`},
/* ===== 5 ===== */
{t:`Методи списків`,s:`Методи списків`,
sit:`9-Б іде в похід на два дні. Кожен щось забуває, а список речей на папірці загубили. Студія робить програму-список: додати, прибрати, показати впорядковано — поки не сказали «кінець».`,
th:`<p>У списків є <b>методи</b> — дії, які змінюють список:</p>
<ul><li><code>a.append(x)</code> — додати в кінець;</li>
<li><code>a.insert(i, x)</code> — вставити на позицію i;</li>
<li><code>a.remove(x)</code> — прибрати перше входження x (якщо x немає — помилка, тож перевіряй <code>in</code>);</li>
<li><code>a.pop()</code> — забрати останній елемент (і повернути його);</li>
<li><code>a.sort()</code> — впорядкувати список; <code>sorted(a)</code> — повернути впорядковану копію, не змінюючи оригінал;</li>
<li><code>a.count(x)</code> — скільки разів трапляється x.</li></ul>
<p>Порожній список — <code>[]</code>. Його наповнюють поступово через <code>append</code>, наприклад у циклі.</p>
<p>Програми-«меню» працюють у циклі <code>while True</code>: питають команду, виконують її, а на «кінець» — <code>break</code>.</p>`,
cm:[[`a = []`,`Порожній список.`],[`a.append(x)`,`Додати в кінець.`],[`a.insert(0, x)`,`Вставити на початок.`],[`a.remove(x)`,`Прибрати x.`],[`a.pop()`,`Забрати останній.`],[`a.sort()`,`Впорядкувати.`],[`sorted(a)`,`Впорядкована копія.`],[`", ".join(a)`,`Рядок з елементів через кому.`]],
exs:[{t:`Список справ`,c:`todo = []\ntodo.append("Домашка з алгебри")\ntodo.append("Тренування")\ntodo.insert(0, "Погодувати кота")\nprint(todo)\ndone = todo.pop()\nprint("Зроблено:", done)\nprint("Залишилось:", ", ".join(todo))`},
{t:`Меню-програма`,d:`Цикл питає команди, поки не введуть «кінець».`,c:`numbers = []\nwhile True:\n    cmd = input("Число або «кінець»: ")\n    if cmd == "кінець":\n        break\n    numbers.append(int(cmd))\nnumbers.sort()\nprint("Впорядковано:", numbers)`}],
how:[[`todo.insert(0, …)`,`Нова справа стає першою.`],[`done = todo.pop()`,`pop прибирає останній елемент і повертає його.`],[`", ".join(todo)`,`Список рядків → один рядок через кому.`],[`numbers.sort()`,`Список змінюється на місці.`]],
err:[`<code>a.remove(x)</code>, коли x немає, — ValueError. Спершу <code>if x in a:</code>.`,`<code>a = a.sort()</code> — sort нічого не повертає, у a буде None. Пиши просто <code>a.sort()</code>.`,`<code>join</code> працює лише зі списком рядків.`],
task:`Список речей для походу. Доробити: річ додається, лише якщо її ще немає (not in); команда «прибрати» видаляє річ, якщо вона є, інакше — «Такої речі немає»; «показати» — за абеткою; невідома команда — підказка, які команди є.`,
io:`Команда: додати\nРіч: ліхтарик\nДодано\nКоманда: додати\nРіч: спальник\nДодано\nКоманда: прибрати\nРіч: казанок\nТакої речі немає\nКоманда: показати\nРечей: 2 — ліхтарик, спальник\nКоманда: кінець`,
ok:[`Цикл <code>while</code> з командами і виходом через <code>break</code>.`,`Додавання через <code>append</code>, без повторів (<code>not in</code>).`,`Прибирання через <code>remove</code> лише тоді, коли річ є.`,`Показ — впорядкований (<code>sorted</code> або <code>sort</code>) з кількістю (<code>len</code>).`,`Невідома команда — підказка, які команди є.`,`Бонус: якщо речей 10 і більше — «Рюкзак повний!» і нові речі не додаються.`],
hints:[`Скелет: <code>while True:</code>, <code>cmd = input("Команда: ")</code>, далі <code>if cmd == "додати": … elif …</code>.`,`Показати: <code>print(f"Речей: {len(things)} — {', '.join(sorted(things))}")</code>.`],
sol:[`things = []\nwhile True:\n    command = input("Команда: ")\n    if command == "кінець":\n        break\n    elif command == "додати":\n        thing = input("Річ: ")\n        if thing not in things:\n            things.append(thing)\n            print("Додано")\n        else:\n            print("Ця річ уже є")\n    elif command == "прибрати":\n        thing = input("Річ: ")\n        if thing in things:\n            things.remove(thing)\n            print("Прибрано")\n        else:\n            print("Такої речі немає")\n    elif command == "показати":\n        print("Речей:", len(things), "—", ", ".join(sorted(things)))\n    else:\n        print("Невідома команда. Є команди: додати, прибрати, показати, кінець")\n`,`things = []\nwhile True:\n    command = input("Команда: ").strip().lower()\n    if command == "кінець":\n        break\n    if command in ("додати", "прибрати"):\n        thing = input("Річ: ").strip().lower()\n    if command == "додати":\n        if len(things) >= 10:\n            print("Рюкзак повний!")\n        elif thing not in things:\n            things.append(thing)\n            print("Додано")\n        else:\n            print("Ця річ уже є")\n    elif command == "прибрати":\n        if thing in things:\n            things.remove(thing)\n            print("Прибрано")\n        else:\n            print("Такої речі немає")\n    elif command == "показати":\n        print(f"Речей: {len(things)} — {', '.join(sorted(things))}")\n    else:\n        print("Невідома команда. Є команди: додати, прибрати, показати, кінець")\n`],
fix:{e:[{"l": 8, "w": "        things.append[thing]", "r": "        things.append(thing)", "y": "append — метод, його викликають круглими дужками: things.append(thing). Квадратні дужки — для індексів."}, {"l": 11, "w": "        print(\"Речей:\", len(things), \"—\", things.join(\", \"))", "r": "        print(\"Речей:\", len(things), \"—\", \", \".join(things))", "y": "join викликають у рядка-роздільника, а список передають у дужках: \", \".join(things)."}],t:`Програма вже вміє додавати речі й показувати список. Але обидві команди закінчуються помилкою.`,n:2,l:[8,11],io:`Команда: додати\nРіч: ліхтарик\nДодано\nКоманда: показати\nРечей: 1 — ліхтарик\nКоманда: кінець`,i:[`додати`,`ліхтарик`,`показати`,`кінець`],o:[`Додано`,`Речей: 1 — ліхтарик`]},
c:`things = []\nwhile True:\n    command = input("Команда: ")\n    if command == "кінець":\n        break\n    elif command == "додати":\n        thing = input("Річ: ")\n        things.append[thing]\n        print("Додано")\n    elif command == "показати":\n        print("Речей:", len(things), "—", things.join(", "))\n`},
/* ===== 6 ===== */
{t:`Опрацювання списків: сума, середнє, мінімум, максимум`,s:`Обробка списків`,
sit:`На даху школи стоїть метеостанція — її змонтували минулого року. Дані за тиждень записують у список, але ніхто їх не аналізує. Учителька географії просить звіт: середня температура, найтепліший і найхолодніший день, скільки днів був мороз.`,
th:`<p>Типові задачі обробки списку чисел розв'язують одним проходом циклу:</p>
<ul><li><b>Сума</b>: <code>total = 0</code>, у циклі <code>total += x</code>. Середнє — <code>total / len(a)</code>.</li>
<li><b>Максимум</b>: вважаємо найбільшим перший елемент, а в циклі порівнюємо з кожним: <code>if x &gt; best: best = x</code>.</li>
<li><b>Позиція максимуму</b>: запам'ятовуємо індекс, а не значення — тоді знаємо, <i>який</i> день найтепліший.</li>
<li><b>Підрахунок</b> за умовою: <code>if x &lt; 0: count += 1</code>.</li></ul>
<p>Для перевірки в Python є вбудовані функції: <code>sum(a)</code>, <code>min(a)</code>, <code>max(a)</code>. Але розуміти, як вони працюють усередині, — важлива навичка: так розв'язують задачі, де готової функції немає.</p>
<p>Список чисел можна ввести одним рядком: <code>a = [int(x) for x in input().split()]</code> — розбиваємо рядок за пробілами й перетворюємо кожну частину на число.</p>`,
cm:[[`sum(a), min(a), max(a)`,`Сума, мінімум, максимум.`],[`round(x, 1)`,`Округлення до десятих.`],[`a.index(max(a))`,`Індекс найбільшого.`],[`input().split()`,`Рядок → список слів.`],[`[int(x) for x in …]`,`Кожен елемент → число.`]],
exs:[{t:`Середній бал`,c:`marks = [9, 11, 7, 12, 10]\ntotal = 0\nfor m in marks:\n    total += m\nprint("Середній бал:", round(total / len(marks), 1))`},
{t:`Рекорд і його номер`,d:`Шукаємо не тільки значення, а й позицію.`,c:`jumps = [3.4, 3.9, 3.7, 4.1, 3.8]\nbest_i = 0\nfor i in range(1, len(jumps)):\n    if jumps[i] > jumps[best_i]:\n        best_i = i\nprint(f"Найкращий стрибок: {jumps[best_i]} м (спроба {best_i + 1})")`}],
how:[[`total += m`,`Накопичення суми.`],[`best_i = 0`,`Спершу найкращий — перший елемент.`],[`range(1, len(jumps))`,`Порівнюємо решту з поточним рекордом.`]],
err:[`Початкове значення максимуму 0 — для від'ємних температур відповідь буде хибною. Починай з першого елемента.`,`Ділення на <code>len(a)</code> порожнього списку — ZeroDivisionError.`,`Порівнюють індекси замість значень.`],
task:`Звіт метеостанції. Доробити: циклом за індексами знайди найтепліший і найхолодніший день (виведи назву дня й температуру) і порахуй дні з морозом (нижче 0 °C). Без max, min і sum.`,
io:`Середня температура: 1.3 °C\nНайтепліше: Сб (6 °C)\nНайхолодніше: Вт (-4 °C)\nДнів з морозом: 3`,
ok:[`Два списки однакової довжини: дні й температури.`,`Середнє обчислено циклом (сума через <code>+=</code>).`,`Найтепліший і найхолодніший день знайдено циклом за індексом.`,`Дні з морозом підраховано з умовою.`,`Виведено назви днів, а не лише числа.`,`Бонус: перевірка результатів вбудованими <code>sum</code>, <code>min</code>, <code>max</code>.`],
hints:[`Дані: <code>days = ["Пн", "Вт", …]</code>, <code>temps = [2, -4, -1, 3, -2, 6, 5]</code>.`,`Індекси рекордів: <code>hot = 0</code>, <code>cold = 0</code>, далі один цикл <code>for i in range(1, len(temps)):</code>.`],
sol:[`days = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"]\ntemps = [2, -4, -1, 3, 4, 6, -1]\ntotal = 0\nfor t in temps:\n    total += t\nprint("Середня температура:", round(total / len(temps), 1), "°C")\nwarm = 0\ncold = 0\nfrost = 0\nfor i in range(len(temps)):\n    if temps[i] > temps[warm]:\n        warm = i\n    if temps[i] < temps[cold]:\n        cold = i\n    if temps[i] < 0:\n        frost += 1\nprint(f"Найтепліше: {days[warm]} ({temps[warm]} °C)")\nprint(f"Найхолодніше: {days[cold]} ({temps[cold]} °C)")\nprint("Днів з морозом:", frost)\n`,`days = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"]\ntemps = [2, -4, -1, 3, 4, 6, -1]\ntotal = 0\nfrost = 0\nwarm = cold = 0\nfor i, t in enumerate(temps):\n    total += t\n    if t > temps[warm]:\n        warm = i\n    if t < temps[cold]:\n        cold = i\n    if t < 0:\n        frost += 1\naverage = total / len(temps)\nprint(f"Середня температура: {average:.1f} °C")\nprint(f"Найтепліше: {days[warm]} ({temps[warm]} °C)")\nprint(f"Найхолодніше: {days[cold]} ({temps[cold]} °C)")\nprint(f"Днів з морозом: {frost}")\nprint("Перевірка вбудованими функціями:", sum(temps) == total, max(temps) == temps[warm], min(temps) == temps[cold])\n`],
fix:{e:[{"l": 5, "w": "    total = t", "r": "    total += t", "y": "total = t щоразу замінює суму останнім числом. Щоб додавати, потрібно total += t."}, {"l": 6, "w": "print(\"Середня температура:\", round(total / len(temps), 1) \"°C\")", "r": "print(\"Середня температура:\", round(total / len(temps), 1), \"°C\")", "y": "Між значенням round(...) і текстом \"°C\" потрібна кома."}],t:`Програма вже рахує середню температуру за тиждень. Але вона не запускається, а потім рахує неправильно.`,n:2,l:[5,6],io:`Середня температура: 1.3 °C`,o:[`Середня температура: 1.3 °C`]},
c:`days = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"]\ntemps = [2, -4, -1, 3, 4, 6, -1]\ntotal = 0\nfor t in temps:\n    total = t\nprint("Середня температура:", round(total / len(temps), 1) "°C")\n`},
/* ===== 7 ===== */
{t:`Практична робота: журнал оцінок`,s:`Практична: журнал оцінок`,
sit:`Класна керівниця перед батьківськими зборами рахує для кожного учня середній бал, найвищу й найнижчу оцінку і скільки було високих. Рахувати вручну довго. Студія робить «Журнал оцінок»: вставив оцінки рядком — отримав готовий звіт.`,
th:`<p>Практична робота поєднує все про списки: введення рядком, перетворення на числа, опрацювання й виведення.</p>
<p>План програми:</p>
<ol><li><b>Введення:</b> <code>split()</code> і цикл з <code>int()</code> та <code>append</code> — список чисел.</li>
<li><b>Готові функції:</b> <code>len</code>, <code>sum</code>, <code>max</code>, <code>min</code>; середнє — <code>sum(marks) / len(marks)</code>, округлення — <code>round(x, 1)</code>.</li>
<li><b>Лічильник за умовою:</b> <code>count = 0</code>, у циклі <code>if m &gt;= 10: count += 1</code>.</li>
<li><b>Новий список за умовою:</b> <code>best = []</code>, у циклі <code>if m &gt; average: best.append(m)</code>. Так з одного списку «відбирають» елементи.</li></ol>
<p>Порядок важливий: середнє треба обчислити <b>до</b> циклу, у якому з ним порівнюють.</p>`,
cm:[[`sum(a) / len(a)`,`Середнє значення.`],[`max(a), min(a)`,`Найбільший і найменший елемент.`],[`round(x, 1)`,`Округлення до десятих.`],[`if m >= 10: count += 1`,`Порахувати елементи за умовою.`],[`if m > avg: best.append(m)`,`Відібрати елементи в новий список.`]],
exs:[{t:`Кроки за тиждень`,d:`Той самий план на іншій темі: список чисел → звіт.`,c:`steps = [6200, 11500, 8300, 12100, 4900, 15000, 9800]
avg = sum(steps) / len(steps)
active = 0
big_days = []
for s in steps:
    if s >= 10000:
        active += 1
    if s > avg:
        big_days.append(s)
print("Середнє:", round(avg))
print("Рекорд:", max(steps), "мінімум:", min(steps))
print("Днів від 10 000:", active)
print("Більше за середнє:", big_days)`}],
how:[[`avg = sum(steps) / len(steps)`,`Середнє рахуємо один раз, до циклу.`],[`active += 1`,`Лічильник збільшується, лише коли умова істинна.`],[`big_days.append(s)`,`У новий список потрапляють тільки потрібні значення.`]],
err:[`Елементи після <code>split()</code> не перетворено на числа — <code>sum</code> дасть TypeError.`,`Забута дужка в кінці рядка з <code>print</code> — SyntaxError.`,`Середнє рахують усередині циклу — воно щоразу змінюється.`,`<code>count = 0</code> всередині циклу — лічильник щоразу обнуляється.`],
task:`Журнал оцінок. Доробити: виведи найвищу й найнижчу оцінку, скільки оцінок високого рівня (10–12) — підрахунком у циклі, і новий список оцінок, вищих за середній бал.`,
io:`Оцінки через пробіл: 10 7 12 9 4\nОцінок: 5\nСередній бал: 8.4\nНайвища: 12, найнижча: 4\nВисоких (10–12): 2\nВище середнього: [10, 12, 9]`,
ok:[`Оцінки введено одним рядком і перетворено на числа (<code>split</code>, <code>int</code>, <code>append</code>).`,`Середній бал: <code>sum</code> / <code>len</code>.`,`Найвища й найнижча оцінка (<code>max</code>, <code>min</code>).`,`Кількість високих оцінок порахована в циклі (<code>&gt;= 10</code> і <code>+= 1</code>).`,`Новий список оцінок вище середнього (<code>append</code> в умові).`,`Бонус: оцінки поза межами 1–12 не потрапляють у журнал, а програма про це пише.`],
hints:[`Найвища й найнижча: <code>print(f"Найвища: {max(marks)}, найнижча: {min(marks)}")</code>.`,`Перед циклом: <code>high = 0</code> і <code>best = []</code>.`,`У циклі <code>for m in marks:</code> — дві окремі перевірки: <code>if m &gt;= 10</code> і <code>if m &gt; average</code>.`],
sol:[`text = input("Оцінки через пробіл: ")
marks = []
for m in text.split():
    marks.append(int(m))
average = sum(marks) / len(marks)
print("Оцінок:", len(marks))
print("Середній бал:", round(average, 1))
print(f"Найвища: {max(marks)}, найнижча: {min(marks)}")
high = 0
best = []
for m in marks:
    if m >= 10:
        high += 1
    if m > average:
        best.append(m)
print("Високих (10–12):", high)
print("Вище середнього:", best)
`,`text = input("Оцінки через пробіл: ")
marks = []
for m in text.split():
    mark = int(m)
    if 1 <= mark <= 12:
        marks.append(mark)
    else:
        print("Оцінку", mark, "пропущено: має бути від 1 до 12")
average = sum(marks) / len(marks)
print("Оцінок:", len(marks))
print("Середній бал:", round(average, 1))
print(f"Найвища: {max(marks)}, найнижча: {min(marks)}")
high = 0
best = []
for m in marks:
    if m >= 10:
        high += 1
    if m > average:
        best.append(m)
print("Високих (10–12):", high)
print("Вище середнього:", best)
`],
fix:{e:[{"l":4,"w":"    marks.append(m)","r":"    marks.append(int(m))","y":"Після split() кожна оцінка — рядок. sum не вміє додавати рядки. Перетвори: int(m)."},{"l":7,"w":"print(\"Середній бал:\", round(average, 1)","r":"print(\"Середній бал:\", round(average, 1))","y":"У рядку дві відкриті дужки (print і round), а закрито лише одну."}],t:`Журнал уже має рахувати кількість оцінок і середній бал. Але програма не запускається, а після першого виправлення падає на sum.`,n:2,l:[4,7],io:`Оцінки через пробіл: 10 7 12 9 4\nОцінок: 5\nСередній бал: 8.4`,i:[`10 7 12 9 4`],o:[`Оцінок: 5`,`Середній бал: 8.4`]},
c:`text = input("Оцінки через пробіл: ")
marks = []
for m in text.split():
    marks.append(m)
average = sum(marks) / len(marks)
print("Оцінок:", len(marks))
print("Середній бал:", round(average, 1)
`},
/* ===== 8 ===== */
{t:`Сортування даних у списках`,s:`Сортування`,
sit:`Після шкільних змагань з бігу на 60 м результати записали в порядку старту. Щоб нагородити переможців, потрібен рейтинг від найшвидшого. Студія пише програму сортування — і порівнює свою з вбудованою в Python.`,
th:`<p><b>Сортування</b> — впорядкування елементів за зростанням або спаданням. Python уміє сортувати сам (<code>a.sort()</code>, <code>sorted(a)</code>), але програмісти мають розуміти, як це працює.</p>
<p><b>Сортування бульбашкою</b>: проходимо список і порівнюємо сусідів. Якщо лівий більший за правого — міняємо їх місцями. Після першого проходу найбільший елемент «спливає» в кінець, як бульбашка. Повторюємо прохід, щоразу на один елемент коротший.</p>
<p>Обмін двох елементів у Python — одним рядком: <code>a[j], a[j + 1] = a[j + 1], a[j]</code>.</p>
<p>Якщо є <b>паралельні списки</b> (імена й час), то міняти місцями треба в обох — інакше імена «відклеяться» від результатів.</p>
<p>Порядок за спаданням: <code>sorted(a, reverse=True)</code> або в бульбашці порівнювати навпаки (<code>&lt;</code>).</p>`,
cm:[[`a.sort()`,`Впорядкувати на місці.`],[`sorted(a, reverse=True)`,`Копія за спаданням.`],[`a[j], a[j+1] = a[j+1], a[j]`,`Обмін сусідів.`],[`for i in range(n - 1):`,`Кількість проходів.`],[`for j in range(n - 1 - i):`,`Порівняння в межах проходу.`]],
exs:[{t:`Вбудоване сортування`,c:`heights = [158, 171, 149, 163, 166]\nprint(sorted(heights))\nprint(sorted(heights, reverse=True))\nprint(heights)`},
{t:`Бульбашка`,d:`Програма показує список після кожного проходу.`,c:`a = [5, 2, 9, 1, 7]\nn = len(a)\nfor i in range(n - 1):\n    for j in range(n - 1 - i):\n        if a[j] > a[j + 1]:\n            a[j], a[j + 1] = a[j + 1], a[j]\n    print(f"Прохід {i + 1}: {a}")`}],
how:[[`sorted(heights)`,`Оригінальний список не змінюється — видно в третьому print.`],[`range(n - 1 - i)`,`Після кожного проходу кінець списку вже впорядкований.`],[`a[j], a[j + 1] = …`,`Обмін без додаткової змінної.`]],
err:[`<code>range(n)</code> у внутрішньому циклі — <code>a[j + 1]</code> виходить за межі списку.`,`Обмін лише в одному з паралельних списків.`,`Порівняння <code>&lt;</code> замість <code>&gt;</code> — порядок виходить навпаки.`],
task:`Рейтинг забігу. Доробити: під час обміну міняй місцями і результати, і імена, щоб кожне ім'я залишилося зі своїм часом. Виведи рейтинг з іменами, окремо трійку призерів і кількість обмінів.`,
io:`1. Соня — 8.4 с\n2. Марко — 8.7 с\n3. Оля — 9.1 с\n4. Петро — 9.5 с\n5. Даня — 10.2 с\nПризери: Соня, Марко, Оля\nОбмінів: 5`,
ok:[`Паралельні списки імен і результатів.`,`Сортування бульбашкою — два вкладені цикли й обмін сусідів.`,`Міняються місцями обидва списки.`,`Рейтинг виведено з номерами місць.`,`Кількість обмінів підраховано.`,`Бонус: перевірка — результат збігається з <code>sorted()</code>.`],
hints:[`Обмін у двох списках: <code>times[j], times[j + 1] = times[j + 1], times[j]</code> і так само для <code>names</code>.`,`Призери — перші три: <code>names[0]</code>, <code>names[1]</code>, <code>names[2]</code>.`],
sol:[`names = ["Оля", "Петро", "Соня", "Даня", "Марко"]\ntimes = [9.1, 9.5, 8.4, 10.2, 8.7]\nswaps = 0\nfor i in range(len(times) - 1):\n    for j in range(len(times) - 1 - i):\n        if times[j] > times[j + 1]:\n            times[j], times[j + 1] = times[j + 1], times[j]\n            names[j], names[j + 1] = names[j + 1], names[j]\n            swaps += 1\nfor i in range(len(times)):\n    print(f"{i + 1}. {names[i]} — {times[i]} с")\nprint("Призери:", names[0] + ",", names[1] + ",", names[2])\nprint("Обмінів:", swaps)\n`,`names = ["Оля", "Петро", "Соня", "Даня", "Марко"]\ntimes = [9.1, 9.5, 8.4, 10.2, 8.7]\ncheck = sorted(times)\nswaps = 0\nn = len(times)\nfor i in range(n - 1):\n    changed = False\n    for j in range(n - 1 - i):\n        if times[j] > times[j + 1]:\n            times[j], times[j + 1] = times[j + 1], times[j]\n            names[j], names[j + 1] = names[j + 1], names[j]\n            swaps += 1\n            changed = True\n    if not changed:\n        break\nfor place in range(n):\n    print(f"{place + 1}. {names[place]} — {times[place]} с")\nprint("Призери:", ", ".join(names[:3]))\nprint("Обмінів:", swaps)\nprint("Збігається з sorted():", times == check)\n`],
fix:{e:[{"l": 6, "w": "            times[j], times[j + 1] = times[j], times[j + 1]", "r": "            times[j], times[j + 1] = times[j + 1], times[j]", "y": "Щоб поміняти два числа місцями, праворуч їх пишуть у зворотному порядку: times[j + 1], times[j]."}, {"l": 8, "w": "    print(f\"{i}. {times[i]} с\")", "r": "    print(f\"{i + 1}. {times[i]} с\")", "y": "Індекси починаються з 0, а місця — з 1. Виводь i + 1."}],t:`Програма вже сортує результати бульбашкою й виводить їх із місцями. Помилок у записі немає, але результати не сортуються, а місця починаються з нуля.`,n:2,l:[6,8],io:`1. 8.4 с\n2. 8.7 с\n3. 9.1 с\n4. 9.5 с\n5. 10.2 с`,o:[`1. 8.4 с`,`5. 10.2 с`]},
c:`names = ["Оля", "Петро", "Соня", "Даня", "Марко"]\ntimes = [9.1, 9.5, 8.4, 10.2, 8.7]\nfor i in range(len(times) - 1):\n    for j in range(len(times) - 1 - i):\n        if times[j] > times[j + 1]:\n            times[j], times[j + 1] = times[j], times[j + 1]\nfor i in range(len(times)):\n    print(f"{i}. {times[i]} с")\n`},
/* ===== 9 ===== */
{t:`Пошук у списках за умовою`,s:`Пошук у списках`,
sit:`Шкільне бюро знахідок завалене речами: шапки, пляшки, навушники. Учні щодня питають «а моєї чорної кофти немає?». Студія робить програму пошуку за словом в описі.`,
th:`<p><b>Лінійний пошук</b> — перебираємо елементи по черзі й перевіряємо кожен. Так шукають, коли список не впорядкований.</p>
<p>Варіанти задачі:</p>
<ul><li>знайти <b>перший</b> елемент, що підходить, і зупинитися (<code>break</code>);</li>
<li>знайти <b>всі</b> такі елементи — збираємо їх у новий список через <code>append</code>;</li>
<li>з'ясувати, що <b>нічого немає</b>, — прапорець або порожній список результатів.</li></ul>
<p>Для рядків зручна перевірка входження: <code>"шапка" in "синя шапка"</code> — True. Щоб «Шапка» і «шапка» вважалися однаковими, обидва рядки переводять у нижній регістр <code>lower()</code>.</p>
<p>Умову пошуку можна ускладнювати: кілька слів одночасно (<code>and</code>), будь-яке з кількох (<code>or</code>).</p>`,
cm:[[`x in a`,`Чи є елемент x у списку.`],[`"слово" in text`,`Чи є слово в рядку.`],[`text.lower()`,`Рядок малими літерами.`],[`found = []`,`Список для результатів.`],[`found.append(x)`,`Додати знайдене.`]],
exs:[{t:`Перше входження`,c:`books = ["Тіні забутих предків", "Кайдашева сім'я", "Захар Беркут"]\nword = input("Слово з назви: ").lower()\nfor i in range(len(books)):\n    if word in books[i].lower():\n        print("Знайдено:", books[i], "— полиця", i + 1)\n        break\nelse:\n    print("Не знайдено")`},
{t:`Усі збіги`,d:`Збираємо всі знайдені елементи в окремий список.`,c:`cities = ["Бориспіль", "Бровари", "Біла Церква", "Київ", "Буча"]\nfound = []\nfor c in cities:\n    if c.startswith("Б"):\n        found.append(c)\nprint("На «Б»:", ", ".join(found), f"({len(found)})")`}],
how:[[`word in books[i].lower()`,`Шукаємо слово в назві без урахування регістру.`],[`for … else:`,`Гілка else циклу виконується, якщо не було break — тобто нічого не знайшли.`],[`c.startswith("Б")`,`Рядок починається з «Б».`]],
err:[`Регістр: «Шапка» не знайдеться за словом «шапка» без <code>lower()</code>.`,`«Не знайдено» друкується всередині циклу для кожного елемента.`,`Порівняння <code>==</code> замість <code>in</code> — шукає лише повний збіг опису.`],
task:`Бюро знахідок. Доробити: пошук без урахування регістру (lower()), номер перед кожною знайденою річчю, «Нічого не знайдено», якщо збігів немає, і кількість знайдених наприкінці.`,
io:`Що шукаєш? чорн\n2. Чорна кофта з капюшоном\n5. Навушники чорні бездротові\nЗнайдено: 2`,
ok:[`Список описів речей (щонайменше 6).`,`Пошук циклом по всіх речах.`,`Регістр не враховується (<code>lower()</code>).`,`Знайдені збираються в окремий список (<code>append</code>) або підраховуються.`,`Якщо нічого немає — повідомлення.`,`Бонус: пошук за двома словами одночасно (наприклад, «чорн» і «кофт» через <code>and</code>).`],
hints:[`<code>for i in range(len(items)):</code> — номер речі <code>i + 1</code>.`,`Після циклу: <code>if len(found) == 0:</code> → «Нічого не знайдено».`],
sol:[`items = [\n    "Синя шапка з помпоном",\n    "Чорна кофта з капюшоном",\n    "Пляшка для води зелена",\n    "Підручник з алгебри 9 клас",\n    "Навушники чорні бездротові",\n    "Рукавички сірі",\n]\nword = input("Що шукаєш? ").lower()\nfound = 0\nfor i in range(len(items)):\n    if word in items[i].lower():\n        print(f"{i + 1}. {items[i]}")\n        found += 1\nif found == 0:\n    print("Нічого не знайдено")\nelse:\n    print("Знайдено:", found)\n`,`items = [\n    "Синя шапка з помпоном",\n    "Чорна кофта з капюшоном",\n    "Пляшка для води зелена",\n    "Підручник з алгебри 9 клас",\n    "Навушники чорні бездротові",\n    "Рукавички сірі",\n]\nwords = input("Що шукаєш? (одне або два слова) ").lower().split()\nfound = []\nfor i in range(len(items)):\n    text = items[i].lower()\n    if len(words) == 1 and words[0] in text:\n        found.append(f"{i + 1}. {items[i]}")\n    elif len(words) == 2 and words[0] in text and words[1] in text:\n        found.append(f"{i + 1}. {items[i]}")\nfor line in found:\n    print(line)\nif found:\n    print("Знайдено:", len(found))\nelse:\n    print("Нічого не знайдено")\n`],
fix:{e:[{"l": 10, "w": "for item in item:", "r": "for item in items:", "y": "Список називається items (з s). Змінна циклу item — це одна річ, а перебирати треба весь список."}, {"l": 11, "w": "    if item in word:", "r": "    if word in item:", "y": "Шукаємо слово всередині назви речі: word in item, а не навпаки."}],t:`Програма вже має перебирати список знахідок і виводити ті, де є шукане слово. Але вона падає, а потім нічого не знаходить.`,n:2,l:[10,11],io:`Що шукаєш? чорні\nНавушники чорні бездротові`,i:[`чорні`],o:[`Навушники чорні бездротові`]},
c:`items = [\n    "Синя шапка з помпоном",\n    "Чорна кофта з капюшоном",\n    "Пляшка для води зелена",\n    "Підручник з алгебри 9 клас",\n    "Навушники чорні бездротові",\n    "Рукавички сірі",\n]\nword = input("Що шукаєш? ")\nfor item in item:\n    if item in word:\n        print(item)\n`},
/* ===== 10 ===== */
{t:`Власні функції та бібліотека turtle`,s:`Функції та turtle`,
sit:`У школі оновлюють плани евакуації: на кожному поверсі — схема кабінетів і стрілки до виходів. Креслити вручну довго. Студія пише програму: кабінет і стрілка — функції, а план складається з їх викликів.`,
th:`<p><b>Функція</b> — іменований блок коду, який можна викликати багато разів. Оголошення: <code>def room(x, y, w, h, name):</code> — у дужках <b>параметри</b>. Під час виклику передають <b>аргументи</b>: <code>room(-200, 0, 120, 80, "21")</code>.</p>
<p>Функції роблять код коротшим і зрозумілішим: замість 15 однакових рядків для кожного кабінету — один рядок виклику.</p>
<p>Функція може <b>повертати</b> результат командою <code>return</code>: <code>def area(w, h): return w * h</code>. Значення можна зберегти в змінну або використати у виразі: <code>total += area(6, 8)</code>. Функція без <code>return</code> повертає <code>None</code>.</p>
<p>Параметри можуть мати <b>значення за замовчуванням</b>: <code>def arrow(x, y, angle=0):</code> — тоді кут можна не передавати.</p>
<p>Нагадування turtle: <code>t.penup()</code>, <code>t.goto(x, y)</code>, <code>t.pendown()</code>, <code>t.setheading(90)</code> — повернути черепашку «вгору» (0 — праворуч), <code>t.write("текст")</code>.</p>`,
cm:[[`def f(a, b):`,`Функція з параметрами.`],[`return x`,`Повернути результат.`],[`def f(x, angle=0):`,`Параметр зі значенням за замовчуванням.`],[`t.setheading(90)`,`Напрямок: 0 — праворуч, 90 — вгору.`],[`t.write("21", align="center")`,`Підпис.`]],
exs:[{t:`Функція з return`,c:`def area(w, h):\n    return w * h\n\nkitchen = area(4, 3)\nhall = area(6, 5)\nprint("Разом:", kitchen + hall, "м²")`},
{t:`Функція малює`,d:`Один виклик — одна ялинка.`,c:`import turtle\nt = turtle.Turtle()\nt.speed(0)\n\ndef tree(x, y, size):\n    t.penup()\n    t.goto(x, y)\n    t.pendown()\n    t.fillcolor("green")\n    t.begin_fill()\n    for i in range(3):\n        t.forward(size)\n        t.left(120)\n    t.end_fill()\n\ntree(-150, 0, 80)\ntree(-40, 0, 120)\ntree(100, 0, 60)`}],
how:[[`return w * h`,`Результат «повертається» туди, звідки функцію викликали.`],[`tree(-150, 0, 80)`,`Аргументи потрапляють у параметри x, y, size по черзі.`],[`def tree(x, y, size):`,`Одна функція — скільки завгодно ялинок різного розміру.`]],
err:[`Функцію викликано до оголошення — NameError.`,`Кількість аргументів не збігається з параметрами — TypeError.`,`<code>print</code> замість <code>return</code>: значення виводиться, але його не можна використати.`,`Змінна, створена всередині функції, не видна поза нею.`],
task:`План евакуації поверху. Доробити: функцію arrow(x, y, angle) — зелену стрілку виходу; ще кабінети (разом щонайменше 4) і 2 стрілки; функцію area(w, h) з return — виведи загальну площу кабінетів.`,
io:`→ 4 кабінети з номерами, коридор, 2 зелені стрілки до виходу\nЗагальна площа кабінетів: 38400 кв. пікселів`,
ok:[`Функція <code>room</code> з п'ятьма параметрами малює кабінет із підписом.`,`Функція <code>arrow</code> малює стрілку в заданому напрямку.`,`План складається з викликів: щонайменше 4 кабінети й 2 стрілки.`,`Функція <code>area</code> повертає площу через <code>return</code>.`,`Загальну площу обчислено з викликів <code>area</code> і виведено.`,`Бонус: параметр за замовчуванням (наприклад, <code>color="lightgray"</code>).`],
hints:[`Стрілка: <code>setheading(angle)</code>, лінія <code>forward(40)</code>, потім два короткі відрізки під кутом ±150° — «вістря».`,`Площу рахуй у тих самих викликах: <code>total += area(120, 80)</code>.`],
sol:[`import turtle\nt = turtle.Turtle()\nt.speed(0)\n\ndef room(x, y, w, h, name):\n    t.penup()\n    t.goto(x, y)\n    t.pendown()\n    for i in range(2):\n        t.forward(w)\n        t.left(90)\n        t.forward(h)\n        t.left(90)\n    t.penup()\n    t.goto(x + 10, y + h / 2)\n    t.write(name)\n\ndef arrow(x, y, angle):\n    t.penup()\n    t.goto(x, y)\n    t.setheading(angle)\n    t.pendown()\n    t.color("green")\n    t.pensize(4)\n    t.forward(40)\n    t.left(150)\n    t.forward(15)\n    t.backward(15)\n    t.right(300)\n    t.forward(15)\n    t.color("black")\n    t.pensize(1)\n\ndef area(w, h):\n    return w * h\n\nroom(-200, 0, 120, 80, "Каб. 11")\nroom(-60, 0, 120, 80, "Каб. 12")\nroom(-200, -160, 120, 80, "Каб. 13")\nroom(-60, -160, 120, 80, "Каб. 14")\narrow(80, -40, 0)\narrow(-220, -40, 180)\ntotal = 0\ntotal += area(120, 80)\ntotal += area(120, 80)\ntotal += area(120, 80)\ntotal += area(120, 80)\nprint("Загальна площа кабінетів:", total, "кв. пікселів")\n`,`import turtle\nt = turtle.Turtle()\nt.speed(0)\nt.hideturtle()\n\ndef move(x, y, angle=0):\n    t.penup()\n    t.goto(x, y)\n    t.setheading(angle)\n    t.pendown()\n\ndef room(x, y, w, h, name, color="lightgray"):\n    move(x, y)\n    t.fillcolor(color)\n    t.begin_fill()\n    for i in range(2):\n        t.forward(w)\n        t.left(90)\n        t.forward(h)\n        t.left(90)\n    t.end_fill()\n    move(x + w / 2, y + h / 2 - 6)\n    t.write(name, align="center", font=("Arial", 11, "bold"))\n\ndef arrow(x, y, angle, size=40):\n    move(x, y, angle)\n    t.color("green")\n    t.pensize(4)\n    t.forward(size)\n    t.left(150)\n    t.forward(size / 3)\n    t.backward(size / 3)\n    t.right(300)\n    t.forward(size / 3)\n    t.color("black")\n    t.pensize(1)\n\ndef area(w, h):\n    return w * h\n\nroom(-200, 0, 120, 80, "Каб. 11")\nroom(-60, 0, 120, 80, "Каб. 12", "lightblue")\nroom(-200, -160, 120, 80, "Каб. 13")\nroom(-60, -160, 160, 80, "Каб. 14", "lightyellow")\narrow(110, -40, 0)\narrow(-220, -40, 180)\ntotal = area(120, 80) * 3 + area(160, 80)\nprint("Загальна площа кабінетів:", total, "кв. пікселів")\n`],
fix:{e:[{"l": 12, "w": "        t.forward(h)", "r": "        t.forward(h)\n        t.left(90)", "y": "Після кожної сторони черепашка має повернути на 90°. Після t.forward(h) поворот пропущено."}, {"l": 18, "w": "room(-60, 0, 120, 80)", "r": "room(-60, 0, 120, 80, \"Каб. 12\")", "y": "Функція room чекає 5 аргументів, а передано 4 — бракує назви кабінету."}],t:`Функція room уже має малювати прямокутник кабінету з підписом. Але замість прямокутника виходить зигзаг, а другий кабінет спричиняє помилку.`,n:2,l:[12,18],g:1,io:`Два прямокутні кабінети поруч: «Каб. 11» і «Каб. 12»`,x:[/left\(90\)[\s\S]*left\(90\)/,c=>(c.match(/^\s*room\(.*\)\s*$/gm)||[]).every(s=>s.split(',').length>=5)]},
c:`import turtle\nt = turtle.Turtle()\nt.speed(0)\n\ndef room(x, y, w, h, name):\n    t.penup()\n    t.goto(x, y)\n    t.pendown()\n    for i in range(2):\n        t.forward(w)\n        t.left(90)\n        t.forward(h)\n    t.penup()\n    t.goto(x + 10, y + h / 2)\n    t.write(name)\n\nroom(-200, 0, 120, 80, "Каб. 11")\nroom(-60, 0, 120, 80)\n`},
/* ===== 11 ===== */
{t:`Рядкові величини: символи, методи, зрізи`,s:`Рядки`,
sit:`Цього року кожен учень отримує акаунт у шкільній системі. Половина паролів — «12345678» і «qwerty». Адміністратор просить студію зробити перевірку надійності: програма оцінює пароль і пояснює, що покращити.`,
th:`<p>Рядок — це послідовність символів. Його можна перебрати циклом: <code>for ch in password:</code> — змінна <code>ch</code> по черзі набуває значення кожного символу.</p>
<p>Методи перевірки символу чи рядка повертають True/False:</p>
<ul><li><code>ch.isdigit()</code> — цифра; <code>ch.isalpha()</code> — літера;</li>
<li><code>ch.isupper()</code> / <code>ch.islower()</code> — велика / мала літера;</li>
<li><code>ch in "!@#$%"</code> — символ є серед заданих.</li></ul>
<p>Інші корисні методи: <code>s.count("a")</code> — скільки разів трапляється, <code>s.replace("a", "b")</code> — заміна, <code>s.find("ab")</code> — позиція підрядка (або -1).</p>
<p><b>Зріз</b> — частина рядка: <code>s[1:4]</code> — символи з індексами 1, 2, 3; <code>s[:3]</code> — перші три; <code>s[-2:]</code> — останні два; <code>s[::-1]</code> — рядок задом наперед.</p>
<p>Рядки <b>незмінні</b>: методи не змінюють рядок, а повертають новий. Результат треба зберегти: <code>s = s.replace(…)</code>.</p>`,
cm:[[`for ch in s:`,`Перебрати символи.`],[`ch.isdigit(), ch.isalpha()`,`Цифра / літера.`],[`ch.isupper(), ch.islower()`,`Велика / мала літера.`],[`s.count(x), s.find(x)`,`Скільки разів / де трапляється.`],[`s.replace(a, b)`,`Замінити.`],[`s[1:4], s[::-1]`,`Зріз, рядок навпаки.`]],
exs:[{t:`Аналіз номера телефону`,c:`phone = input("Номер: ")\ndigits = 0\nfor ch in phone:\n    if ch.isdigit():\n        digits += 1\nprint("Цифр:", digits)\nprint("Код оператора:", phone.replace(" ", "")[:3])`},
{t:`Зрізи`,c:`word = "інформатика"\nprint(word[:4])\nprint(word[-4:])\nprint(word[::-1])\nprint(word.count("а"), word.find("мат"))`}],
how:[[`for ch in phone:`,`Перевіряємо кожен символ.`],[`.replace(" ", "")[:3]`,`Прибираємо пробіли, беремо перші три символи.`],[`word[::-1]`,`Крок -1 — рядок задом наперед.`]],
err:[`<code>s.upper</code> без дужок — це сам метод, а не результат.`,`Спроба змінити символ: <code>s[0] = "A"</code> — помилка, рядки незмінні.`,`Зріз <code>s[1:4]</code> не включає символ з індексом 4.`],
task:`Перевірка надійності пароля. Доробити: бали за велику й малу літеру (isupper, islower) і за спецсимвол (in "!@#$%&*"). Якщо пароль містить логін (без урахування регістру) — мінус бал. Виведи оцінку (слабкий / середній / надійний) і поради, що покращити.`,
io:`Логін: olena\nПароль: olena2026\nБалів: 2 з 5\nОцінка: слабкий\nДодай велику літеру\nДодай спецсимвол (!@#$%&*)\nНе використовуй логін у паролі`,
ok:[`Перевірка довжини через <code>len()</code>.`,`Символи пароля перебрано циклом <code>for ch in …</code>.`,`Перевірено цифри, великі й малі літери методами <code>isdigit</code>, <code>isupper</code>, <code>islower</code>.`,`Перевірено спецсимволи (<code>in "!@#$%&*"</code>).`,`Логін у паролі шукається без урахування регістру — це мінус бал.`,`Оцінка й поради залежать від результатів перевірок.`,`Бонус: пароль показано прихованим зрізами — перша й остання літери, решта зірочки.`],
hints:[`Прапорці: <code>has_digit = False</code> … у циклі <code>if ch.isdigit(): has_digit = True</code>.`,`Логін у паролі: <code>if login.lower() in password.lower():</code>.`,`Приховати: <code>p[0] + "*" * (len(p) - 2) + p[-1]</code>.`],
sol:[`login = input("Логін: ")\npassword = input("Пароль: ")\nscore = 0\nhas_digit = False\nhas_upper = False\nhas_lower = False\nhas_special = False\nfor ch in password:\n    if ch.isdigit():\n        has_digit = True\n    if ch.isupper():\n        has_upper = True\n    if ch.islower():\n        has_lower = True\n    if ch in "!@#$%&*":\n        has_special = True\nif len(password) >= 8:\n    score += 1\nif has_digit:\n    score += 1\nif has_upper:\n    score += 1\nif has_lower:\n    score += 1\nif has_special:\n    score += 1\nif login.lower() in password.lower():\n    score -= 1\nprint("Балів:", score, "з 5")\nif score <= 2:\n    print("Оцінка: слабкий")\nelif score <= 3:\n    print("Оцінка: середній")\nelse:\n    print("Оцінка: надійний")\nif len(password) < 8:\n    print("Зроби пароль довшим — від 8 символів")\nif not has_digit:\n    print("Додай цифру")\nif not has_upper:\n    print("Додай велику літеру")\nif not has_lower:\n    print("Додай малу літеру")\nif not has_special:\n    print("Додай спецсимвол (!@#$%&*)")\nif login.lower() in password.lower():\n    print("Не використовуй логін у паролі")\n`,`login = input("Логін: ").strip()\npassword = input("Пароль: ")\ndigits = upper = lower = special = 0\nfor ch in password:\n    if ch.isdigit():\n        digits += 1\n    elif ch.isupper():\n        upper += 1\n    elif ch.islower():\n        lower += 1\n    elif ch in "!@#$%&*":\n        special += 1\nchecks = {\n    "Зроби пароль довшим — від 8 символів": len(password) >= 8,\n    "Додай цифру": digits > 0,\n    "Додай велику літеру": upper > 0,\n    "Додай малу літеру": lower > 0,\n    "Додай спецсимвол (!@#$%&*)": special > 0,\n}\nscore = list(checks.values()).count(True)\nuses_login = login.lower() in password.lower()\nif uses_login:\n    score -= 1\nprint("Пароль:", password[0] + "*" * (len(password) - 2) + password[-1])\nprint("Балів:", score, "з 5")\nif score <= 2:\n    print("Оцінка: слабкий")\nelif score <= 3:\n    print("Оцінка: середній")\nelse:\n    print("Оцінка: надійний")\nfor tip in checks:\n    if not checks[tip]:\n        print(tip)\nif uses_login:\n    print("Не використовуй логін у паролі")\n`],
fix:{e:[{"l": 6, "w": "for ch in password:", "r": "has_digit = False\nfor ch in password:", "y": "Якщо цифр немає, змінна has_digit так і не з'являється. Перед циклом задай has_digit = False."}, {"l": 7, "w": "    if ch.isdigit:", "r": "    if ch.isdigit():", "y": "isdigit — метод, його викликають із дужками: ch.isdigit(). Без дужок умова завжди істинна."}],t:`Програма вже нараховує бали за довжину пароля й цифру. Але бал за цифру отримує навіть пароль без цифр, а після виправлення з'являється нова помилка.`,n:2,l:[6,7],io:`Логін: olena\nПароль: olenaolena\nБалів: 1 з 5`,i:[`olena`,`olenaolena`],o:[`Балів: 1 з 5`]},
c:`login = input("Логін: ")\npassword = input("Пароль: ")\nscore = 0\nif len(password) >= 8:\n    score += 1\nfor ch in password:\n    if ch.isdigit:\n        has_digit = True\nif has_digit:\n    score += 1\nprint("Балів:", score, "з 5")\n`},
/* ===== 12 ===== */
{t:`Словники`,s:`Словники`,
sit:`Шкільна бібліотекарка веде облік книжок у зошиті: скільки примірників кожної є на полиці. Видала, повернула — закреслює й переписує. Студія робить програму обліку на словнику.`,
th:`<p><b>Словник</b> (<code>dict</code>) зберігає пари <b>ключ: значення</b>. Значення шукають не за номером, а за ключем — як слово в тлумачному словнику:</p>
<p><code>books = {"Кобзар": 3, "Захар Беркут": 5}</code></p>
<ul><li><code>books["Кобзар"]</code> — значення за ключем (якщо ключа немає — KeyError);</li>
<li><code>books.get("Кобзар", 0)</code> — те саме, але без помилки: поверне 0, якщо ключа немає;</li>
<li><code>books["Енеїда"] = 2</code> — додати пару або змінити значення;</li>
<li><code>books["Кобзар"] -= 1</code> — змінити число;</li>
<li><code>"Кобзар" in books</code> — чи є такий ключ;</li>
<li><code>del books["Кобзар"]</code> — видалити пару.</li></ul>
<p>Перебір: <code>for title in books:</code> — по ключах; <code>for title, n in books.items():</code> — одразу ключ і значення. Ключі за абеткою — <code>sorted(books)</code>.</p>`,
cm:[[`d = {"a": 1}`,`Створити словник.`],[`d["a"]`,`Значення за ключем.`],[`d.get(k, 0)`,`Значення або 0, якщо ключа немає.`],[`d[k] = v`,`Додати або змінити.`],[`k in d`,`Чи є ключ.`],[`for k, v in d.items():`,`Перебір пар.`],[`sorted(d)`,`Ключі за абеткою.`]],
exs:[{t:`Телефонний довідник`,c:`phones = {"директор": "045-111-22", "медпункт": "045-111-33"}\nphones["бібліотека"] = "045-111-44"\nwho = input("Кого набрати? ")\nprint(phones.get(who, "Немає такого номера"))`},
{t:`Підрахунок голосів`,d:`Словник-лічильник: ключ — варіант, значення — кількість.`,c:`votes = ["кіно", "квест", "кіно", "боулінг", "кіно", "квест"]\ncount = {}\nfor v in votes:\n    count[v] = count.get(v, 0) + 1\nfor place, n in count.items():\n    print(place, "—", n)`}],
how:[[`phones.get(who, "Немає…")`,`Якщо ключа немає — повертається другий аргумент.`],[`count.get(v, 0) + 1`,`Перший голос: 0 + 1; далі — збільшуємо.`],[`count.items()`,`Пари (ключ, значення) для циклу.`]],
err:[`<code>d[k]</code> для неіснуючого ключа — KeyError. Перевір <code>in</code> або використай <code>get</code>.`,`Ключ з великої й малої літери — різні ключі.`,`Плутають індекс списку й ключ словника: у словнику немає <code>d[0]</code>, якщо ключ 0 не створено.`],
task:`Облік бібліотеки. Доробити: неіснуюча книжка не має спричиняти помилку («Такої книжки немає»); команди «повернути» (збільшити кількість) і «додати» (нова книжка з кількістю); «список» — за абеткою.`,
io:`Команда: видати\nКнига: Кобзар\nВидано. Залишилось: 2\nКоманда: видати\nКнига: Енеїда\nТакої книжки немає\nКоманда: список\nЗахар Беркут — 5\nКобзар — 2\nКоманда: кінець`,
ok:[`Словник книжок з кількістю (щонайменше 4 пари).`,`Цикл команд з виходом «кінець».`,`«Видати» зменшує кількість лише тоді, коли примірники є.`,`Неіснуюча книжка не спричиняє помилку (<code>in</code> або <code>get</code>).`,`«Додати» створює нову пару ключ: значення.`,`«Список» — за абеткою (<code>sorted</code>).`,`Бонус: окремий словник «хто взяв» — читач для кожної виданої книжки.`],
hints:[`Видати: <code>if title in books and books[title] &gt; 0: books[title] -= 1</code>.`,`Список: <code>for title in sorted(books): print(title, "—", books[title])</code>.`],
sol:[`books = {"Кобзар": 3, "Захар Беркут": 5, "Тигролови": 2, "Intermezzo": 1}\nwhile True:\n    command = input("Команда: ")\n    if command == "кінець":\n        break\n    elif command == "видати":\n        title = input("Книга: ")\n        if title not in books:\n            print("Такої книжки немає")\n        elif books[title] > 0:\n            books[title] -= 1\n            print("Видано. Залишилось:", books[title])\n        else:\n            print("Усі примірники на руках")\n    elif command == "повернути":\n        title = input("Книга: ")\n        if title in books:\n            books[title] += 1\n            print("Повернуто. Тепер:", books[title])\n        else:\n            print("Такої книжки немає")\n    elif command == "додати":\n        title = input("Книга: ")\n        count = int(input("Скільки примірників? "))\n        books[title] = count\n        print("Додано")\n    elif command == "список":\n        for title in sorted(books):\n            print(title, "—", books[title])\n    else:\n        print("Команди: видати, повернути, додати, список, кінець")\n`,`books = {"Кобзар": 3, "Захар Беркут": 5, "Тигролови": 2, "Intermezzo": 1}\nreaders = {}\nwhile True:\n    command = input("Команда: ").strip().lower()\n    if command == "кінець":\n        break\n    if command == "список":\n        for title in sorted(books):\n            who = ", ".join(readers.get(title, []))\n            print(f"{title} — {books[title]}" + (f" (на руках: {who})" if who else ""))\n        continue\n    if command not in ("видати", "повернути", "додати"):\n        print("Команди: видати, повернути, додати, список, кінець")\n        continue\n    title = input("Книга: ").strip()\n    if command == "додати":\n        books[title] = books.get(title, 0) + int(input("Скільки примірників? "))\n        print("Додано")\n    elif books.get(title) is None:\n        print("Такої книжки немає")\n    elif command == "видати":\n        if books[title] == 0:\n            print("Усі примірники на руках")\n        else:\n            books[title] -= 1\n            readers.setdefault(title, []).append(input("Читач: "))\n            print("Видано. Залишилось:", books[title])\n    else:\n        books[title] += 1\n        print("Повернуто. Тепер:", books[title])\n`],
c:`books = {"Кобзар": 3, "Захар Беркут": 5, "Тигролови": 2, "Intermezzo": 1}\nwhile True:\n    command = input("Команда: ")\n    if command == "кінець":\n        break\n    elif command == "видати":\n        title = input("Книга: ")\n        if books[title] > 0:\n            books[title] -= 1\n            print("Видано. Залишилось:", books[title])\n        else:\n            print("Усі примірники на руках")\n    elif command == "список":\n        for title in books:\n            print(title, "—", books[title])\n`},
/* ===== 13 ===== */
{t:`Стандартні модулі: math і datetime`,s:`Модулі math і datetime`,
sit:`Перед канікулами школа фарбує стіни в кабінеті. Завгосп просить помічника: скільки фарби купити, якщо у стіні кругле вікно, і скільки днів лишилося, щоб устигнути до канікул. Студія не писатиме все з нуля — візьме готові модулі Python.`,
th:`<p><b>Модуль</b> — файл із готовими функціями й значеннями. Python має десятки <b>стандартних модулів</b>: їх не треба встановлювати, достатньо підключити. Ти вже знаєш один — <code>random</code>.</p>
<p>Способи підключення:</p>
<ul><li><code>import math</code> — підключити весь модуль; звертаємось через крапку: <code>math.sqrt(16)</code>;</li>
<li><code>from math import ceil, pi</code> — узяти лише потрібне; пишемо без назви модуля: <code>ceil(2.1)</code>;</li>
<li><code>import random as r</code> — дати модулю коротку назву: <code>r.randint(1, 6)</code>.</li></ul>
<p>Модуль <b>math</b>: <code>math.pi</code> — число π, <code>math.sqrt(x)</code> — квадратний корінь, <code>math.ceil(x)</code> — округлення <b>вгору</b> (2.1 → 3), <code>math.floor(x)</code> — вниз (2.9 → 2).</p>
<p>Модуль <b>datetime</b> працює з датами: <code>date.today()</code> — сьогодні, <code>date(2026, 12, 24)</code> — конкретна дата (рік, місяць, день). Різниця двох дат — проміжок часу, кількість днів у ньому — <code>.days</code>.</p>
<p>Модулі роблять проєкт коротшим і надійнішим: функції в них уже перевірені мільйонами програмістів.</p>`,
cm:[[`import math`,`Підключити модуль.`],[`from math import ceil`,`Підключити одну функцію.`],[`import datetime as dt`,`Підключити з короткою назвою.`],[`math.pi`,`Число π ≈ 3.14159.`],[`math.ceil(2.1)`,`Округлення вгору: 3.`],[`math.sqrt(16)`,`Квадратний корінь: 4.0.`],[`date.today()`,`Сьогоднішня дата.`],[`(d2 - d1).days`,`Скільки днів між датами.`]],
exs:[{t:`Піца для класу`,d:`Скільки піц замовити, щоб вистачило всім: округлення лише вгору.`,c:`import math

students = int(input("Скільки учнів? "))
slices = students * 2
pizzas = math.ceil(slices / 8)
print("Шматків:", slices, "— піц:", pizzas)
d = 30
print("Площа однієї піци:", round(math.pi * (d / 2) ** 2), "см²")`},
{t:`Днів до Нового року`,c:`from datetime import date

today = date.today()
new_year = date(today.year + 1, 1, 1)
print("Сьогодні:", today)
print("До Нового року днів:", (new_year - today).days)`}],
how:[[`math.ceil(slices / 8)`,`Навіть 3.1 піци округлиться до 4 — неповну піцу не замовиш.`],[`(d / 2) ** 2`,`Радіус у квадраті: площа кола — π · r².`],[`date(today.year + 1, 1, 1)`,`1 січня наступного року — рік беремо з сьогоднішньої дати.`],[`(new_year - today).days`,`Різниця дат — проміжок; .days — кількість днів у ньому.`]],
err:[`<code>import math</code>, а далі <code>ceil(x)</code> без <code>math.</code> — NameError.`,`<code>from math import ceil</code>, а далі <code>math.ceil(x)</code> — NameError: самої назви math немає.`,`<code>round</code> замість <code>ceil</code>: 2.3 банки округлиться до 2 — фарби не вистачить.`,`Дата з нулями: <code>date(2026, 12, 09)</code> — SyntaxError. Пиши <code>9</code>.`],
task:`Помічник ремонту. Доробити: запитай діаметр круглого вікна й відніми його площу (math.pi), порахуй банки фарби — 1 банка на 10 м², округлення вгору (math.ceil). Виведи, скільки днів лишилося до зимових канікул 24 грудня (модуль datetime).`,
io:`Ширина стіни, м: 6\nВисота стіни, м: 3\nДіаметр вікна, м: 1.2\nПлоща для фарбування: 16.87 м²\nБанок фарби: 2\nДо канікул днів: 13`,
ok:[`Підключено модуль <code>math</code>.`,`Площу вікна обчислено з <code>math.pi</code>.`,`Кількість банок округлено вгору (<code>ceil</code>).`,`Підключено модуль <code>datetime</code> (або <code>from datetime import date</code>).`,`Кількість днів до канікул — різниця дат і <code>.days</code>.`,`Бонус: скільки банок треба фарбувати щодня, щоб устигнути (знову <code>ceil</code>).`],
hints:[`Площа кола: <code>math.pi * (d / 2) ** 2</code>. Відніми її від площі стіни.`,`Банки: <code>math.ceil(paint_area / 10)</code>.`,`Канікули: <code>from datetime import date</code>, <code>holidays = date(date.today().year, 12, 24)</code>, днів — <code>(holidays - date.today()).days</code>.`],
sol:[`import math
from datetime import date

width = float(input("Ширина стіни, м: "))
height = float(input("Висота стіни, м: "))
d = float(input("Діаметр вікна, м: "))
area = width * height - math.pi * (d / 2) ** 2
cans = math.ceil(area / 10)
print("Площа для фарбування:", round(area, 2), "м²")
print("Банок фарби:", cans)
today = date.today()
holidays = date(today.year, 12, 24)
print("До канікул днів:", (holidays - today).days)
`,`import math
from datetime import date

width = float(input("Ширина стіни, м: "))
height = float(input("Висота стіни, м: "))
d = float(input("Діаметр вікна, м: "))
area = width * height - math.pi * (d / 2) ** 2
cans = math.ceil(area / 10)
print("Площа для фарбування:", round(area, 2), "м²")
print("Банок фарби:", cans)
today = date.today()
holidays = date(today.year, 12, 24)
if holidays < today:
    holidays = date(today.year + 1, 12, 24)
days = (holidays - today).days
print("До канікул днів:", days)
if days > 0:
    print("Фарбувати щодня банок:", math.ceil(cans / days))
`],
c:`import math

width = float(input("Ширина стіни, м: "))
height = float(input("Висота стіни, м: "))
area = width * height
print("Площа стіни:", area, "м²")
`},
/* ===== 14 ===== */
{t:`Власні модулі й тестування програм`,s:`Тестування й модулі`,
sit:`Студія отримала від ШІ-асистента модуль для електронного журналу: середній бал і рівень досягнень. Перш ніж віддати його школі, треба перевірити. Ти — тестувальник: напиши тести, знайди помилки, виправ.`,
th:`<p><b>Модуль</b> — окремий файл з функціями. Великі програми ділять на модулі: так код легше читати й перевикористовувати. Підключення: <code>import grades</code> (тоді <code>grades.average(…)</code>) або <code>from grades import average</code>. Модуль — це файл <code>grades.py</code> поруч з головною програмою. У курсі він — друга вкладка над редактором.</p>
<p><b>Тестування</b> — перевірка, що програма працює правильно. <b>Модульний тест</b> перевіряє одну функцію: даємо вхідні дані й порівнюємо результат з очікуваним. В Python для цього є <code>assert</code>:</p>
<p><code>assert average([10, 12]) == 11, "середнє двох оцінок"</code></p>
<p>Якщо умова істинна — нічого не відбувається. Якщо хибна — програма зупиняється з <code>AssertionError</code> і твоїм повідомленням.</p>
<p>Добрі тести перевіряють не лише «звичайні» дані, а й <b>межові випадки</b>: межі діапазонів (оцінка рівно 10), порожній список, одне значення.</p>
<p>Код під <code>if __name__ == "__main__":</code> виконується, лише коли файл запущено напряму, а не імпортовано, — туди кладуть тести модуля.</p>`,
cm:[[`import grades`,`Підключити свій модуль grades.py.`],[`from grades import level`,`Підключити одну функцію.`],[`assert умова, "пояснення"`,`Перевірка: хибна умова зупиняє програму.`],[`if __name__ == "__main__":`,`Лише при прямому запуску файла.`]],
exs:[{t:`Тести функції`,d:`Один тест провалиться — знайди, чому, і виправ функцію.`,c:`def discount(price, percent):\n    return price - price * percent / 10\n\nassert discount(100, 0) == 100, "без знижки"\nassert discount(100, 50) == 50, "половина ціни"\nprint("Усі тести пройдено")`},
{t:`Цикл тестів`,c:`def is_even(n):\n    return n % 2 == 0\n\ncases = {2: True, 7: False, 0: True, -4: True}\nfor n, expected in cases.items():\n    assert is_even(n) == expected, f"is_even({n})"\nprint("OK")`}],
how:[[`assert … == 50, "половина ціни"`,`Тест порівнює результат з очікуваним і пояснює, що перевіряв.`],[`percent / 10`,`Помилка: має бути / 100. Тест її ловить.`],[`cases = {…}`,`Словник «вхід: очікуваний результат» — зручно додавати нові випадки.`]],
err:[`Тестують лише «зручні» дані й пропускають межі.`,`<code>assert</code> без повідомлення — потім незрозуміло, що зламалося.`,`Модуль названо як стандартний (<code>random.py</code>, <code>turtle.py</code>) — імпорт ламається.`],
task:`Перевір модуль ШІ. У вкладці grades.py — функції <code>average(marks)</code> і <code>level(mark)</code> (початковий 1–3, середній 4–6, достатній 7–9, високий 10–12). У main.py імпортуй модуль і напиши тести з <code>assert</code> для звичайних і межових випадків. Знайди 2 помилки, виправ їх у grades.py, щоб усі тести пройшли.`,
io:`До виправлення: AssertionError: level(10) має бути «високий»\nПісля виправлення:\nУсі тести пройдено ✓\nСередній бал 9-Б: 8.4`,
ok:[`У main.py модуль підключено через <code>import</code> або <code>from … import</code>.`,`Щонайменше 6 тестів з <code>assert</code> і поясненнями.`,`Тести перевіряють межі рівнів (3, 4, 6, 7, 9, 10).`,`Виправлено помилку в <code>level</code> (межа 10).`,`Виправлено помилку в <code>average</code> (порожній список).`,`Бонус: у grades.py власні тести під <code>if __name__ == "__main__":</code>.`],
hints:[`Тест: <code>assert level(10) == "високий", "level(10)"</code>.`,`Що має повертати average([])? Домовся, наприклад 0, і напиши на це тест.`,`Помилку шукай за повідомленням AssertionError — воно каже, який тест провалився.`],
files:[['main.py',`# Тести модуля grades\n`],['grades.py',`"""Модуль для електронного журналу (написав ШІ-асистент)."""\n\n\ndef average(marks):\n    total = 0\n    for m in marks:\n        total += m\n    return round(total / len(marks), 1)\n\n\ndef level(mark):\n    if mark >= 1 and mark <= 3:\n        return "початковий"\n    elif mark <= 6:\n        return "середній"\n    elif mark <= 10:\n        return "достатній"\n    else:\n        return "високий"\n`]],
sol:`# main.py — тести модуля grades\nfrom grades import average, level\n\nassert average([10, 8, 9]) == 9.0, "звичайний список"\nassert average([]) == 0, "порожній список не має спричиняти помилку"\nassert level(3) == "початковий", "межа 3"\nassert level(4) == "середній", "межа 4"\nassert level(6) == "середній", "межа 6"\nassert level(7) == "достатній", "межа 7"\nassert level(9) == "достатній", "межа 9"\nassert level(10) == "високий", "level(10) має бути «високий»"\nassert level(12) == "високий", "межа 12"\nprint("Усі тести пройдено ✓")\nprint("Середній бал 9-Б:", average([9, 8, 10, 7, 8]))\n\n# grades.py — виправлено дві помилки\ndef average(marks):\n    if not marks:\n        return 0\n    total = 0\n    for m in marks:\n        total += m\n    return round(total / len(marks), 1)\n\n\ndef level(mark):\n    if mark >= 1 and mark <= 3:\n        return "початковий"\n    elif mark <= 6:\n        return "середній"\n    elif mark <= 9:\n        return "достатній"\n    else:\n        return "високий"\n`,
c:``},
/* ===== 15 ===== */
{t:`Проєкт з модулями: гра на Pygame Zero`,s:`Проєкт: гра на Pygame Zero`,pgz:true,
sit:`На день відкритих дверей студія показує гостям ігри, створені учнями. Твоє замовлення — власна аркадна гра: гравець ловить або обминає об'єкти, є рахунок, життя й зростання складності.`,
th:`<p>Створення гри, як і будь-якої програми, має три етапи: <b>проєктування</b> (жанр, мета, керування), <b>реалізація</b> (код, графіка) і <b>тестування</b> гравцями.</p>
<p><b>Pygame Zero</b> — бібліотека для простих ігор. Вона працює не в браузері, а в Thonny чи VS Code — інструкція в полі «Як запустити». Функція <code>draw()</code> малює кадр, <code>update()</code> оновлює стан гри приблизно 60 разів на секунду. Розмір вікна — змінні <code>WIDTH</code> і <code>HEIGHT</code>.</p>
<p>Координата (0, 0) — у <b>верхньому лівому</b> куті, y зростає вниз. Персонажів створюють з картинок: <code>pig = Actor("pig")</code> шукає файл <code>images/pig.png</code>. Координати — <code>pig.x</code>, <code>pig.y</code>.</p>
<p>Події: <code>on_key_down(key)</code>, <code>on_mouse_down(pos)</code>. Стан клавіш: <code>keyboard.left</code>. Зіткнення: <code>pig.colliderect(acorn)</code>. Багато об'єктів зберігають у <b>списку</b> й обробляють циклом — тут знадобиться все, що ти вивчив цього року.</p>`,
cm:[[`import pgzrun … pgzrun.go()`,`Підключити бібліотеку й запустити гру (останній рядок).`],[`WIDTH = 800; HEIGHT = 600`,`Розмір вікна.`],[`def draw(): screen.fill((20, 24, 48))`,`Малювання кадру.`],[`pig = Actor("pig"); pig.draw()`,`Персонаж з images/pig.png.`],[`if keyboard.left: pig.x -= 5`,`Рух, поки клавіша натиснута.`],[`pig.colliderect(acorn)`,`Зіткнення.`],[`screen.draw.text(f"…", (10, 10))`,`Текст на екрані.`]],
exs:[{t:`Мінімальна гра`,c:`import pgzrun\n\nWIDTH = 600\nHEIGHT = 400\nhero = Actor("pig")\nhero.pos = (300, 350)\n\ndef draw():\n    screen.fill((30, 30, 60))\n    hero.draw()\n\ndef update():\n    if keyboard.left:\n        hero.x -= 5\n    if keyboard.right:\n        hero.x += 5\n\npgzrun.go()`}],
how:[[`hero = Actor("pig")`,`Картинка images/pig.png — поклади її поруч з файлом гри.`],[`def update():`,`Викликається сама ~60 разів на секунду.`],[`pgzrun.go()`,`Завжди останній рядок.`]],
err:[`Немає папки <code>images</code> або назва картинки з великої літери — гра не знайде файл.`,`Забули <code>pgzrun.go()</code> в кінці.`,`Змінні рахунку змінюються в функціях без <code>global</code>.`],
task:`Власна гра на Pygame Zero. Доробити: ідею гри коментарем угорі коду; кілька жолудів одночасно (список Actor); життя — пропущений жолудь забирає одне; рахунок і життя на екрані; екран «Гру закінчено» з перезапуском пробілом; швидкість поступово зростає.`,
io:`Кілька об'єктів падають одночасно\nЗліва вгорі: Рахунок 12   Життя: 2\nЖиття закінчились → «Гру закінчено. Пробіл — заново»`,
ok:[`Спершу запиши ідею гри: жанр, мета, керування (коментарем угорі коду).`,`Керування гравцем з клавіатури.`,`Кілька об'єктів одночасно (список Actor).`,`Рахунок і життя на екрані.`,`Екран «Гру закінчено» і перезапуск пробілом.`,`Ускладнення з часом (швидкість або кількість об'єктів).`,`Дай пограти другові й виправ те, що йому незрозуміло (бета-тестування).`],
hints:[`Кілька об'єктів: <code>acorns = [Actor("acorn") for i in range(3)]</code> і цикл <code>for a in acorns:</code> у draw та update.`,`Падіння: <code>a.y += speed</code>; якщо <code>a.y &gt; HEIGHT</code> — повернути нагору й відняти життя.`,`Перезапуск: <code>def on_key_down(key): if key == keys.SPACE and lives == 0: …</code>.`],
sol:`# Ідея: свинка ловить жолуді, що падають. Керування — стрілки.\n# Мета — набрати якомога більше очок; пропустив жолудь — мінус життя.\nimport pgzrun\nimport random\n\nWIDTH = 800\nHEIGHT = 600\nTITLE = "Лови жолуді"\n\nplayer = Actor("pig")\nplayer.pos = (400, 540)\nacorns = []\nscore = 0\nlives = 3\nspeed = 3\n\n\ndef new_acorn():\n    a = Actor("acorn")\n    a.pos = (random.randint(40, 760), random.randint(-400, 0))\n    return a\n\n\ndef start():\n    global score, lives, speed\n    score = 0\n    lives = 3\n    speed = 3\n    acorns.clear()\n    for i in range(4):\n        acorns.append(new_acorn())\n\n\ndef draw():\n    screen.fill((20, 24, 48))\n    if lives == 0:\n        screen.draw.text("Гру закінчено. Пробіл — заново", center=(400, 280), fontsize=48)\n        screen.draw.text(f"Рахунок: {score}", center=(400, 340), fontsize=36)\n        return\n    player.draw()\n    for a in acorns:\n        a.draw()\n    screen.draw.text(f"Рахунок: {score}   Життя: {lives}", (10, 10), fontsize=32)\n\n\ndef update():\n    global score, lives, speed\n    if lives == 0:\n        return\n    if keyboard.left and player.left > 0:\n        player.x -= 6\n    if keyboard.right and player.right < WIDTH:\n        player.x += 6\n    for a in acorns:\n        a.y += speed\n        if a.colliderect(player):\n            score += 1\n            speed += 0.1\n            a.pos = (random.randint(40, 760), -20)\n        elif a.top > HEIGHT:\n            lives -= 1\n            a.pos = (random.randint(40, 760), -20)\n\n\ndef on_key_down(key):\n    if key == keys.SPACE and lives == 0:\n        start()\n\n\nstart()\npgzrun.go()\n`,
c:`import pgzrun\nimport random\n\nWIDTH = 800\nHEIGHT = 600\nTITLE = "Лови жолуді"\n\nplayer = Actor("pig")\nplayer.pos = (400, 540)\nacorn = Actor("acorn")\nacorn.pos = (random.randint(40, 760), 0)\nscore = 0\n\n\ndef draw():\n    screen.fill((20, 24, 48))\n    player.draw()\n    acorn.draw()\n    screen.draw.text(f"Рахунок: {score}", (10, 10), fontsize=32)\n\n\ndef update():\n    if keyboard.left and player.left > 0:\n        player.x -= 6\n    if keyboard.right and player.right < WIDTH:\n        player.x += 6\n    acorn.y += 4\n    if acorn.colliderect(player):\n        global score\n        score += 1\n        acorn.pos = (random.randint(40, 760), 0)\n    if acorn.top > HEIGHT:\n        acorn.pos = (random.randint(40, 760), 0)\n\n\npgzrun.go()\n`},
/* ===== 16 ===== */
{t:`Обробка помилок: try і except`,s:`Обробка помилок`,
sit:`На шкільному благодійному ярмарку каса-програма «впала», коли продавець випадково ввів «двадцять» замість 20. Чергу довелося рахувати на калькуляторі. Студія переписує касу так, щоб її неможливо було «зламати» введенням.`,
th:`<p>Деякі помилки виникають не в коді, а в <b>даних</b>: користувач ввів літери замість числа, ділимо на нуль, файла немає. Такі помилки називають <b>винятками</b> (exceptions). Без обробки програма зупиняється.</p>
<p>Конструкція <code>try / except</code> «ловить» виняток:</p>
<pre><code>try:
    price = float(text)
except ValueError:
    print("Це не число")</code></pre>
<p>Python пробує виконати блок <code>try</code>. Якщо виникла помилка вказаного типу — переходить у <code>except</code>, і програма працює далі.</p>
<p>Найчастіші типи: <code>ValueError</code> — неправильне значення (<code>int("abc")</code>), <code>ZeroDivisionError</code> — ділення на нуль, <code>KeyError</code> — немає ключа в словнику, <code>FileNotFoundError</code> — немає файлу. Можна ловити кілька: два блоки <code>except</code> поспіль.</p>
<p>Ловити <b>всі</b> помилки (<code>except:</code> без типу) — погана звичка: так приховуються справжні помилки в коді. Вказуй тип.</p>`,
cm:[[`try:`,`Спробувати виконати.`],[`except ValueError:`,`Якщо неправильне значення.`],[`except ZeroDivisionError:`,`Якщо ділення на нуль.`],[`else:`,`Якщо помилки не було.`]],
exs:[{t:`Безпечне введення числа`,c:`while True:\n    try:\n        age = int(input("Вік: "))\n        break\n    except ValueError:\n        print("Введи ціле число цифрами")\nprint("Через 5 років тобі буде", age + 5)`},
{t:`Ділимо піцу`,d:`Два різні винятки — два блоки except.`,c:`try:\n    slices = int(input("Шматків піци: "))\n    people = int(input("Людей: "))\n    print("Кожному:", slices // people)\nexcept ValueError:\n    print("Потрібні числа")\nexcept ZeroDivisionError:\n    print("Людей не може бути 0")`}],
how:[[`break`,`Число введено правильно — виходимо з циклу.`],[`except ValueError:`,`int() не зміг перетворити текст — просимо ще раз.`],[`except ZeroDivisionError:`,`Окрема реакція на ділення на нуль.`]],
err:[`<code>except:</code> без типу ховає й справжні помилки коду.`,`У <code>try</code> забагато коду — незрозуміло, що саме зламалося.`,`Змінна, створена в <code>try</code>, використовується після невдалої спроби — NameError.`],
task:`Каса ярмарку. Доробити: нечислове введення — «Це не число, повтори» (try / except ValueError), від'ємна ціна — «Ціна не може бути від'ємною». Після підсумку запитай, на скільки людей поділити чек, і оброби ділення на нуль (except ZeroDivisionError).`,
io:`Ціна: 25\nЦіна: двадцять\nЦе не число, повтори\nЦіна: -5\nЦіна не може бути від'ємною\nЦіна: 40.5\nЦіна: кінець\nТоварів: 2, сума: 65.5 грн\nНа скільки людей поділити? 0\nЛюдей не може бути 0`,
ok:[`Ціни вводяться в циклі до «кінець».`,`Неправильне введення обробляється <code>try / except ValueError</code>.`,`Від'ємні ціни не приймаються.`,`Виведено кількість товарів і суму.`,`Поділ чека обробляє <code>ZeroDivisionError</code>.`,`Бонус: ділення чека теж захищене від нечислового введення.`],
hints:[`У циклі: спершу перевір «кінець», потім <code>try: price = float(text)</code>.`,`Після <code>except</code> — <code>continue</code>, щоб не додавати ціну.`],
sol:[`total = 0\ncount = 0\nwhile True:\n    text = input("Ціна: ")\n    if text == "кінець":\n        break\n    try:\n        price = float(text)\n    except ValueError:\n        print("Це не число, повтори")\n        continue\n    if price < 0:\n        print("Ціна не може бути від'ємною")\n        continue\n    total += price\n    count += 1\nprint(f"Товарів: {count}, сума: {total} грн")\npeople = int(input("На скільки людей поділити? "))\ntry:\n    print(f"З кожного: {round(total / people, 2)} грн")\nexcept ZeroDivisionError:\n    print("Людей не може бути 0")\n`,`total = 0\ncount = 0\nwhile True:\n    text = input("Ціна: ").strip().replace(",", ".")\n    if text.lower() == "кінець":\n        break\n    try:\n        price = float(text)\n    except ValueError:\n        print("Це не число, повтори")\n        continue\n    if price < 0:\n        print("Ціна не може бути від'ємною")\n    else:\n        total += price\n        count += 1\nprint(f"Товарів: {count}, сума: {total} грн")\nwhile True:\n    try:\n        people = int(input("На скільки людей поділити? "))\n        print(f"З кожного: {total / people:.2f} грн")\n        break\n    except ValueError:\n        print("Введи ціле число")\n    except ZeroDivisionError:\n        print("Людей не може бути 0")\n`],
c:`total = 0\ncount = 0\nwhile True:\n    text = input("Ціна: ")\n    if text == "кінець":\n        break\n    price = float(text)\n    total += price\n    count += 1\nprint(f"Товарів: {count}, сума: {total} грн")\n`},
/* ===== 17 ===== */
{t:`Робота з файлами`,s:`Файли`,
sit:`Гурток робототехніки веде журнал відвідувань. Щоразу хтось губить аркуш, а наприкінці семестру треба знати, хто скільки разів приходив. Студія робить програму: відмітка дописується у файл, а звіт рахується з файла.`,
th:`<p>Змінні зникають, коли програма завершується. Щоб дані зберігалися, їх записують у <b>файл</b>.</p>
<p>Файл відкривають функцією <code>open(назва, режим, encoding="utf-8")</code>. Режими: <code>"r"</code> — читати, <code>"w"</code> — записати заново (старий вміст зникне!), <code>"a"</code> — дописати в кінець.</p>
<p>Найзручніше — конструкція <code>with</code>: файл сам закриється після блоку.</p>
<pre><code>with open("visits.txt", "a", encoding="utf-8") as f:
    f.write("Оля\\n")</code></pre>
<p><code>f.write()</code> не додає перехід на новий рядок — пиши <code>"\\n"</code> сам. Читати файл по рядках: <code>for line in f:</code>. У кінці кожного рядка є <code>"\\n"</code>, його прибирає <code>line.strip()</code>.</p>
<p>Якщо файла немає, читання дає <code>FileNotFoundError</code> — його обробляють через <code>try / except</code>.</p>
<p>У курсі файл <b>visits.txt</b> — це друга вкладка над редактором. Перед кожним запуском програма бачить її вміст.</p>`,
cm:[[`with open("f.txt", "r", encoding="utf-8") as f:`,`Відкрити для читання.`],[`"w", "a"`,`Записати заново / дописати.`],[`f.write("текст\\n")`,`Записати рядок.`],[`for line in f:`,`Читати по рядках.`],[`line.strip()`,`Прибрати \\n і пробіли.`],[`f.read()`,`Увесь файл одним рядком.`]],
exs:[{t:`Запис і читання`,c:`with open("notes.txt", "w", encoding="utf-8") as f:\n    f.write("Купити зошити\\n")\n    f.write("Здати реферат\\n")\n\nwith open("notes.txt", "r", encoding="utf-8") as f:\n    for line in f:\n        print("•", line.strip())`},
{t:`Немає файла`,c:`try:\n    with open("secret.txt", encoding="utf-8") as f:\n        print(f.read())\nexcept FileNotFoundError:\n    print("Файл не знайдено")`}],
how:[[`"w"`,`Файл створюється заново.`],[`f.write("…\\n")`,`Кожен запис — з нового рядка.`],[`line.strip()`,`Без символу переходу рядка.`],[`except FileNotFoundError:`,`Програма не падає, якщо файла немає.`]],
err:[`Режим <code>"w"</code> замість <code>"a"</code> — стирає весь журнал.`,`Забули <code>"\\n"</code> — усі записи злипаються в один рядок.`,`Без <code>encoding="utf-8"</code> українські літери на деяких комп'ютерах ламаються.`],
task:`Журнал гуртка. Доробити: замість простого виведення рядків порахуй відвідування словником (get(ім'я, 0) + 1) і виведи звіт за абеткою разом із загальною кількістю відвідувань.`,
io:`Хто прийшов? Оля\nВідмітку збережено\n--- Звіт ---\nДаня — 1\nОля — 3\nПетро — 2\nУсього відвідувань: 6`,
ok:[`Ім'я дописується у файл у режимі <code>"a"</code> з <code>"\\n"</code>.`,`Файл відкривається через <code>with open(…)</code> з <code>encoding="utf-8"</code>.`,`Рядки файла читаються циклом і очищаються <code>strip()</code>.`,`Відвідування підраховано словником.`,`Звіт виведено за абеткою разом із загальною кількістю.`,`Бонус: якщо файла немає — <code>FileNotFoundError</code> обробляється і звіт порожній.`],
hints:[`Порожні рядки пропускай: <code>if name == "": continue</code>.`,`Підрахунок — як у прикладі з голосами: <code>count[name] = count.get(name, 0) + 1</code>.`],
files:[[`main.py`,`name = input("Хто прийшов? ")\nwith open("visits.txt", "a", encoding="utf-8") as f:\n    f.write(name + "\\n")\nprint("Відмітку збережено")\nwith open("visits.txt", "r", encoding="utf-8") as f:\n    for line in f:\n        print(line.strip())\n`],[`visits.txt`,`Оля\nПетро\nДаня\nОля\nПетро\n`]],
sol:[`name = input("Хто прийшов? ")\nwith open("visits.txt", "a", encoding="utf-8") as f:\n    f.write(name + "\\n")\nprint("Відмітку збережено")\ncounts = {}\nwith open("visits.txt", "r", encoding="utf-8") as f:\n    for line in f:\n        line = line.strip()\n        if line:\n            counts[line] = counts.get(line, 0) + 1\nprint("--- Звіт ---")\ntotal = 0\nfor student in sorted(counts):\n    print(student, "—", counts[student])\n    total += counts[student]\nprint("Усього відвідувань:", total)\n`,`FILE = "visits.txt"\n\ndef add_visit(name):\n    with open(FILE, "a", encoding="utf-8") as f:\n        f.write(name.strip().title() + "\\n")\n\ndef read_visits():\n    counts = {}\n    try:\n        with open(FILE, encoding="utf-8") as f:\n            for line in f:\n                line = line.strip()\n                if line:\n                    counts[line] = counts.get(line, 0) + 1\n    except FileNotFoundError:\n        print("Файла ще немає — звіт порожній")\n    return counts\n\nadd_visit(input("Хто прийшов? "))\nprint("Відмітку збережено")\ncounts = read_visits()\nprint("--- Звіт ---")\nfor student in sorted(counts):\n    print(f"{student} — {counts[student]}")\nprint("Усього відвідувань:", sum(counts.values()))\n`],
c:``},
/* ===== 18 ===== */
{t:`Шифрування: шифр Цезаря у вікні`,s:`Шифрування`,
sit:`На перервах 9-Б проводить квест для п'ятикласників: підказки сховано по школі, і вони зашифровані. Ведучим потрібна програма-шифратор із вікном: ввів текст і ключ — отримав шифровку, і навпаки.`,
th:`<p><b>Шифр Цезаря</b> — один з найдавніших: кожну літеру замінюють на ту, що стоїть у абетці на k позицій далі. При k = 3: А → Г, Б → Ґ, Я → В (абетка «закільцьована»).</p>
<p>У Python абетку зберігають рядком: <code>ALPHABET = "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ"</code> (33 літери). Позиція літери — <code>ALPHABET.index(ch)</code>, нова позиція — <code>(i + k) % 33</code>. Остача від ділення «закільцьовує» абетку: після Я знову А.</p>
<p>Розшифрування — той самий зсув у зворотний бік: <code>-k</code>. Символи не з абетки (пробіли, цифри, розділові знаки) залишають без змін.</p>
<p>Шифр Цезаря легко зламати <b>перебором</b>: ключів лише 32 — досить спробувати всі й знайти осмислений текст. Тому сучасні шифри набагато складніші.</p>
<p>Кожен символ має код у таблиці Unicode: <code>ord("А")</code> → 1040, <code>chr(1040)</code> → «А». Через коди теж можна зсувати символи.</p>
<p>Для вибору ключа у вікні зручний віджет <code>Spinbox(window, from_=1, to=32)</code> — поле зі стрілками.</p>`,
cm:[[`ALPHABET.index(ch)`,`Позиція літери.`],[`(i + k) % len(ALPHABET)`,`Зсув по колу.`],[`text.upper()`,`Великими літерами.`],[`ord(ch), chr(n)`,`Код символу / символ за кодом.`],[`Spinbox(w, from_=1, to=32)`,`Поле вибору числа.`]],
exs:[{t:`Зсув однієї літери`,c:`ALPHABET = "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ"\nfor ch in "ЯКІТ":\n    i = ALPHABET.index(ch)\n    print(ch, "→", ALPHABET[(i + 3) % len(ALPHABET)])`},
{t:`Коди символів`,c:`for ch in "Py!":\n    print(ch, ord(ch))\nprint(chr(9733), chr(128013))`}],
how:[[`(i + 3) % len(ALPHABET)`,`Для «Я» (32): (32 + 3) % 33 = 2 → «В».`],[`ord(ch)`,`Номер символу в Unicode.`],[`chr(128013)`,`Символ за номером — тут емодзі змії.`]],
err:[`Літера не в абетці (мала літера чи латиниця) — <code>index</code> дає ValueError. Спершу <code>upper()</code> і перевірка <code>in</code>.`,`Немає <code>% 33</code> — індекс виходить за межі.`,`Значення Spinbox — рядок: <code>int(spin.get())</code>.`],
task:`Шифратор для квесту. Доробити: кнопку «Розшифрувати» (той самий caesar зі зсувом -k) і кнопку «Зламати» — перебери циклом усі ключі 1–32 і покажи 32 варіанти розшифрування.`,
io:`Текст «Привіт, світ!», ключ 3 → «ТУЙДКХ, ФДКХ!»\n«Розшифрувати» з ключем 3 → «ПРИВІТ, СВІТ!»\n«Зламати» → 32 рядки «Ключ 1: …», серед них осмислений`,
ok:[`Вікно з полем тексту і <code>Spinbox</code> для ключа.`,`Функція <code>caesar(text, shift)</code> повертає результат через <code>return</code>.`,`Зсув «по колу» через <code>%</code>, розділові знаки й пробіли не змінюються.`,`Кнопки «Зашифрувати» і «Розшифрувати» (розшифрування — зсув <code>-k</code>).`,`«Зламати» перебирає ключі 1–32 циклом.`,`Бонус: «Емодзі-шифр» через <code>ord</code> і <code>chr</code>.`],
hints:[`Одна функція на все: шифрування <code>caesar(t, k)</code>, розшифрування <code>caesar(t, -k)</code>.`,`Варіанти злому збирай у рядок з <code>"\\n"</code> і показуй у Label.`],
sol:[`from tkinter import *\n\nALPHABET = "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ"\n\ndef caesar(text, shift):\n    result = ""\n    for ch in text.upper():\n        if ch in ALPHABET:\n            pos = ALPHABET.index(ch)\n            result += ALPHABET[(pos + shift) % len(ALPHABET)]\n        else:\n            result += ch\n    return result\n\ndef encrypt():\n    output.config(text=caesar(entry.get(), int(key.get())))\n\ndef decrypt():\n    output.config(text=caesar(entry.get(), -int(key.get())))\n\ndef crack():\n    lines = ""\n    for k in range(1, 33):\n        lines += f"Ключ {k}: {caesar(entry.get(), -k)}\\n"\n    output.config(text=lines)\n\nwindow = Tk()\nwindow.title("Шифратор")\nentry = Entry(window, width=30, font=("Arial", 14))\nentry.pack(pady=5)\nkey = Spinbox(window, from_=1, to=32, width=5)\nkey.pack()\nButton(window, text="Зашифрувати", command=encrypt).pack(pady=2)\nButton(window, text="Розшифрувати", command=decrypt).pack(pady=2)\nButton(window, text="Зламати", command=crack).pack(pady=2)\noutput = Label(window, text="", font=("Arial", 12), justify=LEFT)\noutput.pack(pady=5)\nwindow.mainloop()\n`,`from tkinter import *\n\nALPHABET = "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ"\n\ndef caesar(text, shift):\n    result = ""\n    for ch in text:\n        upper = ch.upper()\n        if upper in ALPHABET:\n            new = ALPHABET[(ALPHABET.index(upper) + shift) % len(ALPHABET)]\n            result += new if ch.isupper() else new.lower()\n        else:\n            result += ch\n    return result\n\ndef run(sign):\n    output.config(text=caesar(entry.get(), sign * int(key.get())))\n\ndef crack():\n    text = entry.get()\n    variants = [f"Ключ {k:2}: {caesar(text, -k)}" for k in range(1, 33)]\n    output.config(text="\\n".join(variants))\n\nwindow = Tk()\nwindow.title("Шифратор")\nentry = Entry(window, width=30, font=("Arial", 14))\nentry.pack(pady=5)\nkey = Spinbox(window, from_=1, to=32, width=5)\nkey.pack()\npanel = Frame(window)\npanel.pack(pady=4)\nButton(panel, text="Зашифрувати", command=lambda: run(1)).pack(side=LEFT, padx=2)\nButton(panel, text="Розшифрувати", command=lambda: run(-1)).pack(side=LEFT, padx=2)\nButton(panel, text="Зламати", command=crack).pack(side=LEFT, padx=2)\noutput = Label(window, text="", font=("Courier", 11), justify=LEFT)\noutput.pack(pady=5)\nwindow.mainloop()\n`],
fix:{e:[{"l": 10, "w": "            result += ALPHABET[pos + shift]", "r": "            result += ALPHABET[(pos + shift) % len(ALPHABET)]", "y": "Наприкінці абетки pos + shift виходить за її межі. Остача % len(ALPHABET) повертає рахунок на початок."}, {"l": 13, "w": "        return result", "r": "    return result", "y": "return стоїть усередині циклу, тому функція закінчується після першої літери. Зменш відступ — return має бути після циклу."}],t:`Шифратор уже має функцію caesar і кнопку «Зашифрувати». Помилок у записі немає, але шифрується лише перша літера, а літери в кінці абетки спричиняють помилку.`,n:2,l:[10,13],g:1,io:`«Привіт», ключ 3 → «ТУЙДКХ»\n«Яблуко», ключ 3 → «ВҐОЦНС»`,x:[/%\s*(len\(|33\b)/,/\n    return result/]},
c:`from tkinter import *\n\nALPHABET = "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ"\n\ndef caesar(text, shift):\n    result = ""\n    for ch in text.upper():\n        if ch in ALPHABET:\n            pos = ALPHABET.index(ch)\n            result += ALPHABET[pos + shift]\n        else:\n            result += ch\n        return result\n\ndef encrypt():\n    output.config(text=caesar(entry.get(), int(key.get())))\n\nwindow = Tk()\nwindow.title("Шифратор")\nentry = Entry(window, width=30, font=("Arial", 14))\nentry.pack(pady=5)\nkey = Spinbox(window, from_=1, to=32, width=5)\nkey.pack()\nButton(window, text="Зашифрувати", command=encrypt).pack(pady=5)\noutput = Label(window, text="", font=("Arial", 14))\noutput.pack(pady=5)\nwindow.mainloop()\n`},
/* ===== 19 ===== */
{t:`Віконні програми: розмітка grid і перевірка введення`,s:`Вікна: grid`,
sit:`У кабінеті фізики лабораторні з законом Ома: учні щоразу рахують на калькуляторі й плутають формули. Учитель просить калькулятор у вікні: вводиш дві величини — третю рахує програма. І щоб він не «падав» від неправильного введення.`,
th:`<p><b>Розмітка grid</b> розставляє віджети таблицею: <code>w.grid(row=0, column=1)</code>. <code>columnspan=3</code> — віджет на три стовпці, <code>sticky="w"</code> / <code>"e"</code> — притиснути ліворуч / праворуч, <code>padx</code>, <code>pady</code> — відступи. Форми з підписами й полями на grid виглядають охайно.</p>
<p><b>Закон Ома</b>: сила струму <code>I = U / R</code>, звідси напруга <code>U = I · R</code> і опір <code>R = U / I</code>.</p>
<p>Віконна програма має реагувати на будь-яке введення: порожнє поле чи «абв» → <code>ValueError</code>, нуль у знаменнику → <code>ZeroDivisionError</code>. Обробляй їх через <code>try / except</code> і показуй зрозуміле повідомлення в написі, а не помилку.</p>
<p>Щоб не дублювати код, читання числа з поля винось у функцію: <code>def number(entry): return float(entry.get())</code>.</p>
<p>Результат можна записати назад у поле: <code>entry.delete(0, "end")</code>, <code>entry.insert(0, str(x))</code>.</p>`,
cm:[[`w.grid(row=r, column=c)`,`Клітинка таблиці.`],[`columnspan=3`,`На три стовпці.`],[`sticky="w"`,`Притиснути ліворуч.`],[`entry.insert(0, "…")`,`Записати текст у поле.`],[`try / except ValueError`,`Захист від неправильного введення.`]],
exs:[{t:`Форма на grid`,c:`from tkinter import *\nwindow = Tk()\nLabel(window, text="Ім'я:").grid(row=0, column=0, sticky="e", padx=5, pady=5)\nEntry(window).grid(row=0, column=1)\nLabel(window, text="Клас:").grid(row=1, column=0, sticky="e", padx=5)\nEntry(window).grid(row=1, column=1)\nButton(window, text="Надіслати").grid(row=2, column=0, columnspan=2, pady=8)\nwindow.mainloop()`},
{t:`Захищений калькулятор`,d:`Спробуй ввести букви або 0.`,c:`from tkinter import *\n\ndef divide():\n    try:\n        r = float(a.get()) / float(b.get())\n        result.config(text=f"Результат: {round(r, 3)}")\n    except ValueError:\n        result.config(text="Введи числа")\n    except ZeroDivisionError:\n        result.config(text="На нуль ділити не можна")\n\nwindow = Tk()\na = Entry(window, width=8)\na.grid(row=0, column=0, padx=5, pady=5)\nLabel(window, text="÷").grid(row=0, column=1)\nb = Entry(window, width=8)\nb.grid(row=0, column=2, padx=5)\nButton(window, text="=", command=divide).grid(row=0, column=3)\nresult = Label(window)\nresult.grid(row=1, column=0, columnspan=4)\nwindow.mainloop()`}],
how:[[`sticky="e"`,`Підписи притиснуті до полів праворуч.`],[`columnspan=2`,`Кнопка посередині під двома стовпцями.`],[`except ZeroDivisionError:`,`Окреме повідомлення для ділення на нуль.`]],
err:[`<code>pack</code> і <code>grid</code> в одному вікні.`,`<code>.grid()</code> у тому самому рядку, що й присвоєння: <code>e = Entry(w).grid(…)</code> — у змінній буде None.`,`Немає захисту від порожнього поля — програма «падає» з ValueError.`],
task:`Калькулятор закону Ома. Доробити: кнопки «Знайти U» і «Знайти R» зі своїми функціями (U = I · R, R = U / I). Неправильне введення (ValueError) і ділення на нуль (ZeroDivisionError) — зрозуміле повідомлення в написі.`,
io:`U = 12, R = 4, «Знайти I» → у полі струму 3.0\nI = 0, «Знайти R» → «Ділення на нуль: струм не може бути 0»\nПорожнє поле → «Введи числа в потрібні поля»`,
ok:[`Віджети розміщено через <code>grid</code> (підписи й поля в стовпцях).`,`Три кнопки, кожна зі своєю функцією.`,`Формули закону Ома правильні.`,`Результат записується в поле (<code>delete</code> і <code>insert</code>).`,`<code>ValueError</code> і <code>ZeroDivisionError</code> обробляються.`,`Бонус: кнопка «Очистити» для всіх полів.`],
hints:[`Допоміжна функція: <code>def num(e): return float(e.get())</code>.`,`Запис у поле: <code>def put(e, x): e.delete(0, "end"); e.insert(0, str(round(x, 3)))</code>.`],
sol:[`from tkinter import *\n\ndef show(entry, value):\n    entry.delete(0, END)\n    entry.insert(0, round(value, 2))\n    message.config(text="")\n\ndef find_i():\n    try:\n        show(i_entry, float(u_entry.get()) / float(r_entry.get()))\n    except ValueError:\n        message.config(text="Введи числа в потрібні поля")\n    except ZeroDivisionError:\n        message.config(text="Ділення на нуль: опір не може бути 0")\n\ndef find_u():\n    try:\n        show(u_entry, float(i_entry.get()) * float(r_entry.get()))\n    except ValueError:\n        message.config(text="Введи числа в потрібні поля")\n\ndef find_r():\n    try:\n        show(r_entry, float(u_entry.get()) / float(i_entry.get()))\n    except ValueError:\n        message.config(text="Введи числа в потрібні поля")\n    except ZeroDivisionError:\n        message.config(text="Ділення на нуль: струм не може бути 0")\n\nwindow = Tk()\nwindow.title("Закон Ома")\nLabel(window, text="Напруга U, В").grid(row=0, column=0)\nu_entry = Entry(window)\nu_entry.grid(row=0, column=1)\nLabel(window, text="Струм I, А").grid(row=1, column=0)\ni_entry = Entry(window)\ni_entry.grid(row=1, column=1)\nLabel(window, text="Опір R, Ом").grid(row=2, column=0)\nr_entry = Entry(window)\nr_entry.grid(row=2, column=1)\nButton(window, text="Знайти U", command=find_u).grid(row=3, column=0)\nButton(window, text="Знайти I", command=find_i).grid(row=3, column=1)\nButton(window, text="Знайти R", command=find_r).grid(row=3, column=2)\nmessage = Label(window, text="")\nmessage.grid(row=4, column=0, columnspan=3)\nwindow.mainloop()\n`,`from tkinter import *\n\nFIELDS = [("Напруга U, В", "U"), ("Струм I, А", "I"), ("Опір R, Ом", "R")]\n\ndef value(name):\n    return float(entries[name].get().replace(",", "."))\n\ndef solve(target):\n    try:\n        if target == "U":\n            result = value("I") * value("R")\n        elif target == "I":\n            result = value("U") / value("R")\n        else:\n            result = value("U") / value("I")\n    except ValueError:\n        message.config(text="Введи числа в потрібні поля", fg="red")\n        return\n    except ZeroDivisionError:\n        message.config(text="Ділення на нуль: перевір струм або опір", fg="red")\n        return\n    entries[target].delete(0, END)\n    entries[target].insert(0, round(result, 2))\n    message.config(text=f"{target} = {round(result, 2)}", fg="green")\n\ndef clear():\n    for e in entries.values():\n        e.delete(0, END)\n    message.config(text="")\n\nwindow = Tk()\nwindow.title("Закон Ома")\nentries = {}\nfor row, (label, name) in enumerate(FIELDS):\n    Label(window, text=label).grid(row=row, column=0, sticky="w", padx=6)\n    entries[name] = Entry(window)\n    entries[name].grid(row=row, column=1, columnspan=2, pady=2)\nButton(window, text="Знайти U", command=lambda: solve("U")).grid(row=3, column=0)\nButton(window, text="Знайти I", command=lambda: solve("I")).grid(row=3, column=1)\nButton(window, text="Знайти R", command=lambda: solve("R")).grid(row=3, column=2)\nButton(window, text="Очистити", command=clear).grid(row=4, column=0, columnspan=3, pady=4)\nmessage = Label(window, text="")\nmessage.grid(row=5, column=0, columnspan=3)\nwindow.mainloop()\n`],
fix:{e:[{"l": 7, "w": "    i_entry.insert(0, round(u * r, 2))", "r": "    i_entry.insert(0, round(u / r, 2))", "y": "За законом Ома I = U / R — напругу ділять на опір, а не множать."}, {"l": 16, "w": "i_entry.grid(row=1 column=1)", "r": "i_entry.grid(row=1, column=1)", "y": "Параметри в grid() розділяють комою: row=1, column=1."}],t:`Калькулятор уже має три поля й кнопку «Знайти I». Але вікно не відкривається, а струм рахується за неправильною формулою (I = U / R).`,n:2,l:[7,16],g:1,io:`U = 12, R = 4, «Знайти I» → у полі струму 3.0`,x:[/u\s*\/\s*r\b/]},
c:`from tkinter import *\n\ndef find_i():\n    u = float(u_entry.get())\n    r = float(r_entry.get())\n    i_entry.delete(0, END)\n    i_entry.insert(0, round(u * r, 2))\n\nwindow = Tk()\nwindow.title("Закон Ома")\nLabel(window, text="Напруга U, В").grid(row=0, column=0)\nu_entry = Entry(window)\nu_entry.grid(row=0, column=1)\nLabel(window, text="Струм I, А").grid(row=1, column=0)\ni_entry = Entry(window)\ni_entry.grid(row=1 column=1)\nLabel(window, text="Опір R, Ом").grid(row=2, column=0)\nr_entry = Entry(window)\nr_entry.grid(row=2, column=1)\nButton(window, text="Знайти I", command=find_i).grid(row=3, column=0)\nmessage = Label(window, text="")\nmessage.grid(row=4, column=0, columnspan=3)\nwindow.mainloop()\n`}
];
const EXTRA={};
/* Автоперевірка вимог «Перевір себе»: правила в тому ж порядку, що й пункти вимог (див. autoTest у script.js) */
const G=f=>((f||[]).find(x=>x[0]==='grades.py')||['',''])[1];
const M=f=>((f||[])[0]||['',''])[1];
const AUTO={
 0:[['input(*2',/(int|float)\(\s*input/],/f["'][^"'\n]*\{/,[/\bif\b/,/\belse\s*:/],[/for\s+\w+\s+in\s+range\(/,/\+=/],null],
 1:[/import random|from random import/,[/for\s+\w+\s+in\s+range\(/,/input\(/],/randint\(|choice\(/,c=>(c.match(/\+=\s*1/g)||[]).length>=2,c=>(c.match(/randint\(|choice\(/g)||[]).length>=2,/abs\(|>\s*1\b/],
 2:[[/while\b/,/\+=\s*1/],/\bbreak\b/,/\bcontinue\b/,/print\([^\n]*спроб/i,[/range\(\s*5\s*,\s*0\s*,\s*-1\s*\)/,/заблок/i],/\.strip\(\)/],
 3:[c=>(c.match(/=\s*\[[^\]]*(,[^\]]*){4}\]/g)||[]).length>=2,/range\(\s*len\(/,/if\s+\w+\s+in\s+\w+/,[/\.index\(/,/\w+\[\w+\]\s*=[^=]/],/\belse\s*:/,/\w+\[\w+\]\s*,\s*\w+\[\w+\]\s*=\s*\w+\[\w+\]\s*,\s*\w+\[\w+\]/],
 4:[/\.split\(\s*["'],["']\s*\)/,[/\.strip\(\)/,/\.append\(/],/len\(/,/enumerate\(|range\(\s*len\(/,/["'][^"'\n]*["']\s*\.join\(/,[/while\b/,/\bbreak\b/]],
 5:[[/while\s+True/,/\bbreak\b/],[/\.append\(/,/not\s+in/],[/\.remove\(/,/if\s+\w+\s+in\s+\w+/],[/sorted\(|\.sort\(\)/,/len\(/],/print\([^\n]*команд/i,[/>=\s*10|len\(\w+\)\s*==\s*10|<\s*10/,/повний/i]],
 6:[c=>(c.match(/=\s*\[[^\]]*(,[^\]]*){6}\]/g)||[]).length>=2,[/\bfor\b/,/\+=/,/\/\s*len\(/],/[<>]\s*\w+\[\w+\]/,/<\s*0\b/,/print\([^\n]*\w+\[\w+\]/,['sum(','min(','max(']],
 7:[[/\.split\(\)/,/int\(/,/\.append\(/],[/sum\(/,/len\(/],[/max\(/,/min\(/],[/>=\s*10\b|10\s*<=/,/\+=\s*1\b/],/if\s+\w+\s*>\s*\w+\s*:\s*\n[ \t]+\w+\.append\(/,/1\s*<=\s*\w+\s*<=\s*12|<\s*1\b|>\s*12\b/],
 8:[c=>(c.match(/=\s*\[/g)||[]).length>=2,[/for[\s\S]*for/,/\w+\[\w+\]\s*,\s*\w+\[\w+\s*\+\s*1\]\s*=/],c=>(c.match(/\w+\[\w+\]\s*,\s*\w+\[\w+\s*\+\s*1\]\s*=/g)||[]).length>=2,/print\([^\n]*\w+\s*\+\s*1/,/\+=\s*1/,/sorted\(/],
 9:[c=>(c.match(/["'][^"'\n]{3,}["']/g)||[]).length>=6,/\bfor\b/,/\.lower\(\)/,/\.append\(|\+=\s*1/,/нічого/i,/\bin\b[^\n]*\band\b[^\n]*\bin\b/],
 10:[/def\s+room\s*\(\s*\w+\s*,\s*\w+\s*,\s*\w+\s*,\s*\w+\s*,\s*\w+/,/def\s+arrow\s*\(/,[c=>(c.match(/^\s*room\(/gm)||[]).length>=4,c=>(c.match(/^\s*arrow\(/gm)||[]).length>=2],[/def\s+area\s*\(/,/\breturn\b/],/\+=\s*area\(|area\([^\n]*\+\s*area\(/,/def\s+\w+\s*\([^)]*=\s*["'\d]/],
 11:[/len\(/,/for\s+\w+\s+in\s+\w+\s*:/,[/isdigit\(\)/,/isupper\(\)/,/islower\(\)/],/in\s+["'][!@#$%&*]{3,}["']/,/\.lower\(\)\s+in\s+\w+\.lower\(\)/,[/слабк/i,/надійн/i],/\*\s*\(\s*len\(/],
 12:[c=>(c.match(/["'][^"'\n]+["']\s*:\s*\d+/g)||[]).length>=4,[/while\s+True/,/\bbreak\b/],/-=\s*1/,/\bin\s+\w+\s*(and|:)|\.get\(/,/\w+\[\w+\]\s*=\s*(int\(|\w+)/,/sorted\(/,c=>(c.match(/=\s*\{/g)||[]).length>=2],
 13:[/import\s+math|from\s+math\s+import/,/\bpi\b/,/ceil\(/,/import\s+datetime|from\s+datetime\s+import/,/\.days\b/,c=>(c.match(/ceil\(/g)||[]).length>=2],
 14:[(c,f)=>/^\s*(import\s+grades|from\s+grades\s+import)/m.test(M(f)),(c,f)=>(M(f).match(/^\s*assert\s/gm)||[]).length>=6,(c,f)=>[3,4,6,7,9,10].filter(n=>new RegExp('level\\(\\s*'+n+'\\s*\\)').test(M(f))).length>=4,(c,f)=>!/mark\s*<=\s*10\b/.test(G(f))&&/def\s+level/.test(G(f)),(c,f)=>/if\s+(not\s+\w+|len\(\s*\w+\s*\)\s*==\s*0)/.test(G(f)),(c,f)=>/__name__/.test(G(f))],
 15:[(c,f,raw)=>/^#.{8,}/.test(raw.trimStart()),/on_key_down|keyboard\./,[/Actor\(/,/\.append\(|\[\s*Actor\(/],/screen\.draw\.text/,[/space/i,/Гру закінчено|game.?over/i],/\w*(speed|швидк)\w*\s*[+*]=|\+=\s*0?\.\d/i,null],
 16:[/\bwhile\b/,[/try\s*:/,/except\s+ValueError/],/<\s*0\b/,[/\+=/,/print\([^\n]*(сума|Товарів)/i],/except\s+ZeroDivisionError/,c=>(c.match(/except\s+ValueError/g)||[]).length>=2],
 17:[[/["']a["']/,/\\n/],[/with\s+open\(/,/encoding\s*=\s*["']utf-8["']/],[/for\s+\w+\s+in\s+\w+/,/\.strip\(\)/],/\.get\(\s*\w+\s*,\s*0\s*\)\s*\+\s*1/,/sorted\(/,/FileNotFoundError/],
 18:[[/Entry\(|Text\(/,/Spinbox\(/],[/def\s+caesar\s*\(\s*\w+\s*,\s*\w+\s*\)/,/\breturn\b/],/%\s*(len\(|33\b)/,[/Зашифрувати/,/Розшифрувати/,/caesar\([^\n]*-\s*\w+/],[/Зламати/,/range\(\s*1\s*,\s*33\s*\)/],[/ord\(/,/chr\(/]],
 19:['grid(*6',c=>(c.match(/Button\(/g)||[]).length>=3,[/[\w)]\s*\/\s*[\w(]/,/[\w)]\s*\*\s*[\w(]/],[/\.delete\(\s*0/,/\.insert\(\s*0/],[/except\s+ValueError/,/except\s+ZeroDivisionError/],/Очистити/]
};

/* Сильніші підказки для тих, кому важко почати: p — план дій, k — каркас коду з пропусками ___. */
const HX={
0:{p:[`Під <code>if</code> допиши <code>else:</code> і з відступом — пораду для тих, хто програмує 5 годин і більше.`,`Після розгалуження (без відступу): <code>total = 0</code>.`,`Цикл <code>for week in range(1, 5):</code> — у тілі <code>total += hours</code> і виведення тижня.`],
k:`name = input("Ім'я: ")
hours = int(input("Годин програмування на тиждень: "))
print(f"Вітаємо в студії, {name}!")
if hours < 5:
    print("Порада: додай ще годину — і прогрес буде помітніший.")
___:
    print("Порада: ___")
total = 0
for week in range(1, ___):
    total += ___
    print(f"Тиждень {week}: {___} год")`},
1:{p:[`До циклу створи <code>yellow = 0</code>.`,`У циклі до <code>if</code> додай <code>else:</code> — <code>yellow += 1</code>.`,`Після циклу виведи обидві кількості.`,`Хто починає — <code>random.choice(["Сині", "Жовті"])</code>.`],
k:`import random
count = int(input("Скільки учасників? "))
blue = 0
yellow = ___
for i in range(count):
    name = input("Ім'я: ")
    team = random.choice(["Сині", "Жовті"])
    print(name, "→", team)
    if team == "Сині":
        blue += 1
    else:
        ___ += 1
print(f"Синіх: {blue}, Жовтих: {___}")
print("Матч починають:", random.___(["Сині", "Жовті"]))`},
2:{p:[`До циклу: <code>connected = False</code>.`,`У циклі одразу після input: якщо <code>text == ""</code> — повідомлення і <code>continue</code>.`,`Коли пароль правильний — <code>connected = True</code> перед <code>break</code>.`,`Після циклу: <code>if not connected:</code> — «Мережу заблоковано» і цикл <code>for sec in range(5, 0, -1)</code>.`],
k:`PASSWORD = "Lider2026"
tries = 0
connected = False
while tries < 3:
    text = input("Пароль: ")
    if text == ___:
        print("Порожній пароль не рахується")
        ___
    if text == PASSWORD:
        print("Підключено!")
        connected = ___
        break
    tries += 1
    print("Неправильно. Залишилось спроб:", 3 - tries)
if not ___:
    print("Мережу заблоковано")
    for sec in range(5, 0, ___):
        print(sec, "с")`},
3:{p:[`Після виведення графіка запитай: <code>sick = input("Хто захворів? ")</code>.`,`Перевір: <code>if sick in duty:</code>.`,`Якщо так: запитай заміну, знайди <code>pos = duty.index(sick)</code>, зроби <code>duty[pos] = new</code> і виведи графік ще раз (той самий цикл).`,`<code>else</code> — повідом, що такого учня немає.`],
k:`days = ["Пн", "Вт", "Ср", "Чт", "Пт"]
duty = ["Оля", "Петро", "Іра", "Даня", "Соня"]
for i in range(len(days)):
    print(days[i], "—", duty[i])
sick = input("Хто захворів? ")
if sick ___ duty:
    new = input("Хто замінить? ")
    pos = duty.index(___)
    duty[pos] = ___
    for i in range(len(days)):
        print(days[i], "—", duty[i])
else:
    print(sick, "немає в графіку")`},
4:{p:[`Створи порожній список <code>items = []</code>.`,`Цикл по частинах <code>text.split(",")</code>: кожну частину очисти <code>strip()</code> і додай <code>append</code>.`,`Виведи <code>len(items)</code>.`,`Цикл з <code>enumerate(items, start=1)</code> — номер і товар.`,`Останній рядок: <code>", ".join(items)</code>.`],
k:`text = input("Що купити (через кому): ")
items = []
for part in text.split(___):
    items.append(part.___())
print("Товарів:", len(___))
for n, item in enumerate(items, start=___):
    print(f"{n}. {item}")
print("Купити:", ", ".___(items))`},
5:{p:[`«додати»: перед <code>append</code> перевір <code>if thing not in things:</code>, інакше — «Ця річ уже є».`,`Нова гілка <code>elif command == "прибрати":</code> — якщо річ є, <code>things.remove(thing)</code>, інакше «Такої речі немає».`,`«показати»: <code>", ".join(sorted(things))</code>.`,`Наприкінці <code>else:</code> — список команд.`],
k:`things = []
while True:
    command = input("Команда: ")
    if command == "кінець":
        break
    elif command == "додати":
        thing = input("Річ: ")
        if thing ___ in things:
            things.append(thing)
            print("Додано")
        else:
            print("Ця річ уже є")
    elif command == "___":
        thing = input("Річ: ")
        if thing in things:
            things.___(thing)
            print("Прибрано")
        else:
            print("Такої речі немає")
    elif command == "показати":
        print("Речей:", len(things), "—", ", ".join(___(things)))
    ___:
        print("Невідома команда. Є команди: додати, прибрати, показати, кінець")`},
6:{p:[`Створи три змінні: <code>warm = 0</code>, <code>cold = 0</code> (індекси) і <code>frost = 0</code> (лічильник).`,`Цикл <code>for i in range(len(temps)):</code>.`,`Якщо <code>temps[i] &gt; temps[warm]</code> — запам'ятай <code>warm = i</code>. Так само для cold з <code>&lt;</code>.`,`Якщо <code>temps[i] &lt; 0</code> — <code>frost += 1</code>.`,`Виведи <code>days[warm]</code> і <code>temps[warm]</code>, так само для cold, і frost.`],
k:`# ... середня температура без змін ...
warm = 0
cold = 0
frost = 0
for i in range(len(temps)):
    if temps[i] > temps[warm]:
        warm = ___
    if temps[i] ___ temps[cold]:
        cold = i
    if temps[i] < ___:
        frost += 1
print(f"Найтепліше: {days[warm]} ({temps[warm]} °C)")
print(f"Найхолодніше: {days[___]} ({temps[___]} °C)")
print("Днів з морозом:", ___)`},
7:{p:[`Виведи <code>max(marks)</code> і <code>min(marks)</code>.`,`Перед циклом створи <code>high = 0</code> і <code>best = []</code>.`,`У циклі <code>for m in marks:</code> — якщо <code>m &gt;= 10</code>, збільш high.`,`Там само: якщо <code>m &gt; average</code> — <code>best.append(m)</code>.`,`Після циклу виведи high і best.`],
k:`print(f"Найвища: {max(marks)}, найнижча: {___(marks)}")
high = 0
best = []
for m in marks:
    if m >= ___:
        high += 1
    if m > ___:
        best.append(___)
print("Високих (10–12):", high)
print("Вище середнього:", ___)`},
8:{p:[`До циклів: <code>swaps = 0</code>.`,`Під обміном часів додай такий самий рядок для <code>names</code> і <code>swaps += 1</code>.`,`У рейтингу виводь <code>i + 1</code>, ім'я і час.`,`Призери — <code>names[0]</code>, <code>names[1]</code>, <code>names[2]</code>.`],
k:`names = ["Оля", "Петро", "Соня", "Даня", "Марко"]
times = [9.1, 9.5, 8.4, 10.2, 8.7]
swaps = 0
for i in range(len(times) - 1):
    for j in range(len(times) - 1 - i):
        if times[j] > times[j + 1]:
            times[j], times[j + 1] = times[j + 1], times[j]
            names[j], names[j + 1] = names[___], names[___]
            swaps += ___
for i in range(len(times)):
    print(f"{i + ___}. {names[i]} — {times[i]} с")
print("Призери:", names[0] + ",", names[___] + ",", names[___])
print("Обмінів:", swaps)`},
9:{p:[`Перетвори запит на малі літери: <code>input(...).lower()</code>.`,`<code>found = 0</code> до циклу.`,`Цикл за індексами: <code>for i in range(len(items)):</code>; умова <code>word in items[i].lower()</code>.`,`Виведи <code>i + 1</code> і річ, збільш found.`,`Після циклу: якщо found 0 — «Нічого не знайдено», інакше кількість.`],
k:`word = input("Що шукаєш? ").___()
found = 0
for i in range(len(items)):
    if word in items[i].___():
        print(f"{i + 1}. {items[i]}")
        found += ___
if found == ___:
    print("Нічого не знайдено")
else:
    print("Знайдено:", found)`},
10:{p:[`Функція <code>arrow(x, y, angle)</code>: перейти в точку, <code>setheading(angle)</code>, зелена лінія <code>forward(40)</code> і два короткі відрізки — вістря.`,`Функція <code>area(w, h)</code> повертає <code>w * h</code>.`,`Ще два виклики <code>room</code> (разом 4) з назвами.`,`Два виклики <code>arrow</code>.`,`<code>total = 0</code> і чотири рази <code>total += area(...)</code>, потім print.`],
k:`def arrow(x, y, angle):
    t.penup()
    t.goto(x, y)
    t.setheading(___)
    t.pendown()
    t.color("green")
    t.forward(40)
    t.left(150)
    t.forward(15)
    t.backward(15)
    t.right(300)
    t.forward(15)
    t.color("black")

def area(w, h):
    return ___ * ___

room(-200, 0, 120, 80, "Каб. 11")
room(-60, 0, 120, 80, "Каб. 12")
room(-200, -160, 120, 80, "___")
room(___, -160, 120, 80, "Каб. 14")
arrow(80, -40, 0)
arrow(-220, -40, ___)
total = 0
total += area(120, 80)
# ... ще три рядки total += area(...)
print("Загальна площа кабінетів:", ___, "кв. пікселів")`},
11:{p:[`Створи прапорці до циклу: <code>has_digit</code>, <code>has_upper</code>, <code>has_lower</code>, <code>has_special</code> — усі <code>False</code>.`,`У циклі по символах: <code>ch.isdigit()</code>, <code>ch.isupper()</code>, <code>ch.islower()</code>, <code>ch in "!@#$%&amp;*"</code>.`,`Після циклу за кожен прапорець <code>score += 1</code>; якщо логін у паролі — <code>score -= 1</code>.`,`Оцінка через if/elif/else.`,`Поради: <code>if not has_upper: print(...)</code> і т. д.`],
k:`has_digit = False
has_upper = False
has_lower = ___
has_special = ___
for ch in password:
    if ch.isdigit():
        has_digit = True
    if ch.___():
        has_upper = True
    if ch.islower():
        has_lower = ___
    if ch in "!@#$%&*":
        has_special = True
if len(password) >= 8:
    score += 1
if has_digit:
    score += 1
# ... так само для has_upper, has_lower, has_special
if login.lower() in password.___():
    score -= 1
if score <= 2:
    print("Оцінка: слабкий")
elif score <= ___:
    print("Оцінка: середній")
else:
    print("Оцінка: надійний")
if not has_upper:
    print("Додай велику літеру")
# ... поради для інших прапорців`},
12:{p:[`У «видати» першою перевіркою: <code>if title not in books:</code> — «Такої книжки немає»; далі <code>elif books[title] &gt; 0</code>.`,`Гілка «повернути»: якщо книжка є — <code>books[title] += 1</code>.`,`Гілка «додати»: назва, кількість (<code>int</code>), <code>books[title] = count</code>.`,`«список»: <code>for title in sorted(books):</code>.`],
k:`    elif command == "видати":
        title = input("Книга: ")
        if title ___ in books:
            print("Такої книжки немає")
        elif books[title] > 0:
            books[title] -= 1
            print("Видано. Залишилось:", books[title])
        else:
            print("Усі примірники на руках")
    elif command == "повернути":
        title = input("Книга: ")
        if title in books:
            books[title] ___ 1
            print("Повернуто. Тепер:", books[title])
        else:
            print("Такої книжки немає")
    elif command == "___":
        title = input("Книга: ")
        count = int(input("Скільки примірників? "))
        books[___] = count
        print("Додано")
    elif command == "список":
        for title in ___(books):
            print(title, "—", books[title])`},
13:{p:[`Запитай діаметр вікна: <code>d = float(input(...))</code>.`,`Від площі стіни відніми площу кола: <code>math.pi * (d / 2) ** 2</code>.`,`Банки: <code>math.ceil(area / 10)</code>.`,`Угорі додай <code>from datetime import date</code>.`,`Дата канікул: <code>date(date.today().year, 12, 24)</code>; днів — різниця з <code>date.today()</code> і <code>.days</code>.`],
k:`import math
from datetime import date

width = float(input("Ширина стіни, м: "))
height = float(input("Висота стіни, м: "))
d = float(input("Діаметр вікна, м: "))
area = width * height - math.___ * (d / 2) ** 2
cans = math.___(area / 10)
print("Площа для фарбування:", round(area, 2), "м²")
print("Банок фарби:", cans)
today = date.___()
holidays = date(today.year, ___, ___)
print("До канікул днів:", (holidays - today).___)`},
14:{p:[`У main.py імпортуй: <code>from grades import average, level</code>.`,`Напиши тести межових оцінок: 3, 4, 6, 7, 9, 10, 12 — <code>assert level(...) == "..."</code>.`,`Додай тест для порожнього списку: <code>assert average([]) == 0</code>.`,`Запусти: який тест упав — там і помилка. Виправ її в grades.py.`],
k:`from grades import average, level

assert average([10, 8, 9]) == 9.0, "звичайний список"
assert average([]) == ___, "порожній список"
assert level(3) == "початковий", "межа 3"
assert level(4) == "___", "межа 4"
assert level(9) == "___", "межа 9"
assert level(10) == "___", "межа 10"
print("Усі тести пройдено")`},
15:{p:[`Угорі — коментар з ідеєю гри.`,`Заміни один жолудь на список <code>acorns</code> з кількох <code>Actor("acorn")</code>.`,`Додай <code>lives = 3</code> і <code>speed = 3</code>.`,`У update — цикл <code>for a in acorns:</code>: падіння, зловив — очко і швидкість +0.1, пропустив — мінус життя.`,`У draw: якщо <code>lives == 0</code> — напис «Гру закінчено», інакше гравець, жолуді, рахунок.`,`Функція <code>on_key_down(key)</code> — пробіл перезапускає гру.`],
k:`# Ідея: ___
acorns = []
for i in range(4):
    a = Actor("acorn")
    a.pos = (random.randint(40, 760), random.randint(-400, 0))
    acorns.append(___)
score = 0
lives = ___
speed = 3

def update():
    global score, lives, speed
    if lives == 0:
        return
    # ... рух гравця без змін ...
    for a in acorns:
        a.y += ___
        if a.colliderect(player):
            score += 1
            speed += 0.1
            a.pos = (random.randint(40, 760), -20)
        elif a.top > HEIGHT:
            lives -= ___
            a.pos = (random.randint(40, 760), -20)

def on_key_down(key):
    global score, lives, speed
    if key == keys.SPACE and lives == ___:
        # поверни score, lives, speed до початкових значень
        ___`},
16:{p:[`Заміни <code>price = float(text)</code> на <code>try:</code> … <code>except ValueError:</code> — повідомлення і <code>continue</code>.`,`Після try: якщо <code>price &lt; 0</code> — повідомлення і <code>continue</code>.`,`Після підсумку запитай кількість людей.`,`Ділення в <code>try:</code>, а в <code>except ZeroDivisionError:</code> — повідомлення.`],
k:`total = 0
count = 0
while True:
    text = input("Ціна: ")
    if text == "кінець":
        break
    try:
        price = float(text)
    except ___:
        print("Це не число, повтори")
        continue
    if price < ___:
        print("Ціна не може бути від'ємною")
        ___
    total += price
    count += 1
print(f"Товарів: {count}, сума: {total} грн")
people = int(input("На скільки людей поділити? "))
try:
    print(f"З кожного: {round(total / people, 2)} грн")
except ___:
    print("Людей не може бути 0")`},
17:{p:[`Перед читанням файлу: <code>counts = {}</code>.`,`У циклі по рядках: <code>line = line.strip()</code>; порожні пропускай.`,`<code>counts[line] = counts.get(line, 0) + 1</code>.`,`Після читання: <code>total = 0</code>, цикл <code>for student in sorted(counts):</code> — виведи ім'я, кількість, додай до total.`,`Виведи total.`],
k:`counts = {}
with open("visits.txt", "r", encoding="utf-8") as f:
    for line in f:
        line = line.___()
        if line:
            counts[line] = counts.get(line, ___) + 1
print("--- Звіт ---")
total = 0
for student in ___(counts):
    print(student, "—", counts[student])
    total += counts[___]
print("Усього відвідувань:", total)`},
18:{p:[`Функція <code>decrypt()</code> — як encrypt, але зсув з мінусом: <code>-int(key.get())</code>.`,`Функція <code>crack()</code>: рядок <code>lines = ""</code>, цикл <code>for k in range(1, 33):</code>, додавай <code>f"Ключ {k}: {caesar(..., -k)}\\n"</code>.`,`Покажи lines у написі output.`,`Дві нові кнопки з <code>command=decrypt</code> і <code>command=crack</code>.`],
k:`def decrypt():
    output.config(text=caesar(entry.get(), ___int(key.get())))

def crack():
    lines = ""
    for k in range(1, ___):
        lines += f"Ключ {k}: {caesar(entry.get(), -k)}\\n"
    output.config(text=___)

# ... після кнопки «Зашифрувати»:
Button(window, text="Розшифрувати", command=___).pack(pady=2)
Button(window, text="Зламати", command=___).pack(pady=2)`},
19:{p:[`Обгорни обчислення в <code>try:</code> і додай <code>except ValueError:</code> та <code>except ZeroDivisionError:</code> з повідомленням у <code>message</code>.`,`Функція <code>find_u()</code>: U = I · R — запиши результат у <code>u_entry</code>.`,`Функція <code>find_r()</code>: R = U / I — у <code>r_entry</code>.`,`Дві кнопки в рядку 3: column 0 і 2 (або 1 і 2).`],
k:`def find_u():
    try:
        i = float(i_entry.get())
        r = float(r_entry.get())
        u_entry.delete(0, END)
        u_entry.insert(0, round(i ___ r, 2))
    except ___:
        message.config(text="Введи числа в потрібні поля")

def find_r():
    try:
        u = float(u_entry.get())
        i = float(i_entry.get())
        r_entry.delete(0, END)
        r_entry.insert(0, round(u ___ i, 2))
    except ValueError:
        message.config(text="Введи числа в потрібні поля")
    except ___:
        message.config(text="Ділення на нуль: струм не може бути 0")

Button(window, text="Знайти U", command=___).grid(row=3, column=1)
Button(window, text="Знайти R", command=___).grid(row=3, column=2)`}
};
LESSONS.forEach((l,i)=>{const h=HX[i];if(!h)return;l.hx={p:h.p,k:h.k};if(h.ch&&l.ch)h.ch.forEach((t,j)=>{if(l.ch[j])l.ch[j][2]=t})});

/* Для вчителя: відеоуроки Pi-stacja UA до тем курсу. v: [id відео, назва, [перший, останній урок] або [] — поза програмою] */
const TV={pl:'PLa826ZOGQbFE',t:'Алгоритми та програмування',v:[
 ['GAGxdgogJp8','Логічні вирази в Python',[2,2]],
 ['WlbVgbVefhs','Списки в Python. Частина 1',[3,5]],
 ['58i9GlYUl5I','Списки в Python. Частина 2',[6,9]],
 ['-h0qjoya-no','Рядки в Python',[11,11]],
 ['B6wGE_3EZ78','Словники в Python',[12,12]],
 ['yC_e6byaCsY','Множини в Python',[]],
 ['FOj1zChA_Pk','Помилки в програмному коді Python',[16,16]],
 ['2JJu-cjV0Ec','Модульний проєкт мовою Python',[13,15]],
 ['FiUlsmfYUhQ',"Об'єктно-орієнтоване програмування в Python",[]]]};
