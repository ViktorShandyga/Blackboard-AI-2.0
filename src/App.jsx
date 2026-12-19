import { useEffect, useRef, useState } from 'react'
import {
  Atom, Award, BookOpen, Bot, Calculator, ChevronRight,
  Clock3, Crown, FlaskConical, Globe2, GraduationCap, Languages, Leaf,
  Menu, MessageCircle, MonitorCog, Play, Search, Settings,
  Sparkles, Target, Trophy, Users, X, Zap, Check, AlertCircle,
  RotateCcw, ShieldCheck, Send, Library, Landmark, Compass, FileText,
  Mic, MicOff, Music, Trash2, Plus, Flame, Pause, SkipBack, SkipForward,
  Palette as PaletteIcon, Timer, Calculator as CalculatorIcon
} from 'lucide-react'

const icons = {
  math: Calculator, history: Landmark, language: Languages, literature: BookOpen,
  english: Globe2, physics: Atom, chemistry: FlaskConical, biology: Leaf,
  geography: Compass, informatics: MonitorCog, world: Globe2, civics: Users,
  foreign: Library, astronomy: Sparkles,
}

const subjects = [
  { id:'math', name:'Математика', description:'Числа, рівняння, геометрія та логічне мислення.', icon:'math', themes:[
    {name:'Дроби та відсотки', description:'Порівняння дробів, відсотки та задачі на пропорції.', material:'Дріб показує частину цілого. Щоб знайти відсоток від числа, переведіть відсоток у десятковий дріб і помножте на число.', concepts:['чисельник','знаменник','відсоток','пропорція'], example:'25% від 80 дорівнює 0,25 · 80 = 20.'},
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
    {name:'Тарас Шевченко', description:'Лірична спадщина і тема свободи.', material:'Поезія Шевченка поєднує особисте переживання з історичним і соціальним змістом. У «Кобзарі» автор закликає до єдності й свободи українського народу.', concepts:['лірика','метафора','контраст','символ'], example:'У вірші «Заповіт» образ могили символізує заповітну землю й волю.'},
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
    {name:'Хімічні реакції', description:'Типи реакцій і збереження маси.', material:'Під час хімічної реакції атоми перебудовуються в молекули й речовини. Масу речовин до реакції дорівнює масі продуктів.', concepts:['реагент','продукт','валентність','умови реакції'], example:'2H₂ + O₂ → 2H₂O.'},
  ]},
  { id:'biology', name:'Біологія', description:'Живі організми, клітини та екосистеми.', icon:'biology', themes:[
    {name:'Клітина', description:'Будова рослинної й тваринної клітини.', material:'Клітина — основна структурна одиниця життя. У ядрі міститься генетична інформація, а органели виконують різні життєві функції.', concepts:['ядро','цитоплазма','оболонка','мітохондрії'], example:'Хлоропласти у рослинної клітини беруть участь у фотосинтезі.'},
    {name:'Екосистеми', description:'Ланцюги живлення та взаємозв’язки.', material:'Екосистема — спільнота живих організмів і середовища їх існування. Енергія у ланцюзі живлення передається від продуцентів до споживачів.', concepts:['продуценти','консументи','редуценти','ланцюг живлення'], example:'Трава → коник → жаба → змія.'},
  ]},
  { id:'geography', name:'Географія', description:'Природа Землі, карта та населення.', icon:'geography', themes:[
    {name:'Географічні координати', description:'Широта, довгота й положення об’єктів.', material:'Географічна широта визначає відстань на північ або південь від екватора. Довгота визначає положення на схід або захід від нульового меридіана.', concepts:['екватор','меридіан','паралель','довгота'], example:'Київ розташований приблизно на 50° пн. ш. і 30° сх. д.'},
    {name:'Клімат', description:'Пояси освітленості та кліматичні чинники.', material:'Клімат — багаторічний режим погоди в місцевості. На нього впливають широта, рельєф, морські течії та близькість океану.', concepts:['температура','опади','атмосферний тиск','вологість'], example:'У морському кліматі коливання температур менш різкі.'},
  ]},
  { id:'informatics', name:'Інформатика', description:'Алгоритми, дані та програмування.', icon:'informatics', themes:[
    {name:'Алгоритми', description:'Послідовність кроків для розв’язання задачі.', material:'Алгоритм — скінченна послідовність команд для отримання результату. Добрий алгоритм має зрозумілі кроки, умови завершення й єдину мету.', concepts:['послідовність','гілка','цикл','команда'], example:'Алгоритм пошуку максимального числа перевіряє кожне значення списку.'},
    {name:'Системи числення', description:'Двійкова та десяткова системи.', material:'У двійковій системі є лише цифри 0 і 1. Кожен розряд двійкового числа має вагу степені числа 2.', concepts:['розряд','біт','байт','основа системи'], example:'Двійкове число 101 дорівнює 1·4 + 0·2 + 1·1 = 5.'},
  ]},
  { id:'world', name:'Всесвітня історія', description:'Культури та події світової історії.', icon:'world', themes:[
    {name:'Давні цивілізації', description:'Межиріччя, Єгипет та античні міста.', material:'Перші міські цивілізації виникли біля великих річок. Їхнім досягненням були писемність, поливне землеробство, закони та монументальна архітектура.', concepts:['Межиріччя','клинопис','Ніл','поліс'], example:'Клинопис — одна з найдавніших систем письма у Месопотамії.'},
    {name:'Середньовіччя', description:'Феодальні відносини і середньовічні держави.', material:'У середньовічній Європі феодальні відносини пов’язували короля, васалів і селянина. Середньовічні міста поступово набували економічної автономії.', concepts:['феодалізм','васал','цех','хрестові походи'], example:'Васал отримував лен за військову службу сеньору.'},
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

const questionBank = {
  math:[
    ['Чому дорівнює 1/2 + 1/4?', ['1/6','2/6','3/4','1/8'],'3/4','Для додавання дробів потрібно спільний знаменник: 1/2 = 2/4, а 2/4 + 1/4 = 3/4.'],
    ['Скільки становить 10% від 250?', ['25','10','20','50'],'25','Щоб знайти 10%, поділіть число на 10: 250/10 = 25.'],
    ['Розв’яжіть рівняння x + 7 = 12.', ['5','19','4','6'],'5','Віднімаємо 7 з обох частин: x = 12 − 7 = 5.'],
    ['Який кут більший за 90°, але менший за 180°?', ['прямий','тупий','гострий','розгорнутий'],'тупий','Кут від 90° до 180° називають тупим.'],
    ['Периметр квадрата зі стороною 6 см дорівнює:', ['12 см','24 см','36 см','18 см'],'24 см','Периметр квадрата: 4 · 6 = 24 см.'],
  ],
  history:[['Хто автор «Руської правди» в її найдавнішій редакції?',['Володимир Великий','Ярослав Мудрий','Данило Галицький','Святослав'],'Ярослав Мудрий','Найдавніша редакція «Руської правди» пов’язана з правлінням Ярослава Мудрого.'],['Де розташовувалася Запорозька Січ за часів Богдана Хмельницького?',['на Дніпрі','на Дунаї','у Карпатах','у Криму'],'на Дніпрі','Запорозька Січ була розташована переважно на дніпровських островах і порогах.'],['Хто очолював Національно-визвольну війну українського народу 1648–1657 рр.?',['Іван Мазепа','Богдан Хмельницький','Петро Сагайдачний','Пилип Орлик'],'Богдан Хмельницький','Гетьман Богдан Хмельницький очолив Національно-визвольну війну проти Речі Посполитої.'],['Яке місто було столицею Київської Русі?',['Львів','Київ','Чернігів','Володимир'],'Київ','Київ був головним політичним центром Київської Русі.'],['Що таке гетьман?',['предводитель козацького війська','монастирський настоятель','купець','діпломат Польщі'],'предводитель козацького війська','У козацький період гетьман очолював Військо Запорозьке та гетьманську державу.']],
  language:[['Яка частина мови називає ознаку предмета?',['іменник','прикметник','прислівник','сполучник'],'прикметник','Прикметник відповідає на питання який? яка? яке? які?.'],['У якому словосполученні є дієслово?',['зелений парк','читати книжку','швидкий біг','біля школи'],'читати книжку','Дієслово «читати» називає дію.'],['Скільки граматичних основ у складному реченні?',['одну','дві або більше','жодної','лише одну й присудок'],'дві або більше','Кожна частина складного речення має власну граматичну основу.'],['Який сполучник з’єднує частини складносурядного речення?',['бо','щоб','і','хоча'],'і','Сполучник «і» у реченні «Дощ припинився, і сонце зійшло» з’єднує рівноправні частини.'],['Укажіть прийменник:',['біля','веселий','читав','підручник'],'біля','Прийменник «біля» служить для зв’язку слів у словосполученні.']],
  literature:[['До якого роду належить більшість творів ранньої лірики Т. Шевченка?',['епос','драма','лірика','поема'],'лірика','Лірика передає почуття й внутрішній світ автора у віршованій формі.'],['Що символізує могила в «Заповіті» Шевченка?',['землю Українська','старий дім','холодну зиму','смерть ворога'],'землю Українська','Могила символізує зв’язок із рідною землею й заповітну волю автора.'],['Який жанр створює авторський і вигаданий світ із мораллю?',['наукова стаття','літературна казка','інструкція','інтерв’ю'],'літературна казка','Літературна казка має автора й часто містить ясну мораль.'],['Як називають художній засіб, що переносить ознаки однієї речі на іншу?',['метафора','орфографія','ритм','діалог'],'метафора','Метафора приховано порівнює предмети й явища.'],['Ким є ліричний герой твору?',['читачем','вигаданим слухачем','голосом автора у вірші','героем казки'],'голосом автора у вірші','Ліричний герой — образ, через який автор висловлює почуття й думки.']],
  english:[['Choose the correct sentence:',['She go to school.','She goes to school.','She going to school.','She gone school.'],'She goes to school.','In Present Simple, add -s/-es to the verb with he, she or it.'],['What is the correct form: “I ___ English now”?',['am studying','is studying','are studying','studies'],'am studying','Use am with I in Present Continuous: I am studying.'],['Where do you put “-ing” form?',['after am/is/are','instead of subject','before all nouns','after the full stop'],'after am/is/are','Present Continuous uses am/is/are + verb-ing.'],['Which sentence is a fact?',['Water boils at 100°C.','I am boiling water now.','I will boil water.','Did boil water?'],'Water boils at 100°C.','General facts use Present Simple.'],['Choose the negative form:',['I am not tired.','I not am tired.','I no tired.','I not tired am.'],'I am not tired.','For Present Continuous, add not after am/is/are.']],
  physics:[['Швидкість визначається формулою:',['v=s/t','v=s·t','v=t/s','v=t+s'],'v=s/t','Швидкість дорівнює відношенню пройденого шляху до часу.'],['Автомобіль проїхав 120 км за 2 год. Яка його швидкість?',['60 км/год','240 км/год','30 км/год','122 км/год'],'60 км/год','120 км поділимо на 2 год = 60 км/год.'],['Яка одиниця сили в СІ?',['джоуль','ньютон','ват','метр'],'ньютон','Сила вимірюється в Ньютонах.'],['Сила тяжіння спрямована:',['до центру Землі','від Землі','горизонтально','вгору'],'до центру Землі','Сила тяжіння притягує тіло до Землі.'],['Маса 5 кг і g≈10 Н/кг дають вагу:',['5 Н','50 Н','10 Н','500 Н'],'50 Н','P = mg = 5 · 10 = 50 Н.']],
  chemistry:[['Який символ має кисень?',['Ox','O','K','C'],'O','Хімічний символ кисню — O.'],['Що міститься в ядрі атома?',['протони й нейтрони','лише електрони','молекули','іони'],'протони й нейтрони','Ядро містить протони і нейтрони.'],['У реакції 2H₂ + O₂ → 2H₂O продуктом є:',['водень','кисень','вода','соляна кислота'],'вода','2H₂O означає молекулу води.'],['Атомний номер визначає кількість:',['нейтронів','протонів','молекул','ізотопів'],'протонів','Атомний номер дорівнює числу протонів у ядрі.'],['Маса речовин до хімічної реакції дорівнює масі:',['продуктів','повітря','розчинника','середовища'],'продуктів','Це закон збереження маси речовини.']],
  biology:[['Хлоропласти характерні для:',['рослинної клітини','вірусів','кристалів','каміння'],'рослинної клітини','Хлоропласти містять хлорофіл і забезпечують фотосинтез у рослин.'],['Генетична інформація клітини переважно міститься в:',['ядрі','цитоплазмі','оболонці','порожнині'],'ядрі','У ядрі клітини знаходиться ДНК.'],['У ланцюгу трава → коник → жаба продуктами живлення є:',['кисень і світло','рослинна й тваринна їжа','мінерали','вода'],'рослинна й тваринна їжа','Коник споживає траву, а жаба — коника.'],['Хто є продуцентами в екосистемі?',['зелені рослини','хижаки','редуценти','люди'],'зелені рослини','Рослини створюють органічну речовину шляхом фотосинтезу.'],['Що розкладають мікроорганізми?',['органічні рештки','тінь','Світло','вітер'],'органічні рештки','Редуценти перетворюють рештки на мінеральні речовини.']],
  geography:[['Широта вимірюється від:',['екватора','меридіана','полюса','північного тропіка'],'екватора','Широта відлічується від екватора до 90° північної чи південної широти.'],['Довгота вимірюється від:',['нульового меридіана','екватора','тропіка','полюса'],'нульового меридіана','Нульовий меридіан Гринвіча прийнято за початок довготи.'],['Географічний пункт із координатою 50° пн. ш. розташований:',['на півночі від екватора','на півдні від екватора','на нульовому меридіані','у тропіках'],'на півночі від екватора','Позначення пн. ш. означає північну широту.'],['Близькість океану зазвичай пом’якшує:',['коливання температур','землетруси','рельєф','широту'],'коливання температур','Море повільно нагрівається й охолоджується, тому клімат стає менш континентальним.'],['Що є опадами?',['дощ і сніг','вітер','сходження сонця','рельєф'],'дощ і сніг','Опади — це дощ, сніг, град та інші форми атмосферної вологи.']],
  informatics:[['У двійковій системі використовують цифри:',['0 і 1','1 і 2','0–9','1–10'],'0 і 1','Двійкова система має основу 2 і цифри 0 та 1.'],['Число 101₂ дорівнює в десятковій системі:',['5','101','4','6'],'5','101₂ = 1·4 + 0·2 + 1·1 = 5.'],['Що таке цикл в алгоритмі?',['повторення набору команд','завершення програми','назву змінної','тип даних'],'повторення набору команд','Цикл повторює дію, доки виконуються задані умови.'],['Скільки бітов у одному байті?',['4','8','10','16'],'8','Стандартний байт складається з 8 бітів.'],['Алгоритм має бути:',['скінченним','нескінченним','безумовним','випадковим'],'скінченним','Алгоритм завершує виконання після скінченної кількості кроків.']],
  world:[['Де виникли найдавніші міста Месопотамії?',['між Тигром і Євфратом','між Нілом і Червоним морем','у Скандинавії','у Карпатах'],'між Тигром і Євфратом','Месопотамія перекладається як «країна між річками» Тигром і Євфратом.'],['Що було системою письма в Шумері?',['клінопис','кіпрське письмо','алфавіт','руни'],'клінопис','Шумери писали клиноподібними знаками на глиняних табличках.'],['Що означає феодалізм?',['систему васальних відносин','колонізацію','парламентські вибори','торговий союз'],'систему васальних відносин','Феодалізм ґрунтується на владі землевласника та васальних зобов’язках.'],['Що отримував васал за службу сеньору?',['феод або лен','громадянство','мито','свободу від усіх законів'],'феод або лен','Васал отримував землю й захист у межах феодального договору.'],['Де виникли міста-поліси?',['у Давній Греції','у Римській імперії','у Середньому Єгипті','у Скіфії'],'у Давній Греції','Міста-поліси були характерними для Давньої Греції.']],
  civics:[['Конвенція ООН захищає права:',['дорослих і дітей','лише дорослих','лише держав','лише організацій'],'дорослих і дітей','Існують окремі міжнародні документи для захисту прав дорослих і дітей.'],['Основні права належать людині:',['від народження','лише після 18 років','лише за громадянство','лише при виборах'],'від народження','Права людини є невідчужуваними й належать усім від народження.'],['Що є ознакою демократії?',['вільні вибори','право лише однієї особи','відсутність законів','цензура'],'вільні вибори','Вільні й регулярні вибори дозволяють громадянам обирати представників.'],['Верховенство права означає:',['усі діють за законом','лише влада дотримується законів','діти поза законом','закон необов’язковий'],'усі діють за законом','Ніхто, включно з посадовцями, не стоїть над законом.'],['Як громадянин може вплинути на владу мирно?',['через вибори й ініціативи','через насильство','через таємні вказівки','через демонстрацію фальшивих фактів'],'через вибори й ініціативи','Демократія передбачає мирну участь у виборах і громадських процесах.']],
  foreign:[['Хто проходив дванадцять подвигів у давньогрецькому міфі?',['Геракл','Ахілл','Одісей','Персей'],'Геракл','Геракл мав виконати дванадцять подвигів як випробування.'],['Міфи пояснюють:',['явища світу й моральні уроки','лише технічні пристрої','математичні формули','результати виборів'],'явища світу й моральні уроки','Античні міфи передавали знання про світ і цінності давніх суспільств.'],['Тривале повторення у казці створює:',['ритм і підсилення сюжету','математичну таблицю','історичний звіт','науковий висновок'],'ритм і підсилення сюжету','Троє випробувань і повтори є характерними структурними ознаками казки.'],['Фольклорна казка передає переважно:',['народні уявлення','особисті нотатки автора','інструкцію','програмний код'],'народні уявлення','Фольклорна казка виникає у народній традиції й передає її цінності.'],['Хто зазвичай перемагає у казці?',['добро і чесність','хитрість без моралі','лише сила','зовнішній вигляд'],'добро і чесність','Казкова композиція частіше зводиться до перемоги добра й справедливості.']],
  astronomy:[['Яка планета третя від Сонця?',['Земля','Марс','Венера','Меркурій'],'Земля','Порядок планет від Сонця: Меркурій, Венера, Земля, Марс.'],['З чого переважно складаються внутрішні планети?',['із каменю','із льоду','із газу','із плазми'],'із каменю','Меркурій, Венера, Земля й Марс — кам’яні планети.'],['Сонце належить до:',['жовтих карликів','чорних дір','комет','астероїдів'],'жовтих карликів','Сонце — зоря головної послідовності, жовтий карлик.'],['Що утримує планети в системі Сонця?',['гравітація','магнетизм листя','вітер','повітря'],'гравітація','Гравітаційне тяжіння Сонця утримує планети на орбітах.'],['Комета переважно складається:',['із льоду, пилу й газу','із суцільного металу','із повітря','із горючої рідини'],'із льоду, пилу й газу','У ядрі комети переважають замерзлі гази й пил.']],
}

const defaultProgress = { totalPoints:0, completed:0, accuracySum:0, subjectStats:{}, history:[], achievements:[] }

function readProgress(){
  try { return { ...defaultProgress, ...JSON.parse(localStorage.getItem('blackboard-progress')) } }
  catch { return defaultProgress }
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

  useEffect(()=>localStorage.setItem('blackboard-progress',JSON.stringify(progress)),[progress])
  useEffect(()=>{
    const saved=localStorage.getItem('blackboard-accent')||'#8b35ff'
    applyAccent(saved)
  },[])

  const navigate=(next)=>{ setPage(next); setMobileOpen(false); window.scrollTo({top:0,behavior:'smooth'}) }

  const chooseSubject=(subject)=>{ setSelectedSubject(subject); setSelectedTheme(subject.themes[0]); navigate('theme') }
  const completeLesson=(stats)=>{
    setProgress(prev=>{
      const nextCompleted=prev.completed+1
      const subjectId=stats.subjectId
      const subjectStats={...(prev.subjectStats||{}), [subjectId]:{
        completed:((prev.subjectStats?.[subjectId]?.completed)||0)+1,
        accuracy:stats.accuracy,
      }}
      const totalPoints=(prev.totalPoints||0)+stats.points
      const history=[{...stats,date:new Date().toISOString()},...(prev.history||[])].slice(0,12)
      const completedDistinct=Object.keys(subjectStats).length
      const achievements=[...(prev.achievements||[])]
      const add=(name)=>{ if(!achievements.includes(name)) achievements.push(name) }
      if(nextCompleted>=1) add('Перший крок')
      if(stats.accuracy===100) add('Відмінник')
      if(nextCompleted>=5) add('Наполегливість')
      if(totalPoints>=100) add('Майстер знань')
      if(completedDistinct>=5) add('Дослідник')
      return {...prev,totalPoints,completed:nextCompleted,accuracySum:(prev.accuracySum||0)+stats.accuracy,subjectStats,history,achievements}
    })
  }

  return (
    <div className="app-shell">
      <Header page={page} navigate={navigate} openSettings={()=>setSettingsOpen(true)} openMusic={()=>setMusicOpen(true)} openBackground={()=>setBackgroundOpen(true)} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} progress={progress}/>
      <main className="pt-[72px] md:pl-[230px] min-h-screen">
        {page==='home' && <Home navigate={navigate} progress={progress}/>}
        {page==='subjects' && <Subjects chooseSubject={chooseSubject}/>}
        {page==='theme' && selectedSubject && <ThemePage subject={selectedSubject} selectedTheme={selectedTheme} setSelectedTheme={setSelectedTheme} difficulty={difficulty} setDifficulty={setDifficulty} questionCount={questionCount} setQuestionCount={setQuestionCount} mix={mix} setMix={setMix} exam={exam} setExam={setExam} start={()=>startLearning({selectedSubject,selectedTheme,difficulty,questionCount,mix,exam,setLearning,navigate})}/>}
        {page==='learning' && learning && <LearningPage learning={learning} navigate={navigate} setResult={setResult} completeLesson={completeLesson}/>}
        {page==='results' && result && <ResultsPage result={result} navigate={navigate} repeat={()=>startLearning({selectedSubject:result.subject,selectedTheme:result.theme,difficulty:result.difficulty,questionCount:result.questionCount,mix:result.mix,setLearning,navigate})} selectedSubject={selectedSubject}/>}
        {page==='chat' && <Chat subject={selectedSubject}/>}
        {page==='notes' && <NotesPage/>}
        {page==='voice' && <VoicePage subject={selectedSubject}/>}
        {page==='progress' && <ProgressPage progress={progress}/>}
      </main>
      {settingsOpen && <SettingsModal close={()=>setSettingsOpen(false)}/>}
      {musicOpen && <MusicModal close={()=>setMusicOpen(false)}/>}
      {backgroundOpen && <BackgroundPicker close={()=>setBackgroundOpen(false)}/>}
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
    <section className="hero-saas grid min-h-[390px] items-center gap-8 overflow-hidden rounded-3xl border border-zinc-800/80 bg-gradient-to-br from-zinc-900/90 to-[#101012] px-6 py-10 md:grid-cols-[1.15fr_.85fr] md:px-12">
      <div className="hero-atmosphere" aria-hidden="true">
        <span className="hero-orbit hero-orbit-one"/>
        <span className="hero-orbit hero-orbit-two"/>
        <span className="hero-node hero-node-one"/>
        <span className="hero-node hero-node-two"/>
        <span className="hero-node hero-node-three"/>
      </div>
      <div>
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-xs text-violet-300"><Sparkles size={14}/>Персональний AI-наставник</div>
        <h1 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl">Навчайся розумніше з <span className="text-violet-400">AI</span></h1>
        <p className="mt-5 max-w-lg text-base leading-7 text-zinc-400 md:text-lg">Твій персональний помічник у світі знань. Розбирай складні теми та перевіряй себе у власному темпі.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button onClick={()=>navigate('subjects')} className="flex h-12 items-center gap-2 rounded-xl bg-violet-600 px-5 font-semibold shadow-[0_10px_30px_rgba(139,92,246,.18)] hover:bg-violet-500"><Play size={17} fill="currentColor"/>Почати навчання</button>
          <button onClick={()=>navigate('chat')} className="flex h-12 items-center gap-2 rounded-xl border border-zinc-700 px-5 font-semibold text-zinc-200 hover:border-violet-500/60 hover:bg-zinc-900"><MessageCircle size={17}/>Запитати AI</button>
        </div>
      </div>
      <div className="relative mx-auto h-[280px] w-full max-w-[390px]">
        <div className="hero-illustration-glow absolute inset-8 rounded-full bg-violet-600/10 blur-3xl"/>
        <div className="hero-illustration-card absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rotate-6 rounded-[2rem] border border-zinc-700 bg-zinc-900/80 p-5 shadow-2xl">
          <div className="h-full rounded-xl border border-zinc-800 bg-[#111114] p-4">
            <div className="mb-4 flex items-center gap-2"><div className="hero-illustration-dot h-2 w-2 rounded-full bg-violet-400"/><div className="h-2 w-24 rounded-full bg-zinc-700"/></div>
            <div className="space-y-3"><div className="hero-illustration-line h-2.5 rounded-full bg-zinc-800"/><div className="hero-illustration-line h-2.5 w-4/5 rounded-full bg-zinc-800"/><div className="hero-illustration-line h-2.5 w-3/5 rounded-full bg-zinc-800"/></div>
            <div className="mt-7 grid grid-cols-2 gap-2"><div className="hero-illustration-mini h-14 rounded-lg border border-zinc-800 bg-zinc-900"/><div className="hero-illustration-mini h-14 rounded-lg border border-violet-500/30 bg-violet-500/10"/></div>
          </div>
        </div>
        <div className="hero-float-badge hero-float-badge-top absolute right-3 top-10 rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs shadow-xl"><span className="text-violet-300">+10</span> балів</div>
        <div className="hero-float-badge hero-float-badge-bottom absolute bottom-7 left-6 flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs shadow-xl"><Target size={15} className="text-emerald-400"/>Точність 100%</div>
      </div>
    </section>

    <section className="daily-quests mt-12 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5">
      <div className="mb-5 flex items-center justify-between"><div><p className="flex items-center gap-1 text-xs text-violet-400"><Flame size={14}/>Щоденні завдання</p><h2 className="mt-1 text-lg font-semibold">Цілі на сьогодні</h2></div><span className="text-xs text-zinc-500">оновлення щодня</span></div>
      <div className="grid gap-3 md:grid-cols-3">{[
        ['answer','Дати 5 правильних відповідей',Math.min(progress.completed?5:0,5),5,20],
        ['lesson','Завершити 1 заняття',Math.min(progress.completed||0,1),1,30],
        ['subject','Працювати з 2 предметами',Math.min(Object.keys(progress.subjectStats||{}).length,2),2,25],
      ].map(([id,title,value,target,reward])=><div key={id} className="quest-card rounded-xl border border-zinc-800 bg-zinc-950/40 p-4"><div className="flex items-center justify-between text-sm"><span>{title}</span><span className="text-xs text-violet-300">+{reward}</span></div><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-zinc-800"><div className="h-full rounded-full bg-violet-500" style={{width:`${Math.round(value/target*100)}%`}}/></div><div className="mt-2 text-xs text-zinc-500">{value}/{target}</div></div>)}</div>
    </section>

    <section className="mt-12">
      <div className="mb-5 flex items-end justify-between"><div><p className="text-xs uppercase tracking-[.18em] text-violet-400">Навчальні напрями</p><h2 className="mt-2 text-2xl font-bold">Популярні предмети</h2></div><button onClick={()=>navigate('subjects')} className="hidden text-sm text-zinc-400 hover:text-white sm:block">Усі предмети →</button></div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {popular.map((subject)=>{const Icon=icons[subject.icon];return <button key={subject.id} onClick={()=>navigate('subjects')} className="subject-card card-hover flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-left"><div className="subject-card-icon grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-violet-500/10 text-violet-400"><Icon size={23}/></div><div><h3 className="font-semibold">{subject.name}</h3><p className="mt-1 line-clamp-1 text-xs text-zinc-500">{subject.description}</p></div><ChevronRight size={17} className="subject-card-arrow ml-auto shrink-0 text-zinc-600"/></button>})}
      </div>
    </section>
    <section className="mt-12 grid gap-3 md:grid-cols-3">
      {[['Персональний темп','Навчайся тоді, коли тобі зручно.',Clock3],['Розумні пояснення','Отримуй зрозумілі приклади від AI.',Bot],['Відстеження прогресу','Бач прогрес і розвивай сильні сторони.',Trophy]].map(([title,text,Icon])=><div key={title} className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5"><Icon size={22} className="mb-4 text-violet-400"/><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-zinc-500">{text}</p></div>)}
    </section>
  </div>
}

function Subjects({chooseSubject}){
  const [search,setSearch]=useState('')
  const [filter,setFilter]=useState('Усі')
  const categories={Усі:subjects,Точні:subjects.filter(s=>['math','physics','chemistry','informatics','astronomy'].includes(s.id)),Гуманітарні:subjects.filter(s=>['history','language','literature','world','foreign','civics'].includes(s.id)),Природничі:subjects.filter(s=>['biology','geography','astronomy','chemistry','physics'].includes(s.id)),Мови:subjects.filter(s=>['language','english','literature','foreign'].includes(s.id))}
  const filtered=categories[filter].filter(s=>s.name.toLowerCase().includes(search.toLowerCase()))
  return <div className="subjects-page fade-in mx-auto max-w-[1200px] px-4 pb-16 pt-8 md:px-8 md:pt-10">
    <div className="mb-7"><p className="text-xs uppercase tracking-[.18em] text-violet-400">Каталог знань</p><h1 className="mt-2 text-3xl font-bold md:text-4xl">Оберіть предмет</h1><p className="mt-2 text-zinc-500">14 навчальних напрямів за шкільною програмою</p></div>
    <div className="mb-6 flex flex-col gap-3 sm:flex-row">
      <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Пошук предмета..." className="h-12 w-full rounded-xl border border-zinc-800 bg-zinc-900/60 pl-10 pr-4 outline-none placeholder:text-zinc-600 focus:border-violet-500/60"/></div>
      <div className="flex gap-2 overflow-x-auto pb-1">{Object.keys(categories).map(c=> <button key={c} onClick={()=>setFilter(c)} className={`h-12 shrink-0 rounded-xl border px-4 text-sm ${filter===c?'border-violet-500/40 bg-violet-500/15 text-violet-300':'border-zinc-800 text-zinc-400 hover:border-zinc-600'}`}>{c}</button>)}</div>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {filtered.map(subject=>{const Icon=icons[subject.icon];return <article key={subject.id} className="subject-catalog-card card-hover flex min-h-[210px] flex-col rounded-2xl border border-zinc-800 bg-zinc-900/55 p-5"><div className="mb-5 flex items-start justify-between"><div className="subject-card-icon grid h-11 w-11 place-items-center rounded-xl bg-violet-500/10 text-violet-400"><Icon size={22}/></div><span className="rounded-full border border-zinc-800 px-2 py-1 text-[10px] text-zinc-500">{subject.themes.length} теми</span></div><h2 className="font-bold">{subject.name}</h2><p className="mt-2 flex-1 text-sm leading-6 text-zinc-500">{subject.description}</p><button onClick={()=>chooseSubject(subject)} className="mt-4 flex h-10 items-center justify-between rounded-lg border border-zinc-700 px-3 text-sm text-zinc-300 hover:border-violet-500/50 hover:bg-violet-500/10">Обрати<ChevronRight size={16}/></button></article>})}
    </div>
  </div>
}

function ThemePage({subject,selectedTheme,setSelectedTheme,difficulty,setDifficulty,questionCount,setQuestionCount,mix,setMix,exam,setExam,start}){
  const Icon=icons[subject.icon]
  const [customTopic,setCustomTopic]=useState('')
  return <div className="theme-page fade-in mx-auto max-w-[1100px] px-4 pb-16 pt-8 md:px-8 md:pt-10">
    <button onClick={()=>history.back()} className="mb-6 text-sm text-zinc-500 hover:text-white">← Назад до предметів</button>
    <div className="mb-8 flex items-center gap-4"><div className="grid h-14 w-14 place-items-center rounded-2xl bg-violet-500/10 text-violet-400"><Icon size={27}/></div><div><p className="text-xs text-zinc-500">Предмет</p><h1 className="text-3xl font-bold">{subject.name}</h1></div></div>
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <section><h2 className="mb-4 text-lg font-semibold">Навчальні теми</h2>
        <div className="mb-4 flex gap-2"><input value={customTopic} onChange={e=>setCustomTopic(e.target.value)} onKeyDown={e=>e.key==='Enter'&&customTopic.trim()&&setSelectedTheme({name:customTopic.trim(),description:'Власна тема для навчання.',material:`Працюємо з темою «${customTopic.trim()}». Розділи її на означення, приклад і перевірку знань.`,concepts:[subject.name,'означення','приклад','перевірка'],example:'Спочатку сформулюй правило, потім розв’яжи простий приклад.'})} placeholder="Власна тема або запит..." className="h-11 flex-1 rounded-xl border border-zinc-800 bg-zinc-900/60 px-3 text-sm outline-none focus:border-violet-500/60"/><button onClick={()=>customTopic.trim()&&setSelectedTheme({name:customTopic.trim(),description:'Власна тема для навчання.',material:`Працюємо з темою «${customTopic.trim()}». Розділи її на означення, приклад і перевірку знань.`,concepts:[subject.name,'означення','приклад','перевірка'],example:'Спочатку сформулюй правило, потім розв’яжи простий приклад.'})} className="h-11 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 text-sm text-violet-300">Додати</button></div>
      <div className="space-y-3">{subject.themes.map(theme=><button key={theme.name} onClick={()=>{setSelectedTheme(theme);setMix(false)}} className={`w-full rounded-xl border p-5 text-left transition ${selectedTheme?.name===theme.name&&!mix?'border-violet-500/50 bg-violet-500/[.08]':'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'}`}><div className="flex items-start justify-between gap-3"><div><h3 className="font-semibold">{theme.name}</h3><p className="mt-2 text-sm leading-6 text-zinc-500">{theme.description}</p></div><div className={`mt-1 h-5 w-5 shrink-0 rounded-full border ${selectedTheme?.name===theme.name&&!mix?'border-violet-400 bg-violet-500':'border-zinc-600'}`}/></div></button>)}
      <button onClick={()=>setMix(true)} className={`mt-3 w-full rounded-xl border p-5 text-left ${mix?'border-violet-500/50 bg-violet-500/[.08]':'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'}`}><div className="flex items-start gap-3"><Zap size={20} className="mt-0.5 text-violet-400"/><div><h3 className="font-semibold">Навчальний мікс</h3><p className="mt-2 text-sm leading-6 text-zinc-500">Перемішані теми предмета для комплексного повторення.</p></div></div></button></div></section>
      <aside className="h-fit rounded-2xl border border-zinc-800 bg-zinc-900/55 p-5">
        <h2 className="mb-5 font-semibold">Параметри заняття</h2>
        <div><p className="mb-2 text-xs text-zinc-500">Рівень складності</p><div className="grid grid-cols-3 gap-2">{['Легкий','Середній','Складний'].map(level=><button key={level} onClick={()=>setDifficulty(level)} className={`rounded-lg border py-2.5 text-xs ${difficulty===level?'border-violet-500/40 bg-violet-500/15 text-violet-300':'border-zinc-800 text-zinc-400'}`}>{level}</button>)}</div></div>
        <div className="mt-5"><p className="mb-2 text-xs text-zinc-500">Кількість запитань</p><div className="grid grid-cols-3 gap-2">{[3,5,10].map(count=><button key={count} onClick={()=>setQuestionCount(count)} className={`rounded-lg border py-2.5 text-sm ${questionCount===count?'border-violet-500/40 bg-violet-500/15 text-violet-300':'border-zinc-800 text-zinc-400'}`}>{count}</button>)}</div></div>
        <button onClick={()=>setExam(!exam)} className={`mt-5 flex w-full items-center justify-between rounded-xl border p-3 text-sm ${exam?'border-red-500/40 bg-red-500/[.08] text-red-300':'border-zinc-800 text-zinc-400'}`}><span className="flex items-center gap-2"><Timer size={16}/>Екзаменаційний режим</span><span className={`h-5 w-9 rounded-full p-0.5 ${exam?'bg-red-500':'bg-zinc-700'}`}><span className={`block h-4 w-4 rounded-full bg-white transition ${exam?'translate-x-4':'translate-x-0'}`}/></span></button>
        <button onClick={start} className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 font-semibold hover:bg-violet-500"><Play size={17} fill="currentColor"/>Розпочати навчання</button>
      </aside>
    </div>
  </div>
}

function startLearning({selectedSubject,selectedTheme,difficulty,questionCount,mix,exam=false,setLearning,navigate}){
  let bank=questionBank[selectedSubject.id]||questionBank.math
  if(questionCount>bank.length) bank=[...bank,...bank.map((q)=>[q[0],q[1],q[2],`Повторимо тему: ${q[3]} Відповідь: ${q[2]}.`])]
  const selected=bank.slice(0,questionCount)
  setLearning({subject:selectedSubject,theme:mix?{name:'Навчальний мікс',description:'Комбіноване повторення тем предмета.',material:selectedTheme.material,concepts:selectedTheme.concepts,example:selectedTheme.example}:selectedTheme,difficulty,questionCount,mix,exam,questions:selected})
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
      let correctAnswers=0
      const allAnswers=window.__lessonAnswers||[]
      const lastWasCorrect=selected===q[2]
      correctAnswers=allAnswers.filter(Boolean).length+(lastWasCorrect?1:0)
      const accuracy=Math.round(correctAnswers/learning.questions.length*100)
      const result={subject:learning.subject,theme:learning.theme,difficulty:learning.difficulty,questionCount:learning.questionCount,mix:learning.mix,total:learning.questions.length,correct:correctAnswers,accuracy,points:correctAnswers*10}
      completeLesson({subjectId:learning.subject.id,subjectName:learning.subject.name,accuracy,points:correctAnswers*10})
      setResult(result); navigate('results')
    }else{window.__lessonAnswers=[...(window.__lessonAnswers||[]),selected===q[2]];setIndex(i=>i+1);setSelected(null)}
  }
  useEffect(()=>{window.__lessonAnswers=[];return()=>{delete window.__lessonAnswers}},[])
  const time=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`
  const progress=((index+(answered?1:0))/learning.questions.length)*100
  return <div className="learning-page fade-in mx-auto max-w-[1120px] px-4 pb-10 pt-7 md:px-8">
    {calculatorOpen&&<SimpleCalculator close={()=>setCalculatorOpen(false)}/>}
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs text-violet-400">{learning.subject.name}</p><h1 className="mt-1 text-xl font-bold md:text-2xl">{learning.theme.name}</h1></div><div className="flex gap-2"><div className="flex h-10 items-center gap-2 rounded-lg border border-zinc-800 px-3 text-sm text-zinc-400"><Clock3 size={16}/>{learning.exam?`${String(Math.floor(examSeconds/60)).padStart(2,'0')}:${String(examSeconds%60).padStart(2,'0')}`:time}</div>{['math','physics'].includes(learning.subject.id)&&<button onClick={()=>setCalculatorOpen(!calculatorOpen)} className="grid h-10 w-10 place-items-center rounded-lg border border-zinc-800 text-zinc-400 hover:border-violet-500/50" title="Калькулятор"><CalculatorIcon size={17}/></button>}<div className="flex h-10 items-center gap-2 rounded-lg border border-zinc-800 px-3 text-sm"><Award size={16} className="text-violet-400"/><span>{points}</span></div></div></div>
    <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-zinc-800"><div className="h-full rounded-full bg-violet-500 transition-all" style={{width:`${progress}%`}}/></div>
    <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
      <aside className="h-fit rounded-2xl border border-zinc-800 bg-zinc-900/55 p-5"><div className="mb-4 flex items-center gap-2 text-violet-400"><BookOpen size={18}/><h2 className="text-sm font-semibold text-white">Навчальний матеріал</h2></div><p className="text-sm leading-6 text-zinc-400">{learning.theme.material}</p><h3 className="mt-5 text-xs uppercase tracking-wider text-zinc-500">Основні поняття</h3><div className="mt-2 flex flex-wrap gap-2">{learning.theme.concepts.map(c=><span key={c} className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-1 text-xs text-zinc-400">{c}</span>)}</div><h3 className="mt-5 text-xs uppercase tracking-wider text-zinc-500">Приклад</h3><p className="mt-2 rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-sm leading-6 text-zinc-400">{learning.theme.example}</p></aside>
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/55 p-5 md:p-7">
        <div className="mb-5 flex items-center justify-between"><span className="text-xs text-zinc-500">Запитання {index+1} з {learning.questions.length}</span><span className="rounded-full border border-zinc-800 px-2 py-1 text-[10px] text-zinc-500">{learning.difficulty}</span></div>
        <h2 className="text-lg font-bold leading-7 md:text-xl">{q[0]}</h2>
        <div className="mt-6 space-y-3">{q[1].map((answer,i)=>{let style='border-zinc-800 bg-zinc-950/50 hover:border-zinc-600';if(answered&&answer===q[2])style='border-emerald-500/70 bg-emerald-500/10';else if(answered&&answer===selected&&answer!==q[2])style='border-red-500/70 bg-red-500/10';return <button key={answer} disabled={answered} onClick={()=>choose(answer)} className={`flex min-h-[52px] w-full items-center gap-3 rounded-xl border px-4 text-left text-sm transition ${style}`}><span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border text-xs ${answered&&answer===q[2]?'border-emerald-500 text-emerald-400':answered&&answer===selected?'border-red-500 text-red-400':'border-zinc-700 text-zinc-500'}`}>{String.fromCharCode(65+i)}</span><span>{answer}</span>{answered&&answer===q[2]&&<Check size={17} className="ml-auto text-emerald-400"/>}</button>})}</div>
        {answered&&<div className={`mt-5 rounded-xl border p-4 ${selected===q[2]?'border-emerald-500/20 bg-emerald-500/[.07]':'border-violet-500/20 bg-violet-500/[.07]'}`}><div className="flex items-center gap-2 text-sm font-semibold">{selected===q[2]?<><Check size={17} className="text-emerald-400"/>Правильно!</>:<><AlertCircle size={17} className="text-violet-400"/>Пояснення AI-наставника</>}</div><p className="mt-2 text-sm leading-6 text-zinc-400">{q[3]}</p><button onClick={next} className="mt-4 flex h-11 items-center gap-2 rounded-lg bg-violet-600 px-4 text-sm font-semibold hover:bg-violet-500">{index+1===learning.questions.length?'Показати результат':'Наступне запитання'}<ChevronRight size={16}/></button></div>}
      </section>
    </div>
  </div>
}

