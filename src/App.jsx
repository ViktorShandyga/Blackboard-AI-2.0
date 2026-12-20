import { useEffect, useRef, useState } from 'react'
import {
  Atom, Award, BookOpen, Bot, Calendar, Calculator, ChevronRight,
  Clock3, Crown, FlaskConical, Globe2, GraduationCap, Languages, Leaf,
  Menu, MessageCircle, MonitorCog, Play, Search, Settings,
  Sparkles, Target, Trophy, Users, X, Zap, Check, AlertCircle,
  RotateCcw, ShieldCheck, Send, Library, Landmark, Compass, FileText,
  Mic, MicOff, Music, Trash2, Plus, Flame, Pause, SkipBack, SkipForward,
  Palette as PaletteIcon, Timer, Calculator as CalculatorIcon, Eye, EyeOff,
  Repeat, Repeat1, Volume1, Volume2, VolumeX
} from 'lucide-react'

const icons = {
  math: Calculator, history: Landmark, language: Languages, literature: BookOpen,
  english: Globe2, physics: Atom, chemistry: FlaskConical, biology: Leaf,
  geography: Compass, informatics: MonitorCog, world: Globe2, civics: Users,
  foreign: Library, astronomy: Sparkles,
}

const subjects = [
  { id:'math', name:'Математика', description:'Числа, рівняння, геометрія та логічне мислення.', icon:'math', themes:[
    {name:'Дроби та відсотки', description:'Порівняння дробів, відсотків та задачі на пропорції.', material:'Дріб показує частину цілого. Щоб знайти відсоток від числа, переведіть відсоток у десятковий дріб і помножте на число.', concepts:['чисельник','знаменник','відсоток','пропорція'], example:'25% від 80 дорівнює 0.25 · 80 = 20.'},
    {name:'Лінійні рівняння', description:'Розв’язування рівнянь і перевірка коренів.', material:'Рівняння має однакові значення ліворуч і праворуч від знака рівності. Метою є знайти невідоме число, виконуючи однакові перетворення з обома частинами.', concepts:['корінь рівняння','коефіцієнт','змінна'], example:'Для 3x − 6 = 9 маємо 3x = 15, тому x = 5.'},
  ]},
  { id:'history', name:'Історія України', description:'Минуле України та формування державності.', icon:'history', themes:[
    {name:'Київська Русь', description:'Утворення, розквіт і спадок Русі-України.', material:'Київська Русь — середньовічна держава у Східній Європі. Утворення Русі пов’язане з діяльністю династії Рюриковичів, а правління Ярослава Мудрого належить до періоду розквіту.', concepts:['Рюриковичі','Ярослав Мудрий','Руська правда'], example:'«Руська правда» Ярослава Мудрого містила норми судового права.'},
    {name:'Козацька доба', description:'Козацтво, Військо Запорозьке та гетьманщина.', material:'Козацтво стало важливим чинником захисту українських земель. Запорозька Січ була козацькою організацією з військовою і політичною самоврядністю.', concepts:['Січ','гетьман','Військо Запорозьке'], example:'Богдан Хмельницький очолював Національно-визвольну війну.'},
  ]},
  { id:'language', name:'Українська мова', description:'Граматика, орфографія та культура мовлення.', icon:'language', themes:[
    {name:'Частини мови', description:'Розрізнення самостійних і службових частин мови.', material:'Самостійні частини мови називають предмети, ознаки, дії або кількість. Службові частини служать для зв’язку або вираження смислових відтінків.', concepts:['іменник','прикметник','дієслово','прийменник'], example:'У словосполученні «читати книгу» іменник — «книгу», а дієслово — «читати».'},
    {name:'Складне речення', description:'Однорідні члени й складні речення.', material:'Складне речення має дві або більше граматичних основ. Частини складносурядного речення рівноправні, а складнопідрядного з’єднані залежністю.', concepts:['граматична основа','сполучник','підрядне речення'], example:'«Сонце зайшло, і вулиця потемніла» — складносурядне речення.'},
  ]},
  { id:'literature', name:'Українська література', description:'Твори українських авторів і літературні образи.', icon:'literature', themes:[
    {name:'Тарас Шевченко', description:'Лірична спадщина і тема свободи.', material:'Поезія Шевченка поєднує особисті переживання з історичним і соціальним змістом. У «Кобзарі» автор закликає до єдності й свободи українського народу.', concepts:['лірика','метафора','контраст','символ'], example:'У вірші «Заповіт» образ могили символізує заповітну землю й волю.'},
    {name:'Літературна казка', description:'Образи, композиція та мораль казки.', material:'Літературна казка має автора та часто поєднує казкові елементи із реальними проблемами. Мораль може бути виражена прямо або приховано через вчинки героїв.', concepts:['казка','фабула','антитеза','мораль'], example:'Перемога добра в казці часто досягається чесністю та співпрацею.'},
  ]},
  { id:'english', name:'Англійська мова', description:'Граматика, словниковий запас і читання.', icon:'english', themes:[
    {name:'Present Simple', description:'Регулярні дії та факти англійською.', material:'Present Simple описує регулярні дії, факти й розпорядок. У третій особі однини до дієслова додається закінчення -s або -es.', concepts:['affirmative','negative','question','third person'], example:'She reads a book every evening.'},
    {name:'Present Continuous', description:'Дії, що відбуваються зараз.', material:'Present Continuous утворюється з to be у теперішньому часі та дієслова з закінченням -ing.', concepts:['am','is','are','-ing'], example:'I am studying English now.'},
  ]},
  { id:'physics', name:'Фізика', description:'Рух, енергія, сила та явища природи.', icon:'physics', themes:[
    {name:'Механічний рух', description:'Шлях, швидкість і час руху.', material:'Швидкість — це відношення пройденого шляху до часу руху. При рівномірному прямолінійному руху v = s/t.', concepts:['шлях','час','швидкість','одиниці вимірювання'], example:'За 2 години автомобіль із швидкістю 60 км/год пройде 120 км.'},
    {name:'Сила і вага', description:'Взаємодія тіл і сила тяжіння.', material:'Сила — міра взаємодії тіл. Сила тяжіння спрямована до Землі і дорівнює mg, де g ≈ 10 Н/кг.', concepts:['ньютон','вага','маса','сила тяжіння'], example:'Маса 5 кг має вагу приблизно 50 Н.'},
  ]},
  { id:'chemistry', name:'Хімія', description:'Речовини, реакції та періодична система.', icon:'chemistry', themes:[
    {name:'Атоми та елементи', description:'Будова атома й хімічні символи.', material:'Атом складається з ядра й електронів. Протони й нейтрони знаходяться в ядрі, а протонне число визначає хімічний елемент.', concepts:['протон','нейтрон','електрон','атомний номер'], example:'Водень позначається символом H і має атомний номер 1.'},
    {name:'Хімічні реакції', description:'Типи реакцій і збереження маси.', material:'Під час хімічної реакції атоми перебудовуються в молекули й речовини. Масу речовин до реакції дорівнює масу продуктів.', concepts:['реагент','продукт','валентність','умови реакції'], example:'2H₂ + O₂ → 2H₂O.'},
  ]},
  { id:'biology', name:'Біологія', description:'Живі організми, клітини та екосистеми.', icon:'biology', themes:[
    {name:'Клітина', description:'Будова рослинної й тваринної клітини.', material:'Клітина — основна структурна одиниця життя. У ядрі міститься генетична інформація, а органели виконують різні життєві функції.', concepts:['ядро','цитоплазма','оболонка','мітохондрії'], example:'Хлоропласти у рослинної клітини беруть участь у фотосинтезі.'},
    {name:'Екосистеми', description:'Ланцюги живлення та взаємозв’язки.', material:'Екосистема — спільнота живих організмів і середовища їх існування. Енергія у ланцюзі живлення передається від продуцентів до споживачів.', concepts:['продуценти','консументи','редуценти','ланцюг живлення'], example:'Трава → коник → жаба → змія.'},
  ]},
  { id:'geography', name:'Географія', description:'Природа Землі, карта та населення.', icon:'geography', themes:[
    {name:'Географічні координати', description:'Широта, довгота й положення об’єктів.', material:'Географічна широта визначає відстань на північ або південь від екватора. Довгота визначає положення на схід або захід від нульового меридіана.', concepts:['екватор','меридіан','паралель','довгота'], example:'Київ розташований приблизно на 50° пн. ш. і 30° сх. д.'},
    {name:'Клімат', description:'Пояси освітленості та кліматичні чинники.', material:'Клімат — багаторічний режим погоди в місцевості. На нього впливає широта, рельєф, морські течії та близькость океану.', concepts:['температура','опади','атмосферний тиск','вологість'], example:'У морському кліматі коливання температур менш різкі.'},
  ]},
  { id:'informatics', name:'Інформатика', description:'Алгоритми, дані та програмування.', icon:'informatics', themes:[
    {name:'Алгоритми', description:'Послідовність кроків для розв’язання задачі.', material:'Алгоритм — скінченна послідовність команд для отримання результату. Добрий алгоритм має зрозумілі кроки, умови завершення й єдину мету.', concepts:['послідовність','гілка','цикл','команда'], example:'Алгоритм пошуку максимального числа перевіряє кожне значення списку.'},
    {name:'Системи числення', description:'Двійкова та десяткова системи.', material:'У двійковій системі є лише цифри 0 і 1. Кожен розряд двійкового числа має вагу степені числа 2.', concepts:['розряд','біт','байт','основа системи'], example:'Двійкове число 101 дорівнює 1·4 + 0·2 + 1·1 = 5.'},
  ]},
  { id:'world', name:'Всесвітня історія', description:'Культури та події світової історії.', icon:'world', themes:[
    {name:'Давні цивілізації', description:'Межиріччя, Єгипет та античні міста.', material:'Перші міські цивілізації виникли біля великих річок. Їхнім досягненням були писемність, поливне землеробство, закони та монументальна архітектура.', concepts:['Межиріччя','клинопис','Ніл','поліс'], example:'Клинопис — одна з найдавніших систем письма у Месопотамії.'},
    {name:'Середньовіччя', description:'Феодальні відносини і середньовічні держави.', material:'У середньовічній Європі феодальні відносини пов’язують короля, васалів і селянина. Середньовічні міста поступово набувають економічної автономії.', concepts:['феодалізм','васал','цех','хрестові походи'], example:'Васал отримував лен за військову службу сеньору.'},
  ]},
  { id:'civics', name:'Громадянська освіта', description:'Права, обов’язки та демократичні цінності.', icon:'civics', themes:[
    {name:'Права людини', description:'Основні права та свободи громадян.', material:'Права людини належать кожному від народження й мають поважатися державою. До основних належать право на життя, освіту, свободу думки та захист приватності.', concepts:['гідність','рівність','свобода','відповідальність'], example:'Конвенція ООН про права дитини захищає права дітей.'},
    {name:'Демократія', description:'Вибори, участь і верховенство права.', material:'Демократія передбачає участь громадян у прийнятті рішень та дотримання прав меншості. Вибори мають бути вільними, чесними й регулярними.', concepts:['вибори','парламент','суспільний договір','закон'], example:'Громадяни можуть впливати на рішення через вибори та громадські ініціативи.'},
  ]},
  { id:'foreign', name:'Зарубіжна література', description:'Класичні й сучасні світові твори.', icon:'foreign', themes:[
    {name:'Антична міфологія', description:'Міфи Давньої Греції та символи героїв.', material:'Античні міфи пояснювали явища світу й передавали моральні уроки. Герої міфів долають випробування завдяки хоробрості й розуму.', concepts:['міф','герой','олімпійські боги','алегорія'], example:'Геракл проходив дванадцять подвигів як випробування.'},
    {name:'Казка і фольклор', description:'Сюжетні мотиви народних казок.', material:'Фольклорна казка передає народні уявлення про добро, справедливість і розум. Повторення подій і магічні числа створюють своєрідний ритм сюжету.', concepts:['казковий світ','повтор','міжнародний сюжет','мораль'], example:'У багатьох казках герой триразово долає випробування.'},
  ]},
  { id:'astronomy', name:'Астрономія', description:'Планети, зорі та будова Всесвіту.', icon:'astronomy', themes:[
    {name:'Сонячна система', description:'Планети, супутники й малі тіла.', material:'Сонячна система складається зі Сонця та небесних тіл, що рухаються навколо нього під дією гравітації. Планети поділяють на внутрішні кам’яні й зовнішні газові.', concepts:['планета','супутник','астероїд','комета'], example:'Земля — третя планета від Сонця.'},
    {name:'Зорі', description:'Будова зорі й їхня еволюція.', material:'Зорі — розжарені небесні кулі, у яких проходять термоядерні реакції. Основна характеристика зорі — спектральний клас, пов’язаний з температурою.', concepts:['спектр','світність','червоний гігант','білий карлик'], example:'Сонце належить до жовтих карликів головної послідовності.'},
  ]},
]

const questionBank={
  math:[
    ['Який результат 25% від 80?',['15','20','25','30'],'20','25% від 80 дорівнює 0,25 · 80 = 20.'],
    ['Розв\'яжіть: 3x − 6 = 9',['x=3','x=5','x=6','x=7'],'x=5','3x = 15, тому x = 5.'],
    ['Що таке чисельник у дроби?',['Число нижче лінії','Число вище лінії','Ціле число','Від\'ємне число'],'Число вище лінії','Чисельник — це число вище дробової лінії.'],
    ['Скільки буде 15 + 27?',['32','42','52','62'],'42','15 + 27 = 42.'],
    ['Який wynik 7 · 8?',['54','56','58','64'],'56','7 · 8 = 56.'],
    ['Скільки кутів у прямокутнику?',['2','3','4','5'],'4','У прямокутнику чотири прямокутні кути.'],
    ['Скільки буде 100 − 37?',['53','63','73','83'],'63','100 − 37 = 63.'],
    ['Яке число є простим?',['4','6','7','9'],'7','Просте число ділиться лише на 1 і на себе.'],
  ],
  history:[
    ['Хто очолював Національно-визвольну війну?',['Ярослав Мудрий','Богдан Хмельницький','Владимир Мономах','Данило Галицький'],'Богдан Хмельницький','Богдан Хмельницький очолював Національно-визвольну війну中期-XVII ст.'],
    ['Який кодекс законів прийнятий за Ярослава Мудрого?',['Руська правда','Сударинец','Правда Ярослава','Закон УРС'],'Руська правда','«Руська правда» — судові установи Києвої Русі.'],
    ['Коли існувала Київська Русь?',['IX—XIII ст.','V—VIII ст.','XIV—XVI ст.','XVII—XVIII ст.'],'IX—XIII ст.','Київська Русь існувала зIX по XIII століття.'],
    ['Хто першим князем Києва?',['Олег','Ігор','Рюрик','Владимир'],'Олег','Олег вважається засновником Києвої Русі.'],
    ['Де була Запорозька Січ?',['На Дніпрі','На Дунаї','На Дністрі','На Дoncée'],'На Дніпрі','Запорозька Січ знаходилася на Дніпрі.'],
  ],
  language:[
    ['Яка частина мови є іменник?',['Самостійна','Службова','Виняткова'],'Самостійна','Іменник — самостійна частина мови.'],
    ['Яке дієслово у словосполученні «читати книгу»?',['читати','книгу','у'],'читати','Дієслово виражає дію — читати.'],
    ['Що таке прийменник?',['Службова частина мови','Самостійна частина мови','Виняток'],'Службова частина мови','Прийменник — службова частина мови.'],
    ['Скільки голосних у українській абетці?',['6','8','10','12'],'6','У українській мові 6 голосних: а, е, и, і, о, у, ю, я (зазвичай рахують 6 основних).'],
  ],
  literature:[
    ['Хто автор «Кобзаря»?',['Іван Франко','Тарас Шевченко','Леся Українка','Михайло Коцюбинський'],'Тарас Шевченко','«Кобзар» — збірка віршів Тараса Шевченка.'],
    ['Який жанр твіру «Заповіт»?',['Поема','Вірш','Повість','Пьеса'],'Вірш','«Заповіт» — ліричний вірш Шевченка.'],
    ['Що таке фабула казки?',['Сюжет','Персонаж','Мораль'],'Сюжет','Фабула — це подія, база сюжету казки.'],
  ],
  english:[
    ['Перекладіть: She reads a book every evening.',['Вона читає книгу щовечора','Вона читала книгу','Вона прочитає книгу'],'Вона читає книгу щовечора','Present Simple — регулярна дія.'],
    ['Яка форма дієслова у 3 однині Present Simple?',['-s/-es','-ing','-ed'],'-s/-es','До дієслова додається -s або -es.'],
    ['Перекладіть: I am studying English now.',['Я вивчаю англій	current зараз','Я вичив англійську','Я буду вивчати'],'Я вивчаю англійську зараз','Present Continuous — дія зараз.'],
  ],
  physics:[
    ['Яка формула швидкості?',['v=s/t','v=t/s','s=v/t'],'v=s/t','Швидкість = шлях / час.'],
    ['Яка одиниця вимірювання сили?',['Ньютон','Джоуль','Ватт'],'Ньютон','Одиниця сили — ньютон (Н).'],
    ['Яка вага тіла масою 5 кг?',['5 Н','50 Н','500 Н'],'50 Н','Вага = мса · g = 5 · 10 = 50 Н.'],
  ],
  chemistry:[
    ['Який символ водню?',['H','O','C'],'H','Водень позначається символом H.'],
    ['Який атомний номер водню?',['1','2','8'],'1','Водень має атомний номер 1.'],
    ['Яка формула води?',['H₂O','CO₂','O₂'],'H₂O','Вода має формулу H₂O.'],
  ],
  biology:[
    ['Що таке клітина?',['Основна одиниця життя','Тип тканини','Орган'],'Основна одиниця життя','Клітина — структурально-функційна одиниця життя.'],
    ['Де знаходиться генетична інформація?',['У ядрі','У цитоплазмі','В мембрані'],'У ядрі','Генетична інформація міститься в ядрі клітини.'],
    ['Хто такі продуценти в екосистемі?',['Рослини','Тварини','Гриби'],'Рослини','Рослини є продуцентами (виробниками органіки).'],
  ],
  geography:[
    ['Де знаходиться Київ?',['На Дніпрі','На Дунаї','На Дністрі'],'На Дніпрі','Київ розташований на березі Дніпра.'],
    ['Що таке екватор?',['Нульовий паралель','Нульовий меридіан','Полюс'],'Нульовий паралель','Екватор — нульовий географічний паралель.'],
    ['Який клімат у Києві?',['Помірний','\t\t\t\tТропічний','\t\t\t\tАрктичний'],'Помірний','У Києві помірний клімат.'],
  ],
  informatics:[
    ['Що таке алгоритм?',['Послідовність команд','Тип даних','Мова програмування'],'Послідовність команд','Алгоритм — послідовність кроків для розв\'язання задачі.'],
    ['Які цифри у двійковій системі?',['0 і 1','0–9','0–7'],'0 і 1','Двійкова система використовує цифри 0 і 1.'],
    ['Що таке біт?',['Одиниця інформації','Тип процесора','Мова'],'Одиниця інформації','Біт — найменша одиниця інформації.'],
  ],
  world:[
    ['Де виникли перші цивілізації?',['Бля річок','У горах','На островах'],'Бля річок','Перші цивілізації виникли біля великих річок.'],
    ['Що таке клинопис?',['Система письма','Тип оружии','Стиль'],'Система письма','Клинопис — система письма Месопотамії.'],
  ],
  civics:[
    ['Що таке demokratiя?',['Влада народу','Влада одного','Влада війська'],'Влада народу','Демократія — влада народу.'],
    ['Що таке вибори?',['Вибір представників','Заборона','Наказ'],'Вибір представників','Вибори — спосіб народу обирати владу.'],
  ],
  foreign:[
    ['Хто такий Геракл?',['Грецький герой','Римський імператор','Єгипетський фараон'],'Грецький герой','Геракл — герой грецьких міфів.'],
    ['Що таке мораль казки?',['Навчання','Персонаж','Дію'],'Навчання','Мораль — поука, яку дає казка.'],
  ],
  astronomy:[
    ['Яка третя планета від Сонця?',['Земля','Марс','Венера'],'Земля','Земля — третя планета Сонячної системи.'],
    ['До якої класи належить Сонце?',['Жовтий карлик','\t\t\t\tЧервоний гігант','\t\t\t\tБілий карлик'],'Жовтий карлик','Сонце — жовтий карлик головної послідовності.'],
  ],
}

const defaultProgress = {
  totalPoints:0, lessonsCompleted:0, answered:0, correct:0, completed:0, accuracySum:0,
  bestStreak:0, bySubject:{}, unlockedAchievements:[], history:[],
  activeDays:[], dailyAnswered:{}, perfectLessons:0,
  totalSeconds:0, hardCorrect:0, bestQuickRound:0,
  nightAnswers:0, dawnAnswers:0, dailyCorrect:{},
  dailySubjects:{}, dailyQuests:{date:'', ids:[], rewardsClaimed:[]},
  examLessons:0, examPerfect:0, mistakeSessions:0, mistakePerfect:0
}

const PROGRESS_STORAGE_KEY = 'blackboard-ai-2:progress'

function readProgress(){
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY)
    if (!raw) return defaultProgress
    const parsed = JSON.parse(raw)
    return {
      totalPoints: parsed.totalPoints ?? 0,
      lessonsCompleted: parsed.lessonsCompleted ?? 0,
      completed: parsed.completed ?? 0,
      accuracySum: parsed.accuracySum ?? 0,
      answered: parsed.answered ?? 0,
      correct: parsed.correct ?? 0,
      bestStreak: parsed.bestStreak ?? 0,
      bySubject: parsed.bySubject ?? {},
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements) ? parsed.unlockedAchievements : [],
      activeDays: parsed.activeDays ?? [],
      dailyAnswered: parsed.dailyAnswered ?? {},
      perfectLessons: parsed.perfectLessons ?? 0,
      totalSeconds: parsed.totalSeconds ?? 0,
      hardCorrect: parsed.hardCorrect ?? 0,
      bestQuickRound: parsed.bestQuickRound ?? 0,
      nightAnswers: parsed.nightAnswers ?? 0,
      dawnAnswers: parsed.dawnAnswers ?? 0,
      dailyCorrect: parsed.dailyCorrect ?? {},
      dailySubjects: parsed.dailySubjects ?? {},
      dailyQuests: parsed.dailyQuests ?? { date: '', ids: [], rewardsClaimed: [] },
      examLessons: parsed.examLessons ?? 0,
      examPerfect: parsed.examPerfect ?? 0,
      mistakeSessions: parsed.mistakeSessions ?? 0,
      mistakePerfect: parsed.mistakePerfect ?? 0,
      history: Array.isArray(parsed.history) ? parsed.history : [],
    }
  } catch {
    return defaultProgress
  }
}

function saveProgress(progress) {
  localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress))
}

function App(){
  const [page,setPage] = useState('home')
  const [mobileOpen,setMobileOpen] = useState(false)
  const [settingsOpen,setSettingsOpen] = useState(false)
  const [musicOpen,setMusicOpen] = useState(false)
  const [backgroundOpen,setBackgroundOpen] = useState(false)
  const [progress,setProgress] = useState(readProgress)
  const [selectedSubject,setSelectedSubject] = useState(null)
  const [selectedTheme,setSelectedTheme] = useState(null)
  const [difficulty,setDifficulty] = useState('Середній')
  const [questionCount,setQuestionCount] = useState(5)
  const [mix,setMix] = useState(false)
  const [exam,setExam] = useState(false)
  const [learning,setLearning] = useState(null)
  const [result,setResult] = useState(null)
  const [generating,setGenerating] = useState(false)
  const [themeName,setThemeName] = useState(()=>{const saved=localStorage.getItem('blackboard-theme')||'violet';const themeMap={'violet':'violet','blue':'blue','green':'green','red':'red','orange':'orange','cyan':'cyan'};return themeMap[saved]||'violet'})
  const themeMap={'violet':'#8b35ff','blue':'#2563eb','green':'#10b981','red':'#ef4444','orange':'#f59e0b','cyan':'#06b6d4'}
  const accentColor=themeMap[themeName]||'#8b35ff'
  const hexToRgb=(hex)=>{
    const cleanHex = hex.replace('#', '')
    if (cleanHex.length === 3) {
      return `${parseInt(cleanHex[0] + cleanHex[0], 16)}, ${parseInt(cleanHex[1] + cleanHex[1], 16)}, ${parseInt(cleanHex[2] + cleanHex[2], 16)}`
    }
    if (cleanHex.length === 6) {
      return `${parseInt(cleanHex.slice(0, 2), 16)}, ${parseInt(cleanHex.slice(2, 4), 16)}, ${parseInt(cleanHex.slice(4, 6), 16)}`
    }
    return '0, 0, 0'
  }

  const applyTheme=()=>{
    const html=document.documentElement
    html.setAttribute('data-theme',themeName)
    // Also set fallback CSS variables for backward compatibility
    html.style.setProperty('--accent',accentColor)
    html.style.setProperty('--accent-rgb',String(hexToRgb(accentColor)))
    html.style.setProperty('--theme-accent',accentColor)
    html.style.setProperty('--theme-bg',themeBg(themeName))
    html.style.setProperty('--theme-card',themeCard(themeName))
    html.style.setProperty('--theme-text',themeText(themeName))
    html.style.setProperty('--theme-text-secondary',themeTextSecondary(themeName))
    html.style.setProperty('--theme-border',themeBorder(themeName))
  }

  const themeBg=(name)=>{
    const map={'violet':'#09090b','blue':'#0a0a12','green':'#052e16','red':'#1e1b1b','orange':'#222314','cyan':'#0c1e25'}
    return map[name]||'#09090b'
  }
  const themeCard=(name)=>{
    const map={'violet':'#0d0d10','blue':'#111827','green':'#064e3b','red':'#2f1f1f','orange':'#343015','cyan':'#0d2a35'}
    return map[name]||'#0d0d10'
  }
  const themeText=(name)=>{
    const map={'violet':'#ffffff','blue':'#f8fafc','green':'#ecfdf5','red':'#fecaca','orange':'#fdf4cc','cyan':'#e2f8ff'}
    return map[name]||'#ffffff'
  }
  const themeTextSecondary=(name)=>{
    const map={'violet':'#71717a','blue':'#94a3b8','green':'#6ee7b7','red':'#fca5a5','orange':'#eab308','cyan':'#67e8f9'}
    return map[name]||'#71717a'
  }
  const themeBorder=(name)=>{
    const map={'violet':'#27272a','blue':'#334155','green':'#14b8a6','red':'#dc2626','orange':'#d97706','cyan':'#0891b2'}
    return map[name]||'#27272a'
  }

  useEffect(()=>{applyTheme()},[themeName])
  useEffect(()=>{localStorage.setItem('blackboard-theme',themeName)},[themeName])
  useEffect(()=>{saveProgress(progress)},[progress])

  const navigate=(next)=>{ setPage(next); setMobileOpen(false); window.scrollTo({top:0,behavior:'smooth'}) }

  const chooseSubject=(subject)=>{ setSelectedSubject(subject); setSelectedTheme(subject.themes[0]||{name:'Обрати тему',description:'',material:'',concepts:[],example:''}); navigate('theme') }
  const completeLesson=(stats)=>{
    setProgress(prev=>{
      const correct = stats.accuracy === 100 ? stats.total : Math.round(stats.total * stats.accuracy / 100)
      const points = correct * 10
      const today = new Date().toISOString().split('T')[0]
      const hour = new Date().getHours()
      const newBySubject = {
        ...prev.bySubject,
        [stats.subjectId]: {
          answered: (prev.bySubject[stats.subjectId]?.answered || 0) + stats.total,
          correct: (prev.bySubject[stats.subjectId]?.correct || 0) + correct,
        }
      }
      const newDailyAnswered = {
        ...prev.dailyAnswered,
        [today]: (prev.dailyAnswered[today] || 0) + stats.total,
      }
      const newDailyCorrect = {
        ...prev.dailyCorrect,
        [today]: (prev.dailyCorrect[today] || 0) + correct,
      }
      const newDailySubjects = {
        ...prev.dailySubjects,
        [today]: [...new Set((prev.dailySubjects[today] || []).concat(stats.subjectId))]
      }
      const newActiveDays = prev.activeDays.includes(today)
        ? prev.activeDays
        : [...prev.activeDays, today]

      const newMistakeSessions = prev.mistakeSessions + (stats.accuracy < 100 && stats.total > 0 ? 1 : 0)
      const allCorrect = stats.accuracy === 100
      const newPerfectLessons = prev.perfectLessons + (allCorrect ? 1 : 0)
      const newTotalSeconds = prev.totalSeconds + (stats.duration || 0)

      const nextCompleted = (prev.completed || 0) + 1
      const nextTotalPoints = (prev.totalPoints || 0) + points
      const completedDistinct = Object.keys(newBySubject).length
      const achievements = [...(prev.unlockedAchievements || [])]
      const add = (name) => { if (!achievements.includes(name)) achievements.push(name) }
      if (nextCompleted >= 1) add('Перший крок')
      if (stats.accuracy === 100) add('Відмінник')
      if (nextCompleted >= 5) add('Наполегливість')
      if (nextTotalPoints >= 100) add('Майстер знань')
      if (completedDistinct >= 5) add('Дослідник')

      return {
        ...prev,
        totalPoints: nextTotalPoints,
        completed: nextCompleted,
        accuracySum: (prev.accuracySum || 0) + stats.accuracy,
        bySubject: newBySubject,
        history: [{ ...stats, date: new Date().toISOString() }, ...(prev.history || []) ].slice(0, 12),
        unlockedAchievements: achievements,
        activeDays: newActiveDays,
        dailyAnswered: newDailyAnswered,
        perfectLessons: newPerfectLessons,
        totalSeconds: newTotalSeconds,
        hardCorrect: prev.hardCorrect,
        nightAnswers: prev.nightAnswers + (hour >= 22 || hour < 5 ? stats.total : 0),
        dawnAnswers: prev.dawnAnswers + (hour >= 5 && hour < 8 ? stats.total : 0),
        dailyCorrect: newDailyCorrect,
        dailySubjects: newDailySubjects,
        mistakeSessions: newMistakeSessions,
        mistakePerfect: prev.mistakePerfect,
        examLessons: prev.examLessons + (stats.exam ? 1 : 0),
        examPerfect: prev.examPerfect + (stats.accuracy === 100 && stats.exam ? 1 : 0),
      }
    })
  }

  const applyAccent=(accent)=>{
    document.documentElement.style.setProperty('--accent', accent)
  }

  return (
    <div className="app-shell">
      <Header page={page} navigate={navigate} openSettings={()=>setSettingsOpen(true)} openMusic={()=>setMusicOpen(true)} openBackground={()=>setBackgroundOpen(true)} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} progress={progress}/>
      <main className="pt-[72px] md:pl-[230px] min-h-screen">
        {page==='home' && <Home navigate={navigate} progress={progress}/>}
        {page==='subjects' && <Subjects chooseSubject={chooseSubject}/>}
        {page==='theme' && selectedSubject && <ThemePage subject={selectedSubject} selectedTheme={selectedTheme} setSelectedTheme={setSelectedTheme} difficulty={difficulty} setDifficulty={setDifficulty} questionCount={questionCount} setQuestionCount={setQuestionCount} mix={mix} setMix={setMix} exam={exam} setExam={setExam} generating={generating} setGenerating={setGenerating} start={async()=>{setGenerating(true);try{await startLearning({selectedSubject,selectedTheme,difficulty,questionCount,mix,exam,setLearning,navigate})}finally{setGenerating(false)}}}/>}
        {page==='learning' && learning && <LearningPage learning={learning} navigate={navigate} setResult={setResult} completeLesson={completeLesson}/>}
        {page==='results' && result && <ResultsPage result={result} navigate={navigate} repeat={async()=>{await startLearning({selectedSubject:result.subject,selectedTheme:result.theme,difficulty:result.difficulty,questionCount:result.questionCount,mix:result.mix,setLearning,navigate})}} selectedSubject={selectedSubject}/>}
        {page==='chat' && <Chat subject={selectedSubject}/>}
        {page==='notes' && <NotesPage/>}
        {page==='voice' && <VoicePage subject={selectedSubject}/>}
        {page==='progress' && <ProgressPage progress={progress}/>}
      </main>
      {settingsOpen && <SettingsModal close={()=>setSettingsOpen(false)} themeName={themeName} applyTheme={applyTheme} resetTheme={resetTheme}/>}
      {musicOpen && <MusicPlayer close={()=>setMusicOpen(false)} isOpen={musicOpen}/>}
      {backgroundOpen && <BackgroundPicker close={()=>setBackgroundOpen(false)} themeName={themeName} applyTheme={applyTheme}/>}
    </div>
  )
}