function ResultsPage({result,navigate,repeat}){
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
  const [text,setText]=useState(''); const [loading,setLoading]=useState(false); const [apiError,setApiError]=useState('')
  const send=async()=>{
    if(!text.trim())return
    const userText=text.trim(); setMessages(m=>[...m,{role:'user',text:userText}]);setText('');setLoading(true);setApiError('')
    try{
      const key=localStorage.getItem('openrouter-key')||''
      const offline=localStorage.getItem('blackboard-offline')==='true'
      if(!key||offline){await new Promise(r=>setTimeout(r,450));setMessages(m=>[...m,{role:'assistant',text:offlineReply(userText,subject)}]);return}
      const response=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${key}`,'X-Title':'Blackboard AI 2.0'},body:JSON.stringify({model:'google/gemini-2.0-flash-exp',messages:[{role:'system',content:`Ти українськомовний репетитор. Враховуй предмет: ${subject?.name||'загальне навчання'}. Пояснюй просто, коротко і адаптуй до рівня школяра.`},...messages.slice(-6).map(m=>({role:m.role,content:m.text})),{role:'user',content:userText}],temperature:.7})})
      if(!response.ok)throw new Error(`Помилка API: ${response.status}`)
      const data=await response.json();setMessages(m=>[...m,{role:'assistant',text:data.choices?.[0]?.message?.content||'Не вдалося отримати відповідь.'}])
    }catch(error){setApiError(error.message);setMessages(m=>[...m,{role:'assistant',text:'Сталася помилка підключення. Спробуй перевірити ключ у налаштуваннях або увімкни автономний режим.'}])}finally{setLoading(false)}
  }
  return <div className="chat-page fade-in mx-auto flex h-[calc(100vh-72px)] max-w-[1000px] flex-col px-4 pb-4 pt-5 md:px-8">
    <div className="mb-4 flex items-center justify-between"><div><p className="text-xs text-violet-400">AI-наставник</p><h1 className="mt-1 text-2xl font-bold">Розберемо разом</h1></div>{subject&&<span className="rounded-full border border-zinc-800 px-3 py-1.5 text-xs text-zinc-400">{subject.name}</span>}</div>
    {apiError&&<div className="mb-3 flex items-center justify-between rounded-xl border border-red-500/20 bg-red-500/[.07] px-4 py-3 text-sm text-red-300"><span>{apiError}</span><button onClick={()=>localStorage.setItem('blackboard-offline','true')} className="ml-3 shrink-0 rounded-lg border border-red-500/30 px-3 py-1.5 text-xs">Автономно</button></div>}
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
      const eased=1-Math.pow(1-progress,3)
      setShown(Math.round(target*eased))
      if(progress<1)frame=requestAnimationFrame(tick)
    }
    frame=requestAnimationFrame(tick)
    return()=>cancelAnimationFrame(frame)
  },[value])
  return <span>{shown}{suffix}</span>
}

function ProgressPage({progress}){
  const average=progress.completed?Math.round((progress.accuracySum||0)/progress.completed):0
  return <div className="progress-page fade-in mx-auto max-w-[1100px] px-4 pb-16 pt-8 md:px-8 md:pt-10"><div className="mb-7"><p className="text-xs uppercase tracking-[.18em] text-violet-400">Аналітика</p><h1 className="mt-2 text-3xl font-bold">Мій прогрес</h1></div>
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[
      ['Накопичено балів',<CountUp key="points" value={progress.totalPoints||0}/>,Trophy],
      ['Завершено занять',<CountUp key="completed" value={progress.completed||0}/>,GraduationCap],
      ['Середня точність',<CountUp key="average" value={average} suffix="%"/>,Target],
      ['Досягнення',<CountUp key="achievements" value={(progress.achievements||[]).length}/>,Award],
    ].map(([label,value,Icon])=><div key={label} className="stat-card rounded-2xl border border-zinc-800 bg-zinc-900/55 p-4 md:p-5"><Icon size={20} className="mb-4 text-violet-400"/><div className="text-2xl font-bold">{value}</div><div className="mt-1 text-xs text-zinc-500">{label}</div></div>)}</div>
    <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_330px]"><section className="rounded-2xl border border-zinc-800 bg-zinc-900/55 p-5"><h2 className="mb-5 font-semibold">Прогрес за предметами</h2><div className="space-y-4">{subjects.map(subject=>{const stat=progress.subjectStats?.[subject.id];const Icon=icons[subject.icon];return stat?<div key={subject.id} className="grid grid-cols-[40px_1fr_auto] items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-lg bg-violet-500/10 text-violet-400"><Icon size={18}/></div><div><div className="mb-2 flex justify-between text-sm"><span>{subject.name}</span><span className="text-zinc-500">{stat.accuracy}%</span></div><div className="h-1.5 overflow-hidden rounded-full bg-zinc-800"><div className="h-full bg-violet-500" style={{width:`${stat.accuracy}%`}}/></div></div><span className="text-xs text-zinc-500">{stat.completed} зан.</span></div>:null})}{!Object.keys(progress.subjectStats||{}).length&&<div className="py-8 text-center text-sm text-zinc-500">Пройдіть перше заняття, щоб побачити прогрес.</div>}</div></section>
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900/55 p-5"><h2 className="mb-5 font-semibold">Досягнення</h2><div className="space-y-3">{achievementData.map(([name,desc,Icon])=>{const got=(progress.achievements||[]).includes(name);return <div key={name} className={`flex items-center gap-3 rounded-xl border p-3 ${got?'border-violet-500/30 bg-violet-500/[.08]':'border-zinc-800 opacity-50'}`}><div className="grid h-9 w-9 place-items-center rounded-lg bg-zinc-800"><Icon size={17} className={got?'text-violet-400':'text-zinc-500'}/></div><div><div className="text-sm font-semibold">{name}</div><div className="mt-0.5 text-xs text-zinc-500">{desc}</div></div>{got&&<Check size={16} className="ml-auto text-emerald-400"/>}</div>})}</div></section></div>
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
    {filtered.length?<div className="grid gap-4 md:grid-cols-2">{filtered.map(note=><article key={note.id} className="rounded-2xl border border-zinc-800 bg-zinc-900/55 p-5"><div className="flex items-start justify-between"><div><h2 className="font-semibold">{note.title}</h2><p className="mt-1 text-xs text-zinc-500">{new Date(note.createdAt).toLocaleDateString('uk-UA')}</p></div><div className="flex gap-1"><button onClick={()=>setDraft(note)} className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-800 text-zinc-400"><FileText size={15}/></button><button onClick={()=>remove(note.id)} className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-800 text-red-400"><Trash2 size={15}/></button></div></div><p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-zinc-400">{note.content}</p></article>)}</div>:<div className="rounded-2xl border border-zinc-800 py-16 text-center text-sm text-zinc-500">Тут з’являться твої конспекти.</div>}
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

function MusicModal({close}) {
  const [query,setQuery]=useState('')
  const [tracks,setTracks]=useState([])
  const [queue,setQueue]=useState([])
  const [current,setCurrent]=useState(null)
  const [loading,setLoading]=useState(false)
  const [error,setError]=useState('')
  const [isPlaying,setIsPlaying]=useState(false)
  const [progress,setProgress]=useState(0)
  const [duration,setDuration]=useState(0)
  const [volume,setVolume]=useState(()=>Number(localStorage.getItem('blackboard-music-volume')||0.8))
  const [repeat,setRepeat]=useState('off')
  const [favorites,setFavorites]=useState(()=>{try{return JSON.parse(localStorage.getItem('blackboard-music-favorites')||'[]')}catch{return []}})
  const [view,setView]=useState('search')
  const [playlists,setPlaylists]=useState(()=>{try{return JSON.parse(localStorage.getItem('blackboard-music-playlists')||'[]')}catch{return []}})
  const [activePlaylistId,setActivePlaylistId]=useState(null)
  const [playlistName,setPlaylistName]=useState('')
  const audioRef=useRef(null)
  const streamFallbackRef=useRef([])
  const streamFallbackIndexRef=useRef(0)
  const streamTimeoutRef=useRef(null)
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
    const time=()=>{setProgress(duration?audio.currentTime/duration*100:0)}
    const loaded=()=>{
      if(streamTimeoutRef.current)window.clearTimeout(streamTimeoutRef.current)
      setDuration(Number.isFinite(audio.duration)&&audio.duration>0?audio.duration:(current?.duration||0))
    }
    const durationChanged=()=>loaded()
    const playing=()=>setIsPlaying(true)
    const paused=()=>setIsPlaying(false)
    const failed=()=>{
      const nextIndex=streamFallbackIndexRef.current+1
      const fallbacks=streamFallbackRef.current
      if(nextIndex<fallbacks.length){
        streamFallbackIndexRef.current=nextIndex
        audio.src=fallbacks[nextIndex]
        audio.load()
        void audio.play().catch(()=>{})
        return
      }
      setError('Не вдалося завантажити повний трек з доступних джерел. Спробуй інший трек.')
    }
    const ended=()=>{
      setIsPlaying(false)
      if(repeat==='one'&&current){play(current)}
      else if(queue.length>0&&current){
        const index=queue.findIndex(track=>track.id===current.id)
        if(index>=0)play(queue[(index+1+queue.length)%queue.length])
      }
    }
    audio.addEventListener('timeupdate',time)
    audio.addEventListener('loadedmetadata',loaded)
    audio.addEventListener('durationchange',durationChanged)
    audio.addEventListener('ended',ended)
    audio.addEventListener('play',playing)
    audio.addEventListener('pause',paused)
    audio.addEventListener('error',failed)
    return()=>{
      audio.removeEventListener('timeupdate',time)
      audio.removeEventListener('loadedmetadata',loaded)
      audio.removeEventListener('durationchange',durationChanged)
      audio.removeEventListener('ended',ended)
      audio.removeEventListener('play',playing)
      audio.removeEventListener('pause',paused)
      audio.removeEventListener('error',failed)
      if(streamTimeoutRef.current)window.clearTimeout(streamTimeoutRef.current)
    }
  },[duration,repeat,current,queue])
  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-end bg-black/60 p-0 backdrop-blur-sm md:p-5" onMouseDown={event=>event.target===event.currentTarget&&close()}>
      <div className="fade-in flex h-[82vh] w-full max-w-md flex-col rounded-t-3xl border border-zinc-800 bg-[#18181b] p-5 md:rounded-2xl">
        <div className="mb-5 flex items-center justify-between">
          <div><p className="text-xs text-violet-400">Навчальний фон</p><h2 className="mt-1 text-lg font-bold">Музичний плеєр</h2></div>
          <button onClick={close} className="grid h-9 w-9 place-items-center rounded-lg border border-zinc-800" aria-label="Закрити плеєр"><X size={17}/></button>
        </div>
        <div className="flex gap-2">
          <input value={query} onChange={event=>setQuery(event.target.value)} onKeyDown={event=>event.key==='Enter'&&search()} placeholder="Назва пісні або виконавець..." className="h-11 flex-1 rounded-xl border border-zinc-800 bg-zinc-950 px-3 text-sm outline-none"/>
          <button onClick={search} className="grid h-11 w-11 place-items-center rounded-xl bg-violet-600" title="Шукати" aria-label="Шукати"><Search size={17}/></button>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl border border-zinc-800 bg-zinc-950/60 p-1">
          {[['search','Пошук'],['favorites','Обране'],['playlists','Плейлисти']].map(([id,label])=><button key={id} type="button" onClick={()=>setView(id)} className={`h-9 rounded-lg text-xs transition ${view===id?'bg-violet-500/15 text-violet-300':'text-zinc-500 hover:text-zinc-300'}`}>{label}</button>)}
        </div>
        {error&&<div className="mt-3 rounded-xl border border-zinc-800 bg-zinc-950/50 px-3 py-2 text-xs text-zinc-400">{error}</div>}
        <div className="mt-4 flex-1 space-y-2 overflow-y-auto">
          {view==='playlists' ? (
            <div className="space-y-3">
              <div className="flex gap-2">
                <input value={playlistName} onChange={event=>setPlaylistName(event.target.value)} onKeyDown={event=>event.key==='Enter'&&createPlaylist()} placeholder="Назва нового плейлиста" className="h-10 flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3 text-sm outline-none"/>
                <button type="button" onClick={createPlaylist} className="grid h-10 w-10 place-items-center rounded-lg bg-violet-600" aria-label="Створити плейлист"><Plus size={16}/></button>
              </div>
              {playlists.length===0&&<div className="py-10 text-center text-sm text-zinc-500">Створіть перший плейлист.</div>}
              {playlists.map(playlist=><div key={playlist.id} className="rounded-xl border border-zinc-800 p-3">
                <div className="flex items-center justify-between gap-3">
                  <button type="button" onClick={()=>setActivePlaylistId(activePlaylistId===playlist.id?null:playlist.id)} className="min-w-0 flex-1 text-left"><div className="truncate text-sm font-semibold">{playlist.name}</div><div className="mt-1 text-xs text-zinc-500">{playlist.tracks.length} треків</div></button>
                  {current&&<button type="button" onClick={()=>addToActivePlaylist(current)} className="rounded-lg border border-violet-500/30 px-2 py-1 text-xs text-violet-300" title="Додати поточний трек">+ трек</button>}
                  <button type="button" onClick={()=>deletePlaylist(playlist.id)} className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-800 text-zinc-500" aria-label="Видалити плейлист"><X size={14}/></button>
                </div>
                {activePlaylistId===playlist.id&&playlist.tracks.map(track=><button key={track.id} type="button" onClick={()=>play(track)} className="mt-2 flex w-full items-center gap-3 rounded-lg border border-zinc-800 p-2 text-left"><div className="min-w-0 flex-1"><div className="truncate text-xs font-semibold">{track.title}</div><div className="truncate text-[10px] text-zinc-500">{track.artist}</div></div><Play size={14}/></button>)}
              </div>)}
            </div>
          ) : view==='favorites' ? (
            favorites.length===0 ? <div className="py-10 text-center text-sm text-zinc-500">У обраному пока немає треків.</div> :
            favorites.map(track=><div key={track.id} onClick={()=>play(track)} className="flex cursor-pointer items-center gap-3 rounded-xl border border-zinc-800 p-3"><div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">{track.title}</div><div className="mt-1 truncate text-xs text-zinc-500">{track.artist}</div></div><button type="button" onClick={event=>{event.stopPropagation();toggleFavorite(track)}} className="text-violet-300" aria-label="Видалити з обраного">♥</button><Play size={16}/></div>)
          ) : (
            <>
          {loading&&<div className="py-8 text-center text-sm text-zinc-500">Шукаю музику...</div>}
          {!loading&&tracks.map(track=><div
            key={track.id}
            onClick={()=>play(track)}
            className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border p-3 text-left ${current?.id===track.id?'border-violet-500/40 bg-violet-500/10':'border-zinc-800 hover:border-zinc-700'}`}
            role="button"
            tabIndex={0}
            onKeyDown={event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();play(track)}}}
          >
            {track.artwork?<img src={track.artwork} alt="" className="h-11 w-11 rounded-lg bg-zinc-800 object-cover"/>:<div className="grid h-11 w-11 place-items-center rounded-lg bg-zinc-800"><Music size={16}/></div>}
            <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">{track.title}</div><div className="mt-1 truncate text-xs text-zinc-500">{track.artist}</div></div>
            <button type="button" onClick={event=>{event.stopPropagation();toggleFavorite(track)}} className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border ${favorites.some(item=>item.id===track.id)?'border-violet-500/40 bg-violet-500/10 text-violet-300':'border-zinc-800 text-zinc-500'}`} aria-label="Обране">♥</button>
            <Play size={16} className="shrink-0"/>
          </div>)}
          </>
          )}
        </div>
        {current&&<div className="mt-3 border-t border-zinc-800 pt-3">
          <div className="mb-2 flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">{current.title}</div><div className="mt-0.5 truncate text-xs text-zinc-500">{current.artist}</div></div>
            <button type="button" onClick={()=>toggleFavorite(current)} className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border ${favorites.some(item=>item.id===current.id)?'border-violet-500/40 bg-violet-500/10 text-violet-300':'border-zinc-800 text-zinc-500'}`} aria-label="Обране">♥</button>
          </div>
          <input type="range" min="0" max="100" value={progress} onChange={event=>seek(Number(event.target.value))} className="music-range w-full" aria-label="Прогрес треку"/>
          <div className="mt-1 flex justify-between text-[10px] text-zinc-500"><span>{formatTime(duration*progress/100)}</span><span>{formatTime(duration)}</span></div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <button type="button" onClick={()=>setRepeat(repeat==='off'?'all':repeat==='all'?'one':'off')} className={`h-9 w-9 rounded-lg border text-xs ${repeat==='off'?'border-zinc-800 text-zinc-500':'border-violet-500/40 text-violet-300'}`} aria-label="Повтор">{repeat==='one'?'1':'↻'}</button>
            <div className="flex items-center gap-2">
              <button type="button" onClick={()=>moveTrack(-1)} className="grid h-9 w-9 place-items-center rounded-lg border border-zinc-800 text-zinc-400" aria-label="Попередній трек"><SkipBack size={16}/></button>
              <button type="button" onClick={togglePlay} className="grid h-11 w-11 place-items-center rounded-full bg-violet-600 text-white shadow-[0_10px_28px_rgba(139,53,255,.30)]" aria-label={isPlaying?'Пауза':'Відтворити'}>{isPlaying?<Pause size={18} fill="currentColor"/>:<Play size={18} fill="currentColor"/>}</button>
              <button type="button" onClick={()=>moveTrack(1)} className="grid h-9 w-9 place-items-center rounded-lg border border-zinc-800 text-zinc-400" aria-label="Наступний трек"><SkipForward size={16}/></button>
            </div>
            <input type="range" min="0" max="1" step="0.05" value={volume} onChange={event=>setVolume(Number(event.target.value))} className="music-range w-20" aria-label="Гучність"/>
          </div>
        </div>}
        <audio ref={audioRef} preload="metadata"/>
      </div>
    </div>
  )
}

function hexToRgb(hex){
  const clean=hex.replace('#','')
  if(!/^[0-9a-f]{6}$/i.test(clean))return null
  return [parseInt(clean.slice(0,2),16),parseInt(clean.slice(2,4),16),parseInt(clean.slice(4,6),16)]
}

function applyAccent(hex){
  const rgb=hexToRgb(hex)
  if(!rgb)return
  const [r,g,b]=rgb
  document.documentElement.style.setProperty('--accent',`#${hex.replace('#','').toLowerCase()}`)
  document.documentElement.style.setProperty('--accent-rgb',`${r}, ${g}, ${b}`)
  document.documentElement.style.setProperty('--accent-hue',String(Math.round(rgbToHue(r,g,b))))
  localStorage.setItem('blackboard-accent',hex)
}

function rgbToHue(r,g,b){
  r/=255;g/=255;b/=255
  const max=Math.max(r,g,b),min=Math.min(r,g,b)
  if(max===min)return 0
  let hue
  if(max===r)hue=(g-b)/(max-min)+(g<b?6:0)
  if(max===g)hue=(b-r)/(max-min)+2
  if(max===b)hue=(r-g)/(max-min)+4
  return ((hue*60)%360+360)%360
}

function hslToHex(hue){
  hue=((hue%360)+360)%360
  const sat=.72,light=.58
  const c=(1-Math.abs(2*light-1))*sat
  const x=c*(1-Math.abs((hue/60)%2-1))
  const m=light-c/2
  let r=0,g=0,b=0
  if(hue<60)[r,g,b]=[c,x,0]
  else if(hue<120)[r,g,b]=[x,c,0]
  else if(hue<180)[r,g,b]=[0,c,x]
  else if(hue<240)[r,g,b]=[0,x,c]
  else if(hue<300)[r,g,b]=[x,0,c]
  else[r,g,b]=[c,0,x]
  return '#'+[r,g,b].map(value=>Math.round((value+m)*255).toString(16).padStart(2,'0')).join('')
}