function Header({page,navigate,openSettings,openMusic,openBackground,mobileOpen,setMobileOpen,progress}){
  const links=[
    ['home','Головна',BookOpen],['subjects','Предмети',Library],['chat','AI-репетитор',Bot],
    ['notes','Конспекти',FileText],['voice','Voice AI',Mic],['progress','Мій прогрес',Trophy]
  ]
  return <>
    <aside className="premium-sidebar fixed left-0 top-0 hidden md:flex h-screen w-[230px] z-40 flex-col border-r border-zinc-800/80 bg-[#0d0d10]/95 px-4 py-5">
      <button onClick={()=>navigate('home')} className="mb-8 flex items-center gap-2 px-2 text-left">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-violet-600 shadow-[0_0_24px_rgba(139,92,246,.28)]"><GraduationCap size={20}/></div>
        <div><div className="font-bold tracking-tight">Blackboard AI 2.0</div><div className="text-[10px] uppercase tracking-[.18em] text-zinc-500">Student platform</div></div>
      </button>
      <nav className="space-y-1">
        {links.map(([id,label,Icon])=><button key={id} onClick={()=>navigate(id)} className={`sidebar-link flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${page===id?'bg-violet-500/12 text-violet-300':'text-zinc-400 hover:bg-zinc-900 hover:text-white'}`}><Icon size={18}/>{label}</button>)}
      </nav>
      <div className="mt-auto rounded-xl border border-zinc-800 bg-zinc-900/50 p-3">
        <div className="mb-2 flex items-center justify-between text-xs"><span className="text-zinc-400">Ваші бали</span><span className="font-bold text-violet-300"><CountUp value={progress.totalPoints||0}/></span></div>
        <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800"><div className="h-full rounded-full bg-violet-500" style={{width:`${Math.min(100,(progress.totalPoints||0)%100)}%`}}/></div>
      </div>
      <button onClick={openSettings} className="mt-3 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-zinc-400 hover:bg-zinc-900 hover:text-white"><Settings size={18}/>Налаштування</button>
    </aside>
    <header className="premium-topbar fixed left-0 right-0 top-0 z-50 h-[72px] border-b border-zinc-800/80 bg-[#09090b]/90 backdrop-blur-xl md:left-[230px]">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-4 md:px-8">
        <button onClick={()=>navigate('home')} className="flex items-center gap-2 md:hidden"><div className="grid h-9 w-9 place-items-center rounded-xl bg-violet-600"><GraduationCap size={18}/></div><span className="font-bold">Blackboard AI 2.0</span></button>
        <div className="hidden md:block text-sm text-zinc-500">Навчальний простір <span className="ml-2 text-zinc-700">/</span> <span className="ml-2 text-zinc-300">{links.find(x=>x[0]===page)?.[1]||'Навчання'}</span></div>
        <div className="flex items-center gap-2">
          <button onClick={openMusic} className="grid h-10 w-10 place-items-center rounded-lg border border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white" title="Музичний плеєр"><Music size={18}/></button>
          <button onClick={openBackground} className="grid h-10 w-10 place-items-center rounded-lg border border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white" title="Тема фону"><PaletteIcon size={18}/></button>
          <button onClick={openSettings} className="grid h-10 w-10 place-items-center rounded-lg border border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white"><Settings size={18}/></button>
          <button onClick={()=>setMobileOpen(!mobileOpen)} className="grid h-10 w-10 place-items-center rounded-lg border border-zinc-800 md:hidden"><Menu size={20}/></button>
        </div>
      </div>
    </header>
    {mobileOpen && <div className="mobile-menu-enter fixed inset-x-3 top-[64px] z-[60] rounded-xl border border-zinc-800 bg-[#18181b] p-2 shadow-2xl md:hidden">
      {links.map(([id,label,Icon])=><button key={id} onClick={()=>navigate(id)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm ${page===id?'bg-violet-500/15 text-violet-300':'text-zinc-300'}`}><Icon size={18}/>{label}</button>)}
    </div>}
  </>
}

function Home({navigate,progress}){
  const popular=subjects.slice(0,6)
  return <div className="home-page fade-in mx-auto max-w-[1200px] px-4 pb-16 pt-8 md:px-8 md:pt-12">
    <section className="hero-saas grid min-h-[390px] items-center gap-8 overflow-hidden rounded-3xl border border-zinc-800/80 bg-gradient-to-br from-theme-bg via-zinc-900/80 to-theme-bg px-6 py-10 md:grid-cols-[1.15fr_.85fr] md:px-12">
      <div className="hero-atmosphere hidden md:block" aria-hidden="true">
        <span className="hero-orbit hero-orbit-one"/>
        <span className="hero-orbit hero-orbit-two"/>
        <span className="hero-node hero-node-one"/>
        <span className="hero-node hero-node-two"/>
        <span className="hero-node hero-node-three"/>
      </div>
      <div className="md:col-span-1">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-theme-accent/20 bg-theme-accent/10 px-3 py-1.5 text-sm text-theme-accent"><Sparkles size={14}/>Персональний AI-наставник</div>
        <h1 className="mt-4 max-w-xl text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl text-white">Навчайся розумніше з <span className="text-theme-accent">AI</span></h1>
        <p className="mt-5 max-w-lg text-base leading-7 text-zinc-200 md:text-lg">Твій персональний помічник у світі знань. Розбирай складні теми та перевіряй себе у власному темпі.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button onClick={()=>navigate('subjects')} className="flex h-12 items-center gap-2 rounded-xl bg-theme-accent px-5 font-semibold shadow-[0_10px_30px_rgba(var(--accent-rgb),.18)] hover:hover:bg-theme-accent/90">Почати навчання</button>
          <button onClick={()=>navigate('chat')} className="flex h-12 items-center gap-2 rounded-xl border border-zinc-700 px-5 font-semibold text-zinc-300 hover:border-theme-accent/60 hover:bg-zinc-900">Запитати AI</button>
        </div>
      </div>
      <div className="md:col-span-1 relative mx-auto h-[280px] w-full max-w-[390px]">
        <div className="hero-illustration-glow absolute inset-8 rounded-full bg-theme-accent/10 blur-3xl"/>
        <div className="hero-illustration-card absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rotate-6 rounded-[2rem] border border-zinc-900 bg-zinc-900/80 p-5 shadow-2xl">
          <div className="h-full rounded-xl border border-zinc-800 bg-[#111114] p-4">
            <div className="mb-4 flex items-center gap-2"><div className="hero-illustration-dot h-2 w-2 rounded-full bg-theme-accent"/><div className="h-2 w-24 rounded-full bg-zinc-700"/></div>
            <div className="space-y-3"><div className="hero-illustration-line h-2.5 rounded-full bg-zinc-800"/><div className="hero-illustration-line h-2.5 w-4/5 rounded-full bg-zinc-800"/><div className="hero-illustration-line h-2.5 w-3/5 rounded-full bg-zinc-800"/></div>
            <div className="mt-7 grid grid-cols-2 gap-2"><div className="hero-illustration-mini h-14 rounded-lg border border-zinc-800 bg-zinc-900"/><div className="hero-illustration-mini h-14 rounded-lg border border-theme-accent/30 bg-theme-accent/10"/></div>
          </div>
        </div>
        <div className="hero-float-badge hero-float-badge-top absolute right-3 top-10 rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs shadow-xl"><span className="text-theme-accent">+10</span> балів</div>
        <div className="hero-float-badge hero-float-badge-bottom absolute bottom-7 left-6 flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs shadow-xl"><Target size={15} className="text-emerald-400"/>Точність 100%</div>
      </div>
    </section>

    <section className="daily-quests mt-12 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5">
      <div className="mb-5 flex items-center justify-between"><div><p className="flex items-center gap-1 text-xs text-theme-accent"><Flame size={14}/>Щоденні завдання</p><h2 className="mt-1 text-lg font-semibold">Цілі на сьогодні</h2></div><span className="text-xs text-zinc-500">оновлення щодня</span></div>
      <div className="grid gap-3 md:grid-cols-3">{[
        ['answer','Дати 5 правильних відповідей',Math.min(progress.completed?5:0,5),5,20],
        ['lesson','Завершити 1 заняття',Math.min(progress.completed||0,1),1,30],
        ['subject','Працювати з 2 предметами',Math.min(Object.keys(progress.bySubject||{}).length,2),2,25],
      ].map(([id,title,value,target,reward])=><div key={id} className="quest-card rounded-xl border border-zinc-800 bg-zinc-950/40 p-4"><div className="flex items-center justify-between text-sm"><span>{title}</span><span className="text-xs text-violet-300">+{reward}</span></div><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-zinc-800"><div className="h-full rounded-full bg-violet-500" style={{width:`${Math.round(value/target*100)}%`}}/></div><div className="mt-2 text-xs text-zinc-500">{value}/{target}</div></div>)}</div>
    </section>

    <section className="mt-12">
      <div className="mb-5 flex items-end justify-between"><div><p className="text-xs uppercase tracking-[.18em] text-violet-400">Навчальні напрями</p><h2 className="mt-2 text-2xl font-bold">Популярні предмети</h2></div><button onClick={()=>navigate('subjects')} className="hidden text-sm text-zinc-400 hover:text-white sm:block">Усі предмети →</button></div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {popular.map((subject)=>{const Icon=icons[subject.icon];return <button key={subject.id} onClick={()=>navigate('subjects')} className="subject-card card-hover flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-left"><div className="subject-card-icon grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-theme-accent/10 text-theme-accent"><Icon size={23}/></div><div><h3 className="font-semibold">{subject.name}</h3><p className="mt-1 line-clamp-1 text-xs text-zinc-500">{subject.description}</p></div><ChevronRight size={17} className="subject-card-arrow ml-auto shrink-0 text-zinc-600"/></button>})}
      </div>
    </section>
    <section className="mt-12 grid gap-3 md:grid-cols-3">
      {[['Персональний темп','Навчайся тоді, коли тобі зручно.',Clock3],['Розумні пояснення','Отримуй зрозумілі приклади від AI.',Bot],['Відстеження прогресу','Бач прогрес і розвивай сильні сторони.',Trophy]].map(([title,text,Icon])=><div key={title} className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5"><Icon size={22} className="mb-4 text-theme-accent"/><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-zinc-500">{text}</p></div>)}
    </section>
  </div>
}

function Subjects({chooseSubject}){
  const [search,setSearch]=useState('')
  const [filter,setFilter]=useState('Усі')
  const categories={Усі:subjects,Точні:subjects.filter(s=>['math','physics','chemistry','informatics','astronomy'].includes(s.id)),Гуманітарні:subjects.filter(s=>['history','language','literature','world','foreign','civics'].includes(s.id)),Природничі:subjects.filter(s=>['biology','geography','astronomy','chemistry','physics'].includes(s.id)),Мови:subjects.filter(s=>['language','english','literature','foreign'].includes(s.id))}
  const filtered=categories[filter].filter(s=>s.name.toLowerCase().includes(search.toLowerCase()))
  return <div className="subjects-page fade-in mx-auto max-w-[1200px] px-4 pb-16 pt-8 md:px-8 md:pt-10">
    <div className="mb-7"><p className="text-xs uppercase tracking-[.18em] text-theme-accent">Каталог знань</p><h1 className="mt-2 text-3xl font-bold md:text-4xl">Оберіть предмет</h1><p className="mt-2 text-zinc-500">14 навчальних напрямів за шкільною програмою</p></div>
    <div className="mb-6 flex flex-col gap-3 sm:flex-row">
      <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Пошук предмета..." className="h-12 w-full rounded-xl border border-zinc-800 bg-zinc-900/60 pl-10 pr-4 outline-none placeholder:text-zinc-600 focus:border-violet-500/60"/></div>
      <div className="flex gap-2 overflow-x-auto pb-1">{Object.keys(categories).map(c=> <button key={c} onClick={()=>setFilter(c)} className={`h-12 shrink-0 rounded-xl border px-4 text-sm ${filter===c?'border-theme-accent/40 bg-theme-accent/15 text-theme-accent':'border-zinc-800 text-zinc-400 hover:border-zinc-600'}`}>{c}</button>)}</div>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {filtered.map(subject=>{const Icon=icons[subject.icon];return <article key={subject.id} className="subject-catalog-card card-hover flex min-h-[210px] flex-col rounded-2xl border border-zinc-800 bg-zinc-900/55 p-5"><div className="mb-5 flex items-start justify-between"><div className="subject-card-icon grid h-11 w-11 place-items-center rounded-xl bg-theme-accent/10 text-theme-accent"><Icon size={22}/></div><span className="rounded-full border border-zinc-800 px-2 py-1 text-[10px] text-zinc-500">{subject.themes.length} теми</span></div><h2 className="font-bold">{subject.name}</h2><p className="mt-2 flex-1 text-sm leading-6 text-zinc-500">{subject.description}</p><button onClick={()=>chooseSubject(subject)} className="mt-4 flex h-10 items-center justify-between rounded-lg border border-zinc-700 px-3 text-sm text-zinc-300 hover:border-theme-accent/50 hover:bg-theme-accent/10">Обрати<ChevronRight size={16}/></button></article>})}
    </div>
  </div>
}

function ThemePage({subject,selectedTheme,setSelectedTheme,difficulty,setDifficulty,questionCount,setQuestionCount,mix,setMix,exam,setExam,generating,setGenerating,start}){
  const Icon=icons[subject.icon]
  const [customTopic,setCustomTopic]=useState('')
  const btnClass=generating?'mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-zinc-800 text-zinc-500 cursor-not-allowed':'mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-theme-accent font-semibold hover:bg-theme-accent/90'
  return <div className="theme-page fade-in mx-auto max-w-[1100px] px-4 pb-16 pt-8 md:px-8 md:pt-10">
    <button onClick={()=>history.back()} className="mb-6 text-sm text-zinc-500 hover:text-white">← Назад до предметів</button>
    <div className="mb-8 flex items-center gap-4"><div className="grid h-14 w-14 place-items-center rounded-2xl bg-violet-500/10 text-violet-400"><Icon size={27}/></div><div><p className="text-xs text-zinc-500">Предмет</p><h1 className="text-3xl font-bold">{subject.name}</h1></div></div>
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <section><h2 className="mb-4 text-lg font-semibold">Навчальні теми</h2>
        <div className="mb-4 flex gap-2"><input value={customTopic} onChange={e=>setCustomTopic(e.target.value)} onKeyDown={e=>e.key==='Enter'&&customTopic.trim()&&setSelectedTheme({name:customTopic.trim(),description:'Власна тема для навчання.',material:`Працюємо з темою «${customTopic.trim()}». Розділи її на означення, приклад і перевірку знань.`,concepts:[subject.name,'означення','приклад','перевірка'],example:'Спочатку сформулюй правило, потім розв’яжи простий приклад.'})} placeholder="Власна тема або запит..." className="h-11 flex-1 rounded-xl border border-zinc-800 bg-zinc-900/60 px-3 text-sm outline-none focus:border-violet-500/60"/><button onClick={()=>customTopic.trim()&&setSelectedTheme({name:customTopic.trim(),description:'Власна тема для навчання.',material:`Працюємо з темою «${customTopic.trim()}». Розділи її на означення, приклад і перевірку знань.`,concepts:[subject.name,'означення','приклад','перевірка'],example:'Спочатку сформулюй правило, потім розв’яжи простий приклад.'})} className="h-11 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 text-sm text-violet-300">Додати</button></div>
        <div className="space-y-3">{subject.themes.map(theme=><button key={theme.name} onClick={()=>{setSelectedTheme(theme);setMix(false)}} className={`w-full rounded-xl border p-5 text-left transition ${selectedTheme?.name===theme.name&&!mix?'border-theme-accent/50 bg-theme-accent/[.08]':'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'}`}><div className="flex items-start justify-between gap-3"><div><h3 className="font-semibold">{theme.name}</h3><p className="mt-2 text-sm leading-6 text-zinc-500">{theme.description}</p></div><div className={`mt-1 h-5 w-5 shrink-0 rounded-full border ${selectedTheme?.name===theme.name&&!mix?'border-theme-accent bg-theme-accent':'border-zinc-600'}`}/></div></button>)}
        <button onClick={()=>setMix(true)} className={`mt-3 w-full rounded-xl border p-5 text-left ${mix?'border-theme-accent/50 bg-theme-accent/[.08]':'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'}`}><div className="flex items-start gap-3"><Zap size={20} className="mt-0.5 text-theme-accent"/><div><h3 className="font-semibold">Навчальний мікс</h3><p className="mt-2 text-sm leading-6 text-zinc-500">Перемішані теми предмета для комплексного повторення.</p></div></div></button></div></section>
      <aside className="h-fit rounded-2xl border border-zinc-800 bg-zinc-900/55 p-5">
        <h2 className="mb-5 font-semibold">Параметри заняття</h2>
        <div><p className="mb-2 text-xs text-zinc-500">Рівень складності</p><div className="grid grid-cols-3 gap-2">{['Легкий','Середній','Складний'].map(level=><button key={level} onClick={()=>setDifficulty(level)} className={`rounded-lg border py-2.5 text-xs ${difficulty===level?'border-theme-accent/40 bg-theme-accent/15 text-theme-accent':'border-zinc-800 text-zinc-400'}`}>{level}</button>)}</div></div>
        <div className="mt-5"><p className="mb-2 text-xs text-zinc-500">Кількість запитань</p><div className="grid grid-cols-4 gap-2">{[5,10,15,20].map(count=><button key={count} onClick={()=>setQuestionCount(count)} className={`rounded-lg border py-2.5 text-xs ${questionCount===count?'border-theme-accent/40 bg-theme-accent/15 text-theme-accent':'border-zinc-800 text-zinc-400'}`}>{count}</button>)}</div></div>
        <button onClick={()=>setExam(!exam)} className={`mt-5 flex w-full items-center justify-between rounded-xl border p-3 text-sm ${exam?'border-red-500/40 bg-red-500/[.08] text-red-300':'border-zinc-800 text-zinc-400'}`}><span className="flex items-center gap-2"><Timer size={16}/>Екзаменаційний режим</span><span className={`h-5 w-9 rounded-full p-0.5 ${exam?'bg-red-500':'bg-zinc-700'}`}><span className={`block h-4 w-4 rounded-full bg-white transition ${exam?'translate-x-4':'translate-x-0'}`}/></span></button>
        <button onClick={start} className={btnClass} disabled={generating}><Play size={17} fill="currentColor"/>{generating?'Генеруємо...':'Розпочати навчання'}</button>
      </aside>
    </div>
  </div>
}

function getApiConfig(){
  const key=localStorage.getItem('openrouter-key')||''
  const model=localStorage.getItem('openrouter-model')||'openrouter/free'
  return {key,model}
}

async function generateQuestionsAI({subject,theme,difficulty,count,key,model}){
  const difficultyDescriptions={
    'Легкий':'базові знання, прості запитання, зрозумілі формулювання, перевірка основних понять',
    'Середній':'розуміння матеріалу, застосування знань на практиці, завдання requiring аналізу та логічного мислення',
    'Складний':'поглиблене розуміння матеріалу, складні логічні завдання, аналіз інформації, нестандартні ситуації'
  }
  const diffDesc=difficultyDescriptions[difficulty]||difficultyDescriptions['Середній']

  const prompt=`Згенеруй рівно ${count} унікальних запитань для опитування з предмета "${subject.name}", тема: "${theme.name}", рівень складності: "${difficulty}".\nМатеріал теми: ${theme.material}\nКлючові поняття: ${theme.concepts.join(', ')}\nПриклад: ${theme.example}\n\nВимоги до складності ("${difficulty}"): ${diffDesc}.\n\nФормат відповіді: валідний JSON масив без додаткового тексту.\nКожен елемент: ["текст запитання", ["варіант1","варіант2","варіант3","варіант4"], "правильна відповідь", "пояснення"]\nУсі варіанти повинні бути різними. Запитання не повинні повторюватись.\nМова: українська. Поверни тільки JSON масив з рівно ${count} елементами.`
  const r=await fetch('https://openrouter.ai/api/v1/chat/completions',{
    method:'POST',
    headers:{'Content-Type':'application/json',Authorization:`Bearer ${key}`},
    body:JSON.stringify({model,messages:[{role:'user',content:prompt}],temperature:0.7})
  })
  if(!r.ok) throw new Error('API status '+r.status)
  const data=await r.json()
  const content=data.choices?.[0]?.message?.content||''
  const jsonStart=content.indexOf('[')
  const jsonEnd=content.lastIndexOf(']')
  if(jsonStart<0||jsonEnd<0) throw new Error('No JSON in response')
  const parsed=JSON.parse(content.slice(jsonStart,jsonEnd+1))
  if(!Array.isArray(parsed)) throw new Error('Response is not an array')
  const validQuestions=parsed.filter(q=>{
    return Array.isArray(q)&&q.length===4&&typeof q[0]==='string'&&q[0].trim().length>0&&Array.isArray(q[1])&&q[1].length===4&&typeof q[2]==='string'&&q[2].trim().length>0&&typeof q[3]==='string'&&q[3].trim().length>0
  })
  if(validQuestions.length===0) throw new Error('No valid questions in response')
  if(validQuestions.length<count) throw new Error(`Only ${validQuestions.length} valid questions, need ${count}`)
  return validQuestions.slice(0,count)
}

function shuffleBank(bank){
  return [...bank].sort(()=>Math.random()-0.5)
}

function deduplicateQuestions(questions){
  const seen=new Set()
  return questions.filter(q=>{
    const key=String(q[0]||'').toLowerCase().trim()
    if(!key||seen.has(key))return false
    seen.add(key)
    return true
  })
}

async function startLearning({selectedSubject,selectedTheme,difficulty,questionCount,mix,exam=false,setLearning,navigate}){
  const bank=questionBank[selectedSubject.id]||questionBank.math
  const theme=selectedTheme||{name:'Навчальна тема',description:'',material:'',concepts:[],example:''}
  let selected=null
  const {key,model}=getApiConfig()
  const maxRetries=2

  if(key.trim()){
    for(let attempt=0; attempt<maxRetries; attempt++){
      try{
        const generated=await generateQuestionsAI({subject:selectedSubject,theme,difficulty,count:questionCount,key,model})
        if(Array.isArray(generated)&&generated.length>0){
          selected=deduplicateQuestions(generated)
          if(selected.length>=questionCount){
            selected=selected.slice(0,questionCount)
            break
          }
        }
      }catch{
        // repeat attempt
      }
    }
  }

  if(!selected||selected.length===0){
    selected=shuffleBank(bank).slice(0,questionCount)
  }

  const usedTexts=new Set(selected.map(q=>String(q[0]||'').toLowerCase().trim()))
  while(selected.length<questionCount){
    const extra=shuffleBank(bank).filter(q=>{
      const k=String(q[0]||'').toLowerCase().trim()
      return k&&!usedTexts.has(k)
    }).slice(0,questionCount-selected.length)
    if(extra.length===0) break
    extra.forEach(q=>{const k=String(q[0]||'').toLowerCase().trim();usedTexts.add(k)})
    selected.push(...extra)
  }
  selected=selected.slice(0,questionCount)

  if(selected.length===0){
    selected=shuffleBank(bank).slice(0,Math.min(questionCount,bank.length))
  }

  setLearning({subject:selectedSubject,theme:mix?{name:'Навчальний мікс',description:'Комбіноване повторення тем предмета.',material:theme.material,concepts:theme.concepts,example:theme.example}:theme,difficulty,questionCount:questionCount,mix,exam,questions:selected})
  navigate('learning')
}

function LearningPage({learning,navigate,setResult,completeLesson}){
  const [index,setIndex]=useState(0); const [selected,setSelected]=useState(null); const [points,setPoints]=useState(0); const [seconds,setSeconds]=useState(0)
  const [calculatorOpen,setCalculatorOpen]=useState(false)
  const [examSeconds,setExamSeconds]=useState(learning.questionCount*60)
  useEffect(()=>{const id=setInterval(()=>setSeconds(s=>s+1),1000);return()=>clearInterval(id)},[])
  useEffect(()=>{if(!learning.exam)return;const id=setInterval(()=>setExamSeconds(s=>Math.max(0,s-1)),1000);return()=>clearInterval(id)},[learning.exam])
  const q=learning.questions[index]
  const answered=selected!==null
  const choose=(answer)=>{if(answered)return;setSelected(answer);if(answer===q[2])setPoints(p=>p+10)}
  const next=()=>{
    if(index+1>=learning.questions.length){
      const correctAnswers=Math.round(points/10)
      const accuracy=Math.round(correctAnswers/learning.questions.length*100)
      const result={subject:learning.subject,theme:learning.theme,difficulty:learning.difficulty,questionCount:learning.questionCount,mix:learning.mix,total:learning.questions.length,correct:correctAnswers,accuracy,points:correctAnswers*10}
      completeLesson({subjectId:learning.subject.id,subjectName:learning.subject.name,accuracy,points:correctAnswers*10})
      setResult(result); navigate('results')
    }else{setIndex(i=>i+1);setSelected(null)}
  }
  const time=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`
  const progress=((index+(answered?1:0))/learning.questions.length)*100
  
  const renderAnswer=(answer,i)=>{
    const isCorrect=answered&&answer===q[2]
    const isWrong=answered&&answer===selected&&answer!==q[2]
    const style=isCorrect?'border-emerald-500/70 bg-emerald-500/10':isWrong?'border-red-500/70 bg-red-500/10':'border-zinc-800 bg-zinc-950/50 hover:border-zinc-600'
    const letter=String.fromCharCode(65+i)
    const badge=isCorrect?<Check size={17} className="ml-auto text-emerald-400"/>:null
    return <button key={answer} disabled={answered} onClick={()=>choose(answer)} className={`flex min-h-[52px] w-full items-center gap-3 rounded-xl border px-4 text-left text-sm transition ${style}`}><span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border text-xs ${isCorrect?'border-emerald-500 text-emerald-400':isWrong?'border-red-500 text-red-400':'border-zinc-700 text-zinc-500'}`}>{letter}</span><span>{answer}</span>{badge}</button>
  }
  return <div className="learning-page fade-in mx-auto max-w-[1120px] px-4 pb-10 pt-7 md:px-8">
    {calculatorOpen&&<SimpleCalculator close={()=>setCalculatorOpen(false)}/>}
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs text-violet-400">{learning.subject.name}</p><h1 className="mt-1 text-xl font-bold md:text-2xl">{learning.theme.name}</h1></div><div className="flex gap-2"><div className="flex h-10 items-center gap-2 rounded-lg border border-zinc-800 px-3 text-sm text-zinc-400"><Clock3 size={16}/>{learning.exam?`${String(Math.floor(examSeconds/60)).padStart(2,'0')}:${String(examSeconds%60).padStart(2,'0')}`:time}</div>{['math','physics'].includes(learning.subject.id)&&<button onClick={()=>setCalculatorOpen(!calculatorOpen)} className="grid h-10 w-10 place-items-center rounded-lg border border-zinc-800 text-zinc-400 hover:border-violet-500/50" title="Калькулятор"><CalculatorIcon size={17}/></button>}<div className="flex h-10 items-center gap-2 rounded-lg border border-zinc-800 px-3 text-sm"><Award size={16} className="text-violet-400"/><span>{points}</span></div></div></div>
    <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-zinc-800"><div className="h-full rounded-full bg-violet-500 transition-all" style={{width:`${progress}%`}}/></div>
    <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
      <aside className="h-fit rounded-2xl border border-zinc-800 bg-zinc-900/55 p-5"><div className="mb-4 flex items-center gap-2 text-violet-400"><BookOpen size={18}/><h2 className="text-sm font-semibold text-white">Навчальний матеріал</h2></div><p className="text-sm leading-6 text-zinc-400">{learning.theme.material}</p><h3 className="mt-5 text-xs uppercase tracking-wider text-zinc-500">Основні поняття</h3><div className="mt-2 flex flex-wrap gap-2">{learning.theme.concepts.map(c=><span key={c} className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-1 text-xs text-zinc-400">{c}</span>)}</div><h3 className="mt-5 text-xs uppercase tracking-wider text-zinc-500">Приклад</h3><p className="mt-2 rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-sm leading-6 text-zinc-400">{learning.theme.example}</p></aside>
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/55 p-5 md:p-7">
        <div className="mb-5 flex items-center justify-between"><span className="text-xs text-zinc-500">Запитання {index+1} з {learning.questions.length}</span><span className="rounded-full border border-zinc-800 px-2 py-1 text-[10px] text-zinc-500">{learning.difficulty}</span></div>
        <h2 className="text-lg font-bold leading-7 md:text-xl">{q[0]}</h2>
        <div className="mt-6 space-y-3">{q[1].map((answer,i)=>renderAnswer(answer,i))}</div>
        {answered&&<div className={`mt-5 rounded-xl border p-4 ${selected===q[2]?'border-emerald-500/20 bg-emerald-500/[.07]':'border-violet-500/20 bg-violet-500/[.07]'}`}><div className="flex items-center gap-2 text-sm font-semibold">{selected===q[2]?<><Check size={17} className="text-emerald-400"/>Правильно!</>:<><AlertCircle size={17} className="text-violet-400"/>Пояснення AI-наставника</>}</div><p className="mt-2 text-sm leading-6 text-zinc-400">{q[3]}</p><button onClick={next} className="mt-4 flex h-11 items-center gap-2 rounded-lg bg-violet-600 px-4 text-sm font-semibold hover:bg-violet-500">{index+1===learning.questions.length?'Показати результат':'Наступне запитання'}<ChevronRight size={16}/></button></div>}
      </section>
    </div>
  </div>
}

function ResultsPage({result,navigate,repeat,selectedSubject}){
  const level=result.accuracy>=90?'Високий':result.accuracy>=60?'Середній':'Потребує повторення'
  return <div className="results-page fade-in mx-auto max-w-[760px] px-4 pb-16 pt-10 md:px-8">
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900/55 p-6 text-center md:p-10">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-violet-500/15 text-violet-400"><Trophy size={32}/></div>
      <p className="mt-5 text-xs uppercase tracking-[.18em] text-violet-400">Заняття завершено</p>
      <h1 className="mt-2 text-3xl font-bold">{result.subject.name}</h1><p className="mt-2 text-zinc-500">{result.theme.name}</p>
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">{[['Запитань',result.total],['Правильних',result.correct],['Точність',`${result.accuracy}%`],['Бали',`+${result.points}`]].map(([label,value])=><div key={label} className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4"><div className="text-xl font-bold text-white">{value}</div><div className="mt-1 text-xs text-zinc-500">{label}</div></div>)}</div>
      <div className="mt-5 rounded-xl border border-zinc-800 p-4 text-left"><div className="flex items-center justify-between"><span className="text-sm text-zinc-400">Рівень засвоєння</span><span className="text-sm font-semibold text-violet-300">{level}</span></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-800"><div className="h-full rounded-full bg-violet-500" style={{width:`${result.accuracy}%`}}/></div><p className="mt-3 text-sm leading-6 text-zinc-500">{result.accuracy>=80?'Чудовий результат! Повторіть один складний приклад і переходьте до нової теми.':'Рекомендуємо переглянути основні поняття теми та пройти заняття ще раз.'}</p></div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center"><button onClick={repeat} className="flex h-11 items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 text-sm font-semibold hover:bg-violet-500"><RotateCcw size={16}/>Пройти ще раз</button><button onClick={()=>navigate('subjects')} className="h-11 rounded-lg border border-zinc-700 px-4 text-sm hover:border-zinc-500">Обрати іншу тему</button><button onClick={()=>navigate('home')} className="h-11 rounded-lg px-4 text-sm text-zinc-400 hover:text-white">Повернутися на головну</button></div>
    </div>
  </div>
}

function offlineReply(text,subject){
  const lower=text.toLowerCase()
  if(lower.includes('помил')||lower.includes('неправиль')) return `Розберемо помилку крок за кроком: спочатку перевір правильне означення, потім підстав дані в формулу або алгоритм та порівняй проміжні кроки. У темі «${subject?.name||'навчальний предмет'}» найважливіше не запам’ятати відповідь, а зрозуміти ланцюжок міркування.`
  if(lower.includes('приклад')||lower.includes('завдан')) return `Спробуй такий приклад з предмета «${subject?.name||'навчання'}»: ${subject?.themes[0].example||'визнач умову задачі, виділи дані та обери правило.'} Спочатку запиши дано, потім потрібну величину й поясни кожен крок.`
  return `Звісно. Щодо теми «${subject?.name||'Навчання'}»: розділимо складне поняття на три кроки — 1) прочитай означення, 2) розглянь приклад, 3) перевір себе коротким завданням. Спробуй сформулювати, що саме залишилося незрозумілим.`
}

function Chat({subject}){
  const [messages,setMessages]=useState([{role:'assistant',text:'Привіт! Я твій AI-репетитор. Обери складну тему або надішли задачу — розберемо її разом простими словами.'}])
  const [text,setText]=useState(''); const [loading,setLoading]=useState(false)
  const send=async()=>{
    if(!text.trim())return
    const userText=text.trim(); setMessages(m=>[...m,{role:'user',text:userText}]);setText('');setLoading(true)
    const lower=userText.toLowerCase()
    let reply=''
    const patterns=[
      ['привіт','хай','Привіт! Я твій AI-репетитор. Я можу допомогти розібратися у темі, викладати матеріали та розв\'язувати задачки. Що вас цікавить?'],
      ['дякую','thanks','Будь ласка! Я з радістю допоможу ще з якимись питаннями з теми '+(subject?.name||'навчання')+'.'],
      ['помил','неправиль','Розберемо помилку: спочатку перевір правильне означення, потім підстав дані в формулу або алгоритм. У темі '+(subject?.name||'навчання')+' важливо зрозуміти ланцюжок міркування, а не просто запам\'ятати відповідь.'],
      ['приклад','завдан','Спробуй такий приклад: визнач умову задачі, виділи дані та оберіть правило. Спочатку запиши дано, потім потрібну величину й поясни кожен крок.'],
      ['фізика','математика','У темі '+(subject?.name||'навчання')+' можемо розглянути відповідні принципи. Що саме вас цікавить — теоретичні принципи, приклади або розв\'язання задач?'],
    ]
    for(const [k1,k2,txt] of patterns){if(lower.includes(k1)||lower.includes(k2)){reply=txt;break}}
    if(!reply)reply='Чудово! У темі '+(subject?.name||'навчання')+' розберемо це разом. Можемо сформулювати проблему простішими словами або я дам подсказку для розв\'язання. Що саме вас цікавить?'
    await new Promise(r=>setTimeout(r,300))
    setMessages(m=>[...m,{role:'assistant',text:reply}]);setLoading(false)
  }
  return <div className="chat-page fade-in mx-auto flex h-[calc(100vh-72px)] max-w-[1000px] flex-col px-4 pb-4 pt-5 md:px-8">
    <div className="mb-4 flex items-center justify-between"><div><p className="text-xs text-violet-400">AI-наставник</p><h1 className="mt-1 text-2xl font-bold">Розберемо разом</h1></div>{subject&&<span className="rounded-full border border-zinc-800 px-3 py-1.5 text-xs text-zinc-400">{subject.name}</span>}</div>
    <div className="flex-1 overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4 md:p-6">{messages.map((m,i)=><div key={i} className={`mb-4 flex ${m.role==='user'?'justify-end':'justify-start'}`}><div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${m.role==='user'?'bg-violet-600 text-white':'border border-zinc-800 bg-zinc-950 text-zinc-300'}`}>{m.text}</div></div>)}{loading&&<div className="ai-thinking flex gap-1 rounded-2xl border border-zinc-800 bg-zinc-950 p-3 text-zinc-500"><span>•</span><span>•</span><span>•</span></div>}</div>
    <div className="mt-3 flex gap-2"><input value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>e.key==='Enter'&&!e.shiftKey&&send()} placeholder="Запитання або текст задачі..." className="h-12 flex-1 rounded-xl border border-zinc-800 bg-zinc-900 px-4 outline-none focus:border-violet-500/60"/><button onClick={send} disabled={loading} className="grid h-12 w-12 place-items-center rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50"><Send size={18}/></button></div>
  </div>
}