function resolveAccentQuery(query){
  const text=query.trim().toLowerCase()
  if(/^#[0-9a-f]{6}$/i.test(text))return text
  const hex=text.match(/(?:^|[^a-z])([0-9a-f]{6})(?:$|[^a-z])/i)?.[1]
  if(hex)return `#${hex}`
  const numeric=text.match(/^(?:hue[:\s]*)?(\d{1,3})$/)
  if(numeric)return hslToHex(Number(numeric[1]))
  const colors={
    violet:265, фіолетовий:265, фіолетова:265, purple:265,
    blue:220, синій:220, блакитний:198, sky:198, cyan:185,
    teal:174, бирюзовий:174, зеленый:142, зелений:142, green:142,
    lime:82, yellow:48, жовтий:48, gold:42, orange:28, помаранчевий:28,
    red:355, червоний:355, pink:335, рожевий:335, lavender:268,
  }
  for(const [name,hue] of Object.entries(colors)){
    if(text.includes(name))return hslToHex(hue)
  }
  const hash=[...text].reduce((value,char)=>((value<<5)-value+char.charCodeAt(0))|0,0)
  return hslToHex(Math.abs(hash)%360)
}

function BackgroundPicker({close}){
  const popular=[
    ['Фіолетовий','#8b35ff'],['Класичний синій','#4f46e5'],['Небесний','#38bdf8'],['Бірюзовий','#14b8a6'],
    ['Зелений','#22c55e'],['Лаймовий','#84cc16'],['Жовтий','#eab308'],['Помаранчевий','#f97316'],
    ['Червоний','#ef4444'],['Рожевий','#ec4899'],['Фуксія','#d946ef'],['Графітовий','#64748b'],
  ]
  const [query,setQuery]=useState('')
  const [current,setCurrent]=useState(()=>localStorage.getItem('blackboard-accent')||'#8b35ff')
  useEffect(()=>applyAccent(current),[current])
  const select=(hex)=>{setCurrent(hex);applyAccent(hex)}
  const found=query.trim()?resolveAccentQuery(query):null
  return <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm md:items-center md:p-4" onMouseDown={event=>event.target===event.currentTarget&&close()}>
    <div className="fade-in max-h-[92vh] w-full overflow-y-auto rounded-t-3xl border border-zinc-800 bg-[#18181b] p-5 md:max-w-[560px] md:rounded-2xl md:p-6">
      <div className="mb-6 flex items-center justify-between"><div><p className="text-xs text-violet-400">Зовнішній вигляд</p><h2 className="mt-1 text-xl font-bold">Тема фону</h2></div><button onClick={close} className="grid h-9 w-9 place-items-center rounded-lg border border-zinc-800 text-zinc-400"><X size={18}/></button></div>
      <p className="mb-3 text-xs leading-5 text-zinc-500">Обери популярний колір або знайди будь-який відтінок за назвою, HEX або числом 0–359.</p>
      <div className="relative mb-4"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16}/><input value={query} onChange={event=>setQuery(event.target.value)} onKeyDown={event=>event.key==='Enter'&&found&&select(found)} placeholder="Наприклад: lavender, синій, #d946ef, 270" className="h-11 w-full rounded-xl border border-zinc-800 bg-zinc-950 pl-10 pr-4 text-sm outline-none focus:border-violet-500/60"/></div>
      {found&&<button onClick={()=>select(found)} className="mb-4 flex w-full items-center gap-3 rounded-xl border border-zinc-800 p-3 text-left"><span className="h-10 w-10 rounded-lg border border-white/10" style={{background:found}}/><div><div className="text-sm font-semibold">Знайдено відтінок</div><div className="mt-0.5 text-xs text-zinc-500">{found}</div></div><Check size={16} className="ml-auto text-violet-400"/></button>}
      <p className="mb-2 text-[10px] uppercase tracking-[.18em] text-zinc-500">Популярні кольори</p>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">{popular.map(([name,hex])=><button key={hex} onClick={()=>select(hex)} className={`rounded-xl border p-2 text-left ${current.toLowerCase()===hex?'border-white/50 bg-white/[.06]':'border-zinc-800 hover:border-zinc-600'}`}><span className="block h-10 rounded-lg" style={{background:`linear-gradient(135deg, ${hex}, ${hex}55)`}}/><span className="mt-2 block truncate text-xs text-zinc-300">{name}</span></button>)}</div>
    </div>
  </div>
}

function SettingsModal({close}){
  const [key,setKey]=useState(()=>localStorage.getItem('openrouter-key')||'')
  const [offline,setOffline]=useState(()=>localStorage.getItem('blackboard-offline')==='true')
  const [model,setModel]=useState(()=>localStorage.getItem('openrouter-model')||'openrouter/free')
  const [test,setTest]=useState('')
  const save=()=>{localStorage.setItem('openrouter-key',key);localStorage.setItem('openrouter-model',model);localStorage.setItem('blackboard-offline',offline?'true':'false');setTest('Налаштування збережено')}
  const check=async()=>{
    if(!key.trim()){setTest('Введіть API-ключ');return}
    setTest('Перевіряємо...')
    try{const r=await fetch('https://openrouter.ai/api/v1/models',{headers:{Authorization:`Bearer ${key.trim()}`}});setTest(r.ok?'Підключення успішне':'Ключ відхилено або виникла помилка') }catch{setTest('Не вдалося перевірити підключення')}
  }
  return <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm md:items-center md:p-4" onMouseDown={e=>e.target===e.currentTarget&&close()}>
    <div className="fade-in max-h-[92vh] w-full overflow-y-auto rounded-t-3xl border border-zinc-800 bg-[#18181b] p-5 md:max-w-[560px] md:rounded-2xl md:p-6">
      <div className="mb-6 flex items-center justify-between"><div><p className="text-xs text-violet-400">Платформа</p><h2 className="mt-1 text-xl font-bold">Налаштування</h2></div><button onClick={close} className="grid h-9 w-9 place-items-center rounded-lg border border-zinc-800 text-zinc-400"><X size={18}/></button></div>
      <div className="space-y-5">
        <section className="rounded-xl border border-zinc-800 p-4"><div className="mb-3 flex items-center gap-2"><ShieldCheck size={18} className="text-violet-400"/><h3 className="text-sm font-semibold">OpenRouter API</h3></div><p className="mb-3 text-xs leading-5 text-zinc-500">Ключ зберігатиметься лише в цьому браузері в LocalStorage. Для безпечного продакшн-середовища краще передати запити через сервер.</p><input type="password" value={key} onChange={e=>setKey(e.target.value)} placeholder="sk-or-v1-..." className="h-11 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 text-sm outline-none focus:border-violet-500/60"/><div className="mt-3 flex gap-2"><button onClick={check} className="h-10 rounded-lg border border-zinc-700 px-3 text-xs hover:border-zinc-500">Перевірити підключення</button><button onClick={save} className="h-10 rounded-lg bg-violet-600 px-3 text-xs font-semibold hover:bg-violet-500">Зберегти ключ</button></div></section>
        <section className="rounded-xl border border-zinc-800 p-4"><div className="mb-3 flex items-center gap-2"><Bot size={18} className="text-violet-400"/><h3 className="text-sm font-semibold">AI-модель</h3></div><select value={model} onChange={e=>setModel(e.target.value)} className="h-11 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 text-sm outline-none"><option value="openrouter/free">OpenRouter Free</option><option value="google/gemini-2.0-flash-exp:free">Gemini 2.0 Flash Free</option><option value="meta-llama/llama-3.3-70b-instruct:free">Llama 3.3 70B Free</option><option value="deepseek/deepseek-r1:free">DeepSeek R1 Free</option></select></section>
        <section className="flex items-center justify-between rounded-xl border border-zinc-800 p-4"><div><h3 className="text-sm font-semibold">Автономний режим</h3><p className="mt-1 text-xs text-zinc-500">Навчання без запиту до зовнішнього AI</p></div><button onClick={()=>setOffline(!offline)} className={`relative h-6 w-11 rounded-full transition ${offline?'bg-violet-600':'bg-zinc-700'}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${offline?'left-6':'left-1'}`}/></button></section>
        {test&&<div className="rounded-lg border border-zinc-800 px-3 py-2 text-xs text-zinc-400">{test}</div>}
      </div>
    </div>
  </div>
}

export default App