const achievementData=[
  ['Перший крок','Перше завершене заняття',Award],['Відмінник','100% правильних відповідей',Crown],['Наполегливість','5 завершених занять',Target],['Майстер знань','100 набраних балів',Trophy],['Дослідник','Заняття з 5 предметів',Compass]
]

function CountUp({value,suffix=''}) {
  const [shown,setShown]=useState(0)
  useEffect(()=>{
    const target=Number(value)||0
    if(target===0)return
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if(reduced){
      const frame=requestAnimationFrame(()=>setShown(target))
      return()=>cancelAnimationFrame(frame)
    }
    const duration=650
    const started=performance.now()
    let frame
    const tick=(now)=>{
      const progress=Math.min((now-started)/duration,1)
      const eased=1-Math.pow(1-progress,3);
      setShown(Math.round(target*eased));
      if(progress<1)frame=requestAnimationFrame(tick)
    }
    frame=requestAnimationFrame(tick)
    return()=>cancelAnimationFrame(frame)
  },[value])
  return <span>{shown}{suffix}</span>
}

function ProgressPage({progress}){
  const average=progress.completed?Math.round((progress.accuracySum||0)/progress.completed):0
  const streak = progress.activeDays.length > 0 ? (() => { const dayKey = new Date().toISOString().split('T')[0]; let cursor = dayKey; let count = 0; while (progress.activeDays.includes(cursor)) { count++; cursor = new Date(new Date(cursor).getTime() - 86400000).toISOString().split('T')[0]; } return count; })() : 0
  return <div className="progress-page fade-in mx-auto max-w-[1100px] px-4 pb-16 pt-8 md:px-8 md:pt-10"><div className="mb-7"><p className="text-xs uppercase tracking-[.18em] text-violet-400">Аналітика</p><h1 className="mt-2 text-3xl font-bold">Мій прогрес</h1></div>
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[
      ['Накопичено балів',<CountUp key="points" value={progress.totalPoints||0}/>,Trophy],
      ['Завершено занять',<CountUp key="completed" value={progress.completed||0}/>,GraduationCap],
      ['Середня точність',<CountUp key="average" value={average} suffix="%"/>,Target],
      ['Досягнення',<CountUp key="achievements" value={(progress.unlockedAchievements||[]).length}/>,Award],
      ['Стрика днів', <CountUp key="streak" value={streak}/>,Calendar],
    ].map(([label,value,Icon])=><div key={label} className="stat-card rounded-2xl border border-zinc-800 bg-zinc-900/55 p-4 md:p-5"><Icon size={20} className="mb-4 text-violet-400"/><div className="text-2xl font-bold">{value}</div><div className="mt-1 text-xs text-zinc-500">{label}</div></div>)}</div>
    <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_330px]"><section className="rounded-2xl border border-zinc-800 bg-zinc-900/55 p-5"><h2 className="mb-5 font-semibold">Прогрес за предметами</h2><div className="space-y-4">{subjects.map(subject=>{const stat=progress.bySubject?.[subject.id];const Icon=icons[subject.icon];return stat?<div key={subject.id} className="grid grid-cols-[40px_1fr_auto] items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-lg bg-violet-500/10 text-violet-400"><Icon size={18}/></div><div><div className="mb-2 flex justify-between text-sm"><span>{subject.name}</span><span className="text-zinc-500">{stat?.accuracy?.toFixed(0)||'0'}%</span></div><div className="h-1.5 overflow-hidden rounded-full bg-zinc-800"><div className="h-full bg-violet-500" style={{width:`${stat?.accuracy?.toFixed(0)||0}%`}}/></div></div><span className="text-xs text-zinc-500">{stat?.completed||0} зан.</span></div>:null})}{!Object.keys(progress.bySubject||{}).length&&<div className="py-8 text-center text-sm text-zinc-500">Пройдіть перше заняття, щоб побачити прогрес.</div>}</div></section>
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900/55 p-5"><h2 className="mb-5 font-semibold">Досягнення</h2><div className="space-y-3">{achievementData.map(([name,desc,Icon])=>{const got=(progress.unlockedAchievements||[]).includes(name);return <div key={name} className={`flex items-center gap-3 rounded-xl border p-3 ${got?'border-violet-500/30 bg-violet-500/[.08]':'border-zinc-800 opacity-50'}`}><div className="grid h-9 w-9 place-items-center rounded-lg bg-zinc-800"><Icon size={17} className={got?'text-violet-400':'text-zinc-500'}/></div><div><div className="text-sm font-semibold">{name}</div><div className="mt-0.5 text-xs text-zinc-500">{desc}</div></div>{got&&<Check size={16} className="ml-auto text-emerald-400"/>}</div>})}</div></section></div>
    <section className="mt-5 rounded-2xl border border-zinc-800 bg-zinc-900/55 p-5"><h2 className="mb-5 font-semibold">Останні заняття</h2>{progress.history?.length?<div className="space-y-2">{progress.history.slice(0,6).map((h,i)=><div key={i} className="flex items-center gap-3 rounded-xl border border-zinc-800/70 px-3 py-3"><div className="grid h-9 w-9 place-items-center rounded-lg bg-zinc-800 text-violet-400"><BookOpen size={16}/></div><div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">{h.subjectName||h.subjectId}</div><div className="mt-1 text-xs text-zinc-500">{h.theme?.name||'Навчання'} · {new Date(h.date).toLocaleDateString('uk-UA')}</div></div><div className="text-right"><div className="text-sm font-semibold">{h.accuracy}%</div><div className="text-xs text-zinc-500">+{h.points}</div></div></div>)}</div>:<div className="py-8 text-center text-sm text-zinc-500">Історія занять порожня.</div>}</section>
  </div>
}

function SimpleCalculator({close}) {
  const [expression,setExpression]=useState('')
  const [result,setResult]=useState('')
  const append=(value)=>{setExpression(v=>v+value);setResult('')}
  const calculate=()=>{
    if(!/^[-+*/().\d\s]+$/.test(expression)) { setResult('Помилка'); return }
    try { setResult(String(Function(`"use strict"; return (${expression.replaceAll('×','*').replaceAll('÷','/')})`)())) }
    catch { setResult('Помилка') }
  }
  return <div className="fixed bottom-5 right-5 z-[70] w-[280px] rounded-2xl border border-zinc-800 bg-[#18181b] p-4 shadow-2xl">
    <div className="mb-3 flex items-center justify-between"><span className="text-sm font-semibold">Калькулятор</span><button onClick={close} className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-800"><X size={16}/></button></div>
    <div className="mb-3 min-h-[52px] rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-right"><div className="truncate text-sm text-zinc-500">{expression||'0'}</div><div className="mt-1 text-xl font-bold">{result}</div></div>
    <div className="grid grid-cols-4 gap-2">{['7','8','9','÷','4','5','6','×','1','2','3','−','C','0','.','+'].map(k=><button key={k} onClick={()=>k==='C'?setExpression(''):append(k==='−'?'-':k)} className="h-10 rounded-lg border border-zinc-800 bg-zinc-900 text-sm hover:border-violet-500/50">{k}</button>)}</div>
    <button onClick={calculate} className="mt-2 h-10 w-full rounded-lg bg-violet-600 text-sm font-semibold">=</button>
  </div>
}

function NotesPage(){
  const [notes,setNotes]=useState(()=>{try{return JSON.parse(localStorage.getItem('blackboard-notes'))||[]}catch{return []}})
  const [draft,setDraft]=useState(null)
  const [query,setQuery]=useState('')
  const save=(note)=>{
    const next=note.id?[...notes.map(n=>n.id===note.id?note:n)]:[{...note,id:crypto.randomUUID(),createdAt:new Date().toISOString()},...notes]
    setNotes(next);localStorage.setItem('blackboard-notes',JSON.stringify(next));setDraft(null)
  }
  const remove=(id)=>{const next=notes.filter(n=>n.id!==id);setNotes(next);localStorage.setItem('blackboard-notes',JSON.stringify(next))}
  const filtered=notes.filter(n=>`${n.title} ${n.content}`.toLowerCase().includes(query.toLowerCase()))
  return <div className="notes-page fade-in mx-auto max-w-[1100px] px-4 pb-16 pt-8 md:px-8 md:pt-10">
    <div className="mb-7 flex items-end justify-between gap-4"><div><p className="text-xs text-violet-400">Особистий простір</p><h1 className="mt-2 text-3xl font-bold">Мої конспекти</h1></div><button onClick={()=>setDraft({title:'',content:''})} className="flex h-11 items-center gap-2 rounded-xl bg-violet-600 px-4 text-sm font-semibold"><Plus size={16}/>Створити</button></div>
    <div className="relative mb-5"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Пошук у конспектах..." className="h-12 w-full rounded-xl border border-zinc-800 bg-zinc-900/60 pl-10 pr-4 outline-none"/></div>
    {filtered.length?<div className="grid gap-4 md:grid-cols-2">{filtered.map(note=><article key={note.id} className="rounded-2xl border border-zinc-800 bg-zinc-900/55 p-5"><div className="flex items-start justify-between"><div><h2 className="font-semibold">{note.title}</h2><p className="mt-1 text-xs text-zinc-500">{new Date(note.createdAt).toLocaleDateString('uk-UA')}</p></div><div className="flex gap-1"><button onClick={()=>setDraft(note)} className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-800 text-zinc-400"><FileText size={15}/></button><button onClick={()=>remove(note.id)} className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-800 text-red-400"><Trash2 size={15}/></button></div></div><p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-zinc-400">{note.content}</p></article>)}</div>:<div className="rounded-2xl border border-zinc-800 py-16 text-center text-sm text-zinc-500">Тут з’являються твої конспекти.</div>}
    {draft&&<div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4" onMouseDown={e=>e.target===e.currentTarget&&setDraft(null)}><div className="w-full max-w-xl rounded-2xl border border-zinc-800 bg-[#18181b] p-5"><h2 className="mb-5 text-lg font-semibold">{draft.id?'Редагувати конспект':'Новий конспект'}</h2><input value={draft.title} onChange={e=>setDraft({...draft,title:e.target.value})} placeholder="Назва" className="h-11 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 outline-none"/><textarea value={draft.content} onChange={e=>setDraft({...draft,content:e.target.value})} placeholder="Текст конспекту..." rows={10} className="mt-3 w-full resize-y rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-sm outline-none"/><div className="mt-4 flex justify-end gap-2"><button onClick={()=>setDraft(null)} className="h-10 rounded-lg border border-zinc-700 px-4 text-sm">Скасувати</button><button disabled={!draft.title.trim()||!draft.content.trim()} onClick={()=>save(draft)} className="h-10 rounded-lg bg-violet-600 px-4 text-sm font-semibold disabled:opacity-50">Зберегти</button></div></div></div>}
  </div>
}

function VoicePage({subject}) {
  const [messages,setMessages]=useState([{role:'assistant',text:'Привіт! Я голосовий репетитор. Скажи запитання або надішли його текстом.'}])
  const [text,setText]=useState(''); const [listening,setListening]=useState(false); const [loading,setLoading]=useState(false)
  const recognitionRef=useRef(null)
  const startListening=()=>{
    const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition
    if(!SpeechRecognition){setMessages(m=>[...m,{role:'assistant',text:'Цей браузер не підтримує голосове розпізнавання. Використай текстове поле.'}]);return}
    const recognition=new SpeechRecognition();recognition.lang='uk-UA';recognition.interimResults=false
    recognition.onresult=(event)=>{const value=event.results[0][0].transcript;setText(value)}
    recognition.onend=()=>setListening(false)
    recognitionRef.current=recognition;setListening(true);recognition.start()
  }
  const stopListening=()=>{recognitionRef.current?.stop();setListening(false)}
  const send=async()=>{
    if(!text.trim())return
    const value=text.trim();setText('');setMessages(m=>[...m,{role:'user',text:value}]);setLoading(true)
    const key=localStorage.getItem('openrouter-key')||''
    if(!key||localStorage.getItem('blackboard-offline')==='true'){
      await new Promise(r=>setTimeout(r,350));const reply=offlineReply(value,subject)
      setMessages(m=>[...m,{role:'assistant',text:reply}]);if('speechSynthesis' in window){speechSynthesis.speak(new SpeechSynthesisUtterance(reply))}
      setLoading(false);return
    }
    try{
      const r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${key}`},body:JSON.stringify({model:localStorage.getItem('openrouter-model')||'openrouter/free',messages:[{role:'system',content:`Ти українськомовний голосовий репетитор. Предмет: ${subject?.name||'загальне навчання'}. Пояснюй коротко.`},{role:'user',content:value}],temperature:.7})})
      const data=await r.json();const reply=data.choices?.[0]?.message?.content||'Не вдалося отримати відповідь.'
      setMessages(m=>[...m,{role:'assistant',text:reply}]);if('speechSynthesis' in window){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(reply))}
    }catch{setMessages(m=>[...m,{role:'assistant',text:'Сталася помилка підключення. Перевір ключ у налаштуваннях.'}])}finally{setLoading(false)}
  }
  return <div className="voice-page fade-in mx-auto flex h-[calc(100vh-72px)] max-w-[1000px] flex-col px-4 pb-4 pt-5 md:px-8">
    <div className="mb-4 flex items-center justify-between"><div><p className="text-xs text-violet-400">Голосовий репетитор</p><h1 className="mt-1 text-2xl font-bold">Voice AI</h1></div>{subject&&<span className="rounded-full border border-zinc-800 px-3 py-1.5 text-xs text-zinc-400">{subject.name}</span>}</div>
    <div className="mb-3 flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4"><button onClick={listening?stopListening:startListening} className={`grid h-14 w-14 place-items-center rounded-full ${listening?'bg-red-500 animate-pulse':'bg-violet-600'}`}>{listening?<MicOff size={22}/>:<Mic size={22}/>}</button><div><div className="text-sm font-semibold">{listening?'Слухаю...':'Мікрофон вимкнено'}</div><div className="mt-1 text-xs text-zinc-500">{listening?'Скажи своє запитання українською':'Натисни, щоб говорити'}</div></div></div>
    <div className="flex-1 overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4 md:p-6">{messages.map((m,i)=><div key={i} className={`mb-4 flex ${m.role==='user'?'justify-end':'justify-start'}`}><div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${m.role==='user'?'bg-violet-600':'border border-zinc-800 bg-zinc-950 text-zinc-300'}`}>{m.text}</div></div>)}{loading&&<div className="text-sm text-zinc-500">Думаю...</div>}</div>
    <div className="mt-3 flex gap-2"><input value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder="Запитання для Voice AI..." className="h-12 flex-1 rounded-xl border border-zinc-800 bg-zinc-900 px-4 outline-none focus:border-violet-500/60"/><button onClick={send} disabled={loading} className="grid h-12 w-12 place-items-center rounded-xl bg-violet-600 disabled:opacity-50"><Send size={18}/></button></div>
  </div>
}

function MusicPlayer({close,isOpen}) {
  const [query,setQuery]=useState('')
  const [tracks,setTracks]=useState([])
  const [queue,setQueue]=useState([])
  const [currentIndex,setCurrentIndex]=useState(null)
  const [isPlaying,setIsPlaying]=useState(false)
  const [progressMs,setProgressMs]=useState(0)
  const [durationMs,setDurationMs]=useState(0)
  const [volume,setVolume]=useState(()=>Number(localStorage.getItem('blackboard-music-volume')||0.8))
  const [isMuted,setIsMuted]=useState(false)
  const [repeat,setRepeat]=useState('off')
  const [favorites,setFavorites]=useState(()=>{try{return JSON.parse(localStorage.getItem('blackboard-music-favorites')||'[]')}catch{return []}})
  const [view,setView]=useState('search')
  const [searchError,setSearchError]=useState(null)
  const [isSearching,setIsSearching]=useState(false)
  const [streamError,setStreamError]=useState(null)
  const audioRef=useRef(null)
  const streamFallbackRef=useRef([])
  const streamFallbackIndexRef=useRef(0)
  const streamTimeoutRef=useRef(null)
  const animationFrameRef=useRef(null)
  const search=async()=>{
    const term=query.trim()
    if(!term)return
    setLoading(true);setError('');setTracks([]);setCurrent(null)
    try{
      const [audiusResponse,archiveResponse]=await Promise.allSettled([
        fetch(`/api/audius/v1/tracks/search?query=${encodeURIComponent(term)}&app_name=BlackboardAI&limit=100`).then(response=>{
          if(!response.ok)throw new Error('Audius unavailable')
          return response.json()
        }),
        fetch(`/api/archive/advancedsearch.php?q=${encodeURIComponent(`title:(${term}) AND mediatype:(audio)`)}&fl[]=identifier&fl[]=title&fl[]=creator&rows=50&page=1&output=json`).then(response=>{
          if(!response.ok)throw new Error('Archive unavailable')
          return response.json()
        }),
      ])
      const normalize=(value)=>String(value||'').toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
      const queryKey=normalize(term)
      const combined=audiusResponse.status==='fulfilled'?(audiusResponse.value.data||[])
        .filter(item=>item.is_streamable!==false&&item.is_available!==false)
        .map(item=>({
          id:`audius-${item.id}`,
          title:item.title||'',
          artist:item.user?.name||item.user?.handle||'Невідомий виконавець',
          album:item.genre||'',
          artwork:item.artwork?.['480x480']||item.artwork?.['150x150']||'',
          preview:`/api/audius-stream/${item.id}`,
          trackId:item.id,
          duration:item.duration||0,
          provider:'Full',
        })):[]
      if(archiveResponse.status==='fulfilled'){
        for(const item of archiveResponse.value.response?.docs||[]){
          combined.push({
            id:`archive-${item.identifier}`,
            title:item.title||item.identifier||'Без назви',
            artist:item.creator||'Internet Archive',
            album:'Archive',
            artwork:'',
            preview:`/api/archive-stream/${item.identifier}`,
            trackId:item.identifier,
            duration:0,
            provider:'Full',
          })
        }
      }
      const seen=new Set()
      const deduplicated=[]
      const prioritized=[...combined].sort((a,b)=>{
        const aTitle=normalize(a.title)
        const bTitle=normalize(b.title)
        const aArtist=normalize(a.artist)
        const bArtist=normalize(b.artist)
        const score=(title,artist)=>{
          let value=0
          if(`${title} ${artist}`===queryKey)value+=100
          if(title===queryKey)value+=70
          if(queryKey.includes(title)&&title.length>3)value+=35
          if(title.includes(queryKey)&&queryKey.length>3)value+=30
          if(queryKey.includes(artist)&&artist.length>3)value+=20
          return value
        }
        return score(bTitle,bArtist)-score(aTitle,aArtist)
      })
      for(const track of prioritized){
        const key=`${normalize(track.title)} ${normalize(track.artist)}`
        if(seen.has(key)||!key||(track.provider==='Full'&&!track.preview))continue
        seen.add(key);deduplicated.push(track)
      }
      setTracks(deduplicated)
      setQueue(deduplicated)
      if(!deduplicated.length)setError('Нічого не знайдено. Спробуй назву пісні, виконавця або уривок тексту.')
    }catch{
      setError('Не вдалося виконати пошук. Перевір підключення до інтернету.')
    }finally{setLoading(false)}
  }
  const play=(track)=>{
    setCurrent(track)
    setError('')
    setProgress(0)
    setDuration(track.duration||0)
    const audio=audioRef.current
    if(!audio)return
    if(streamTimeoutRef.current)window.clearTimeout(streamTimeoutRef.current)
    streamFallbackIndexRef.current=0
    streamFallbackRef.current=[track.preview].filter(Boolean)
    audio.dataset.trackId=track.id
    audio.src=streamFallbackRef.current[0]
    audio.load()
    const playRequest=audio.play()
    if(playRequest)playRequest.catch(()=>setError('Не вдалося запустити трек. Спробуй інший результат.'))
    streamTimeoutRef.current=window.setTimeout(()=>{
      if(audio.readyState>=2) return
      const nextIndex=streamFallbackIndexRef.current+1
      if(nextIndex<streamFallbackRef.current.length){
        streamFallbackIndexRef.current=nextIndex
        audio.src=streamFallbackRef.current[nextIndex]
        audio.load()
        void audio.play().catch(()=>{})
      }
    },12000)
  }
  const togglePlay=()=>{
    const audio=audioRef.current
    if(!audio)return
    if(isPlaying){audio.pause();return}
    if(current)play(current)
  }
  const moveTrack=(direction)=>{
    if(queue.length===0||!current)return
    const index=queue.findIndex(track=>track.id===current.id)
    if(index<0)return
    const nextIndex=(index+direction+queue.length)%queue.length
    play(queue[nextIndex])
  }
  const seek=(value)=>{
    const audio=audioRef.current
    if(!audio||!duration)return
    audio.currentTime=duration*value/100
    setProgress(value)
  }
  const toggleFavorite=(track)=>{
    setFavorites(currentFavorites=>{
      const exists=currentFavorites.some(item=>item.id===track.id)
      const next=exists?currentFavorites.filter(item=>item.id!==track.id):[track,...currentFavorites]
      localStorage.setItem('blackboard-music-favorites',JSON.stringify(next))
      return next
    })
  }
  const savePlaylists=(next)=>{
    setPlaylists(next)
    localStorage.setItem('blackboard-music-playlists',JSON.stringify(next))
  }
  const createPlaylist=()=>{
    const name=playlistName.trim()
    if(!name)return
    const next=[...playlists,{id:`playlist-${Date.now()}`,name,tracks:[]}]
    savePlaylists(next)
    setActivePlaylistId(next[next.length-1].id)
    setPlaylistName('')
  }
  const addToActivePlaylist=(track)=>{
    if(!activePlaylistId||!track)return
    const next=playlists.map(playlist=>{
      if(playlist.id!==activePlaylistId)return playlist
      if(playlist.tracks.some(item=>item.id===track.id))return playlist
      return {...playlist,tracks:[...playlist.tracks,track]}
    })
    savePlaylists(next)
  }
  const deletePlaylist=(id)=>{
    const next=playlists.filter(playlist=>playlist.id!==id)
    savePlaylists(next)
    if(activePlaylistId===id)setActivePlaylistId(null)
  }
  const formatTime=(seconds)=>{
    if(!Number.isFinite(seconds))return '0:00'
    const total=Math.max(0,Math.floor(seconds))
    return `${Math.floor(total/60)}:${String(total%60).padStart(2,'0')}`
  }
  useEffect(()=>{
    const audio=audioRef.current
    if(!audio)return
    audio.volume=volume
    localStorage.setItem('blackboard-music-volume',String(volume))
  },[volume])
  useEffect(()=>{
    const audio=audioRef.current
    if(!audio)return
    audio.addEventListener('timeupdate',()=>{if(audio.duration){setProgress((audio.currentTime/audio.duration)*100);setDuration(audio.duration)}})
  },[])
  if(!isOpen) return null
  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-end p-3 sm:p-6" onMouseDown={e=>e.target===e.currentTarget&&close()}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative flex h-[min(560px,85vh)] w-full max-w-sm flex-col overflow-hidden rounded-3xl border border-zinc-800 bg-[#18181b]/90 shadow-2xl backdrop-blur-xl transition-all duration-300" onClick={e=>e.stopPropagation()}>
          <div className="relative flex items-center justify-between border-b border-zinc-800 px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-indigo-500 to-purple-600 text-white shadow-[0_0_20px_rgba(139,92,246,.4)]">
                <Music size={18}/>
              </span>
              <span className="font-semibold text-sm text-white">Музичний плеєр</span>
            </div>
            <button type="button" onClick={close} className="icon-button h-8 w-8" aria-label="Закрити плеєр">
              <X size={16}/>
            </button>
          </div>

          <div className="relative px-4 pt-4">
            {streamError ? (
              <div className="mb-3 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                <span className="flex-1">{streamError}</span>
                <div className="flex shrink-0 gap-1.5">
                  {queue.length>1 ? (
                    <button type="button" onClick={()=>{dismissStreamError();next()}} className="rounded-md bg-red-500/20 px-2 py-0.5 font-medium text-red-400 transition-colors hover:bg-red-500/30">Наступний</button>
                  ) : null}
                  <button type="button" onClick={dismissStreamError} className="rounded-md bg-zinc-800 px-2 py-0.5 font-medium text-zinc-400 transition-colors hover:bg-zinc-700">Закрити</button>
                </div>
              </div>
            ) : null}
            {current ? (
              <div className="flex gap-3">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-zinc-900 shadow-[0_0_24px_rgba(139,92,246,.2)] ring-1 ring-zinc-800">
                  {current.artworkUrl ? (
                    <img src={current.artworkUrl} alt={current.album} className="h-full w-full object-cover transition-transform duration-700" loading="lazy"/>
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white leading-tight">{current.title}</p>
                  <p className="mt-0.5 truncate text-xs text-zinc-400">{current.artist}</p>
                  <p className="mt-0.5 truncate text-xs text-zinc-500">{current.album||''}</p>
                </div>
                <button type="button" onClick={()=>toggleFavorite(current)} aria-label={currentIsFavorite?'Видалити з обраних':'Додати до обраних'} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-300 hover:scale-110">
                  <Heart className={`h-4 w-4 transition-colors duration-300 ${currentIsFavorite?'fill-red-500 text-red-500':'text-zinc-500 hover:text-red-500'}`}/>
                </button>
              </div>
            ) : (
              <div className="rounded-lg border border-zinc-800 bg-zinc-950/40 px-3 py-4 text-center text-xs text-zinc-500">Обери композицію, щоб почати слухати</div>
            )}
          </div>

          <div className="relative px-4 pt-3">
            <div className="group relative h-1.5 cursor-pointer rounded-full bg-zinc-800 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]" onClick={(event)=>{
              const rect=event.currentTarget.getBoundingClientRect()
              const ratio=(event.clientX-rect.left)/rect.width
              seek(Math.min(Math.max(ratio,0),1))
            }}>
              <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-violet-500 via-indigo-500 to-purple-600 shadow-[0_0_12px_rgba(139,92,246,.6)]" style={{width:`${progressPercent}%`}}/>
              <div className="pointer-events-none absolute -top-1 h-3.5 w-3.5 rounded-full bg-white opacity-0 shadow-[0_0_12px_rgba(139,92,246,.6)] transition-opacity duration-300 group-hover:opacity-100" style={{left:`calc(${progressPercent}% - 7px)`}}/>
            </div>
            <div className="mt-1 flex justify-between text-[10px] tabular-nums text-zinc-500">
              <span>{formatTime(progressMs)}</span>
              <span>{formatTime(durationMs)}</span>
            </div>
          </div>

          <div className="relative flex items-center justify-center gap-2 px-4 py-3">
            <button type="button" onClick={cycleRepeat} aria-label="Режим повтору" className={`flex h-9 w-9 items-center justify-center rounded-lg transition-all duration-300 hover:scale-110 ${repeat!=='off'?'text-violet-400':'text-zinc-400 hover:text-white'}`}>
              {repeat==='one'?<Repeat1 size={18}/>:<Repeat size={18}/>}
            </button>
            <button type="button" onClick={previous} disabled={!current} className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-all duration-300 hover:scale-110 hover:text-white disabled:opacity-40 disabled:hover:scale-100" aria-label="Попередній трек"><SkipBack size={18}/></button>
            <button type="button" onClick={togglePlay} disabled={!current} className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 via-indigo-500 to-purple-600 text-white shadow-[0_0_26px_-4px_rgba(139,92,246,.6)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_34px_-4px_rgba(168,85,247,.8)] active:scale-95 disabled:opacity-40 disabled:hover:scale-100" aria-label={isPlaying?'Пауза':'Відтворити'}>{isPlaying?<Pause size={20}/>:<Play size={20}/>}</button>
            <button type="button" onClick={next} disabled={!current} className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-all duration-300 hover:scale-110 hover:text-white disabled:opacity-40 disabled:hover:scale-100" aria-label="Наступний трек"><SkipForward size={18}/></button>
            <div className="flex items-center gap-1">
              <button type="button" onClick={toggleMute} aria-label={isMuted?'Увімкнути звук':'Вимкнути звук'} className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-all duration-300 hover:text-white">
                {isMuted||volume===0?<VolumeX size={18}/>:volume<0.5?<Volume1 size={18}/>:<Volume2 size={18}/>}
              </button>
              <input type="range" min={0} max={1} step={0.01} value={volumeDisplay} onChange={(e)=>setVolumeValue(Number(e.target.value))} aria-label="Гучність" className="h-1 w-16 cursor-pointer accent-violet-600"/>
            </div>
          </div>

          <div className="relative flex gap-1 border-b border-zinc-800 px-3">
            {['search','queue','favorites'].map(tab=>{
              const labels={search:'Пошук',queue:'Черга',favorites:'Обрані'}
              const count=tab==='queue'?queue.length:tab==='favorites'?favorites.length:null
              return (
                <button key={tab} type="button" onClick={()=>setView(tab)} className={`relative px-3 py-2 text-xs font-medium transition-colors duration-300 ${view===tab?'text-white':'text-zinc-400 hover:text-white'}`}>
                  {labels[tab]}
                  {count!==null&&count>0?<span className="ml-1 text-violet-400">{count}</span>:null}
                </button>
              )
            })}
          </div>

          <div className="relative min-h-0 flex-1 overflow-y-auto px-3 py-3">
            {view==='search' ? (
              <div className="space-y-3">
                <form onSubmit={(e)=>{e.preventDefault();search()}} className="flex gap-2">
                  <div className="relative min-w-0 flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"/>
                    <input type="text" value={query} maxLength={120} onChange={(e)=>setQuery(e.target.value)} placeholder="Назва пісні або виконавець" aria-label="Пошук музики" className="field pl-9 h-10 w-full rounded-xl border border-zinc-800 bg-zinc-950 pl-10 pr-4 outline-none focus:border-violet-500/60 text-sm text-white"/>
                  </div>
                  <button type="submit" disabled={isSearching} className="px-4 py-2 text-xs rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-700 hover:text-white disabled:opacity-50 disabled:hover:border-zinc-800">{isSearching?'Шукаю...':'Знайти'}</button>
                </form>

                {searchError?<p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400">{searchError}</p>:null}

                <ul className="space-y-1.5">
                  {tracks.map(track=>{
                    const active=current?.id===track.id
                    const fav=isFavorite(track)
                    return (
                      <li key={track.id}>
                        <div className={`flex items-center gap-2.5 rounded-lg border px-2 py-1.5 transition-all duration-300 ${active?'border-violet-500/40 bg-violet-500/10':'border-transparent hover:border-zinc-700 hover:bg-zinc-950/50'}`}>
                          <button type="button" onClick={()=>setQueue(tracks,tracks.indexOf(track))} className="flex min-w-0 flex-1 items-center gap-2.5 text-left">
                            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded bg-zinc-900">
                              {track.artworkUrl?<img src={track.artworkUrl} alt={track.album} className="h-full w-full object-cover" loading="lazy"/>:null}
                              {active&&isPlaying?<span className="absolute inset-0 flex items-center justify-center bg-black/40"><span className="flex items-end gap-0.5"><span className="h-2 w-0.5 bg-violet-400 drift-animate" style={{animationDelay:'0s'}}/><span className="h-3 w-0.5 bg-violet-400 drift-animate" style={{animationDelay:'-0.2s'}}/><span className="h-2.5 w-0.5 bg-violet-400 drift-animate" style={{animationDelay:'-0.4s'}}/></span></span>:null}
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-xs font-medium text-white">{track.title}</p>
                              <p className="truncate text-[11px] text-zinc-400">{track.artist}</p>
                            </div>
                          </button>
                          <button type="button" onClick={()=>toggleFavorite(track)} aria-label={fav?'Видалити з обраних':'Додати до обраних'} className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-all duration-300 hover:scale-110">
                            <Heart className={`h-3.5 w-3.5 ${fav?'fill-red-500 text-red-500':'text-zinc-500 hover:text-red-500'}`}/>
                          </button>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ) : null}

            {view==='queue' ? (
              <ul className="space-y-1.5">
                {queue.length===0?<li className="px-2 py-6 text-center text-xs text-zinc-500">Черга порожня</li>:queue.map((track,trackIndex)=>{
                  const active=trackIndex===currentIndex
                  return (
                    <li key={`${track.id}-${trackIndex}`}>
                      <button type="button" onClick={()=>{setCurrentIndex(trackIndex);playTrack(track)}} className={`flex w-full items-center gap-2.5 rounded-lg border px-2 py-1.5 text-left transition-all duration-300 ${active?'border-violet-500/40 bg-violet-500/10':'border-transparent hover:bg-zinc-950/50'}`}>
                        <span className={`w-4 text-xs tabular-nums ${active?'text-violet-400':'text-zinc-500'}`}>{trackIndex+1}</span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-medium text-white">{track.title}</p>
                          <p className="truncate text-[11px] text-zinc-400">{track.artist}</p>
                        </div>
                      </button>
                    </li>
                  )
                })}
              </ul>
            ) : null}

            {view==='favorites' ? (
              <ul className="space-y-1.5">
                {favorites.length===0?<li className="px-2 py-6 text-center text-xs text-zinc-500">Обраних композицій немає</li>:favorites.map(track=>{
                  const active=current?.id===track.id
                  return (
                    <li key={track.id}>
                      <div className={`flex items-center gap-2.5 rounded-lg border px-2 py-1.5 transition-all duration-300 ${active?'border-violet-500/40 bg-violet-500/10':'border-transparent hover:bg-zinc-950/50'}`}>
                        <button type="button" onClick={()=>playFavorite(track)} className="flex min-w-0 flex-1 items-center gap-2.5 text-left">
                          <div className="h-9 w-9 shrink-0 overflow-hidden rounded bg-zinc-900">{track.artworkUrl?<img src={track.artworkUrl} alt={track.album} className="h-full w-full object-cover" loading="lazy"/>:null}</div>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-medium text-white">{track.title}</p>
                            <p className="truncate text-[11px] text-zinc-400">{track.artist}</p>
                          </div>
                        </button>
                        <button type="button" onClick={()=>toggleFavorite(track)} aria-label="Видалити з обраних" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-zinc-500 transition-all duration-300 hover:scale-110 hover:text-red-500"><Heart className="h-3.5 w-3.5 fill-red-500 text-red-500"/></button>
                      </div>
                    </li>
                  )
                })}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
  )
}

function BackgroundPicker({close,themeName,applyTheme}) {
  const bgColors=[
    {name:'Чорний',hex:'#09090B'},
    {name:'Темно-синій',hex:'#0F172A'},
    {name:'Темно-фіолетовий',hex:'#1E1B4B'},
    {name:'Темно-зелений',hex:'#052E16'},
    {name:'Темно-сірий',hex:'#27272A'},
    {name:'Бордовий',hex:'#450A0A'},
  ]
  const [selected,setSelected]=useState(()=>localStorage.getItem('blackboard-theme')||'violet')

  const confirm=()=>{
    applyTheme()
    localStorage.setItem('blackboard-theme',themeName)
    close()
  }

  return <div className="fixed inset-0 z-[100] flex items-center justify-center bg-picker-overlay bg-black/70 p-4" onMouseDown={e=>e.target===e.currentTarget&&close()}>
    <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-[#18181b] p-6 shadow-2xl bg-picker-card">
      <div className="mb-6 flex items-center gap-2">
        <h2 className="text-lg font-bold">Тема фону</h2>
      </div>
      <p className="mb-6 text-xs text-zinc-500 uppercase tracking-wider">Оберіть колір фону сайту</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        {bgColors.map(c=>(
          <button key={c.hex} onClick={()=>setSelected(c.hex)} className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all duration-200 ${selected===c.hex?'border-violet-500 bg-violet-500/10 ring-1 ring-violet-500':'border-zinc-800 bg-zinc-950/50 hover:border-zinc-700 hover:bg-zinc-950/80'}`}>
            <span className={`bg-picker-swatch h-10 w-10 rounded-full border border-zinc-800 transition-all duration-200 ${selected===c.hex?'ring-2 ring-violet-500/50':''}`} style={{backgroundColor:c.hex}}/>
            <span className="text-xs font-medium text-zinc-300">{c.name}</span>
            {selected===c.hex&&<Check size={14} className="text-violet-400"/>}
          </button>
        ))}
      </div>
      <button onClick={confirm} className="w-auto h-10 px-6 rounded-lg border border-violet-600 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-medium shadow-[0_0_20px_rgba(139,92,246,.3)] hover:shadow-[0_0_30px_rgba(139,92,246,.5)] hover:bg-gradient-to-r hover:from-violet-500 hover:to-purple-500 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
        <Check size={14}/>Застосувати тему
      </button>
    </div>
  </div>
}

function SettingsModal({close,themeName,applyTheme,resetTheme}) {
  const [apiKey,setApiKey]=useState(localStorage.getItem('openrouter-key')||'')
  const [model,setModel]=useState(localStorage.getItem('openrouter-model')||'openrouter/free')
  const [checkStatus,setCheckStatus]=useState(null)
  const [eyeOpen,setEyeOpen]=useState(false)

  const toggleEye=()=>setEyeOpen(!eyeOpen)

  const freeModels=[
    'openrouter/free',
    'mistralai/mistral-7b-instruct:free',
    'meta-llama/llama-3.1-8b-instruct:free',
    'google/gemma-2-9b-it:free',
    'microsoft/phi-3-mini-128k-instruct:free',
    'nousresearch/nous-capybara-7b:free',
  ]

  const save=()=>{
    localStorage.setItem('openrouter-key',apiKey)
    localStorage.setItem('openrouter-model',model)
    setCheckStatus('saved')
    setTimeout(()=>setCheckStatus(null),2000)
  }

  const check=async()=>{
    if(!apiKey.trim()){setCheckStatus('empty');setTimeout(()=>setCheckStatus(null),2000);return}
    setCheckStatus('checking')
    try{
      const r=await fetch('https://openrouter.ai/api/v1/models',{headers:{Authorization:`Bearer ${apiKey}`}})
      if(r.ok){setCheckStatus('ok');setTimeout(()=>setCheckStatus(null),2000)}
      else setCheckStatus('fail')
    }catch{setCheckStatus('fail');setTimeout(()=>setCheckStatus(null),2000)}
  }

  const statusText=checkStatus==='saved'?'Збережено':checkStatus==='ok'?'Підключення працює':checkStatus==='fail'?'Помилка підключення':checkStatus==='empty'?'Введіть ключ':null
  const statusColor=checkStatus==='saved'||checkStatus==='ok'?'text-emerald-400':checkStatus==='fail'||checkStatus==='empty'?'text-red-400':'text-violet-400'

  const presetColors={
    violet:'#8b35ff',
    red:'#ef4444',
    emerald:'#10b981',
    amber:'#f59e0b',
    blue:'#3b82f6',
    purple:'#a855f7',
  }

  const themeOptions=[
    {name:'Фіолетова',value:'violet',color:'#8b35ff'},
    {name:'Синя',value:'blue',color:'#2563eb'},
    {name:'Зелена',value:'green',color:'#10b981'},
    {name:'Червona',value:'red',color:'#ef4444'},
    {name:'Помаранчева',value:'orange',color:'#f59e0b'},
    {name:'Бірюзова',value:'cyan',color:'#06b6d4'},
  ]

  const themeFields=[
    {key:'accent',label:'Акцентний колір',color:'#8b35ff'},
    {key:'bg',label:'Колір фону',color:'#09090b'},
    {key:'card',label:'Колір карток',color:'#0d0d10'},
    {key:'text',label:'Колір тексту',color:'#ffffff'},
    {key:'textSecondary',label:'Колір другорядного тексту',color:'#71717a'},
    {key:'border',label:'Колір рамок',color:'#27272a'},
  ]

  return <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4" onMouseDown={e=>e.target===e.currentTarget&&close()}>
    <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-[#18181b] p-6 shadow-2xl">
      <h2 className="mb-4 text-lg font-bold">Налаштування</h2>

      <div className="mt-6 pt-4 border-t border-zinc-800 space-y-3">
        <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Кольорова тема</h3>
        <div className="space-y-3">
          <select onChange={e=>{setThemeName(e.target.value);applyTheme()}} className="h-10 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 outline-none focus:border-violet-500/60">
            {themeOptions.map(o=>(
              <option key={o.value} value={o.value} selected={themeName===o.value}>
                {o.name}
              </option>
            ))}
          </select>
          <button onClick={resetTheme} className="mt-2 h-10 w-full rounded-lg border border-zinc-700 text-sm text-zinc-400 hover:border-zinc-500 hover:text-white">Скинути до стандартної теми</button>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-zinc-800 space-y-3">
        <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">AI-підключення (OpenRouter)</h3>

        <div className="space-y-2">
          <div className="relative">
            <label className="flex flex-col gap-1 text-sm"><span className="text-zinc-400">API ключ</span></label>
            <input value={apiKey} onChange={e=>setApiKey(e.target.value)} type={eyeOpen?'text':'password'} placeholder="sk-or-..." className="h-10 w-full rounded-xl border border-zinc-800 bg-zinc-950 pl-3 pr-10 outline-none focus:border-violet-500/60"/><button onClick={toggleEye} className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-violet-400 flex items-center justify-center transition-all duration-200 transform hover:scale-105 active:scale-95">{eyeOpen?<EyeOff size={16} className="transition-all duration-200"/>:<Eye size={16} className="transition-all duration-200"/>}</button>
          </div>
          <label className="flex flex-col gap-1 text-sm"><span className="text-zinc-400">Модель (тільки безкоштовні)</span><select value={model} onChange={e=>setModel(e.target.value)} className="h-10 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 outline-none focus:border-violet-500/60">{freeModels.map(m=><option key={m} value={m}>{m}</option>)}</select></label>
          <div className="flex gap-2">
            <button onClick={check} disabled={!apiKey.trim()} className={`flex-1 h-10 rounded-xl border px-3 text-sm font-medium transition ${checkStatus==='checking'?'opacity-50':'border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:bg-zinc-900'}`}>{checkStatus==='checking'?'Перевірюю...':'Перевірити'}</button>
            <button onClick={save} className="h-10 rounded-xl bg-violet-600 px-4 text-sm font-semibold hover:bg-violet-500 disabled:opacity-50">Зберегти</button>
          </div>
          {statusText&&<div className={`text-xs ${statusColor}`}>{statusText}</div>}
        </div>
      </div>

      <div className="mt-4 flex justify-end gap-2"><button onClick={close} className="h-10 rounded-lg border border-zinc-700 px-4 text-sm">Закрити</button></div>
    </div>
  </div>
}

export default App
