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
    {name:'Дроби та відсотки', description:'Порівняння дробів, відсотків та задач на пропорції.', material:'Дріб показує частину цілого. Щоб знайти відсоток від числа, переведіть відсоток у десятковий дріб і помножіть на число.', concepts:['чисельник','знаменник','відсоток','пропорція'], example:'25% від 80 дорівнює 0,25 · 80 = 20.'},
    {name:'Лінійні рівняння', description:'Розв’язування рівнянь і перевірка коренів.', material:'Рівняння має однакові значення ліворуч і праворуч від знака рівності. Метою є знайти невідоме число, виконуючи однакові перетворення з обома частинами.', concepts:['корінь рівняння','коефіцієнт','змінна'], example:'Для 3x − 6 = 9 маємо 3x = 15, тому x = 5.'},
  ]},
  { id:'history', name:'Історія України', description:'Минуле України та формування державності.', icon:'history', themes:[
    {name:'Київська Русь', description:'Утворення, розквіт і спадок Русі-України.', material:'Київська Русь — середньовічна держава у Східній Європі. Утворення Русі пов’язане з діяльністю династії Рюриковичів, а правління Ярослава Мудрого належить до періоду розквіту.', concepts:['Рюриковичі','Ярослав Мудрий','Руська правда'], example:'«Руська правда» Ярослава Мудрого містила норми судового права.'},
    {name:'Козацька доба', description:'Козацтво, Військо Запорозьке та гетьманщина.', material:'Козацтво стало важливим чинником захисту українських земель. Запорозька Січ була козацькою організацією з військовою і політичною самоврядностісті.', concepts:['Січ','гетьман','Військо Запорозьке'], example:'Богдан Хмельницький очолював Національно-визвольну війну.'},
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
    {name:'Хімічні реакції', description:'Типи реакцій і збереження маси.', material:'Під час хімічної реакції атоми перебудовуються в молекули й речовини. Масу речовин до реакції дорівнює маși продуктів.', concepts:['реагент','продукт','валентність','умови реакції'], example:'2H₂ + O₂ → 2H₂O.'},
  ]},
  { id:'biology', name:'Біологія', description:'Живі організми, клітини та екосистеми.', icon:'biology', themes:[
    {name:'Клітина', description:'Будова рослинної й тваринної клітини.', material:'Клітина — основна структурна одиниця життя. У ядрі міститься генетична інформація, а органели виконують різні життєві функції.', concepts:['ядре','цитоплазма','оболонка','мітохондрії'], example:'Хлоропласти у рослинної клітини беруть участь у фотосинтезі.'},
    {name:'Екосистеми', description:'Ланцюги живлення та взаємозв’язки.', material:'Екосистема — спільнота живих організмів і середовища їх існування. Енергія у ланцюзі живлення передається від продуцентів до споживачів.', concepts:['продуценти','консументи','редуценти','ланцюг живлення'], example:'Трава → коник → жаба → змія.'},
  ]},
  { id:'geography', name:'Географія', description:'Природа Землі, карта та населення.', icon:'geography', themes:[
    {name:'Географічні координати', description:'Широта, довгота й положення об’єктів.', material:'Географічна широта визначає відстань на північ або південь від екватора. Довгота визначає положення на схід або захід від нульового меридіана.', concepts:['екватор','меридіан','паралель','довгота'], example:'Київ розташований приблизно на 50° пн. ш. і 30° сх. д.'},
    {name:'Клімат', description:'Пояси освітленості та кліматичні чинники.', material:'Клімат — багаторічний режим погоди в місцевості. На нього впливає широта, рельєф, морські течії та близькість океану.', concepts:['температура','опади','атмосферний тиск','вологість'], example:'У морському кліматі коливання температур менш різкі.'},
  ]},
  { id:'informatics', name:'Інформатика', description:'Алгоритми, дані та програмування.', icon:'informatics', themes:[
    {name:'Алгоритми', description:'Послідовність кроків для розв’язання задачі.', material:'Алгоритм — скінченна послідовність команд для отримання результату. Добрий алгоритм має зрозумілі кроки, умови завершення й єдину мету.', concepts:['послідовність','гілка','цикл','команда'], example:'Алгоритм пошуку максимального числа перевіряє кожне значення списку.'},
    {name:'Системи числення', description:'Двійкова та десяткова системи.', material:'У двійковій системі є лише цифри 0 і 1. Кожен розряд двійкового числа має вагу степені числа 2.', concepts:['розряд','біт','байт','основа системи'], example:'Двійкове число 101 дорівнює 1·4 + 0·2 + 1·1 = 5.'},
  ]},
  { id:'world', name:'Всесвітня історія', description:'Культури та події світової історії.', icon:'world', themes:[
    {name:'Давні цивілізації', description:'Межиріччя, Єгипет та античні міста.', material:'Перші міські цивілізації виникли біля великих річок. Їєн досягненням були писемність, поливне землеробство, закони та монументальна архітектура.', concepts:['Межиріччя','клинопис','Ніл','поліс'], example:'Клинопис — одна з найдавніших систем письма у Месопотамії.'},
    {name:'Середньовіччя', description:'Феодальні відносини і середньовічні держави.', material:'У середньовічній Європі феодальні відносини пов’язують короля, васалів і селянина. Середньовічні міста поступово набувають економічної автономії.', concepts:['феодалізм','васал','цех','хрестові походи'], example:'Васал отримував лен за військову службу сеньору.'},
  ]},
  { id:'civics', name:'Громадянська освіта', description:'Права, обов’язки та демократичні цінності.', icon:'civics', themes:[
    {name:'Права людини', description:'Основні права та свободи громадян.', material:'Права людини належать кожному від народження й мають поважатися державою. До основних належать право на життя, освіту, свободу думки та захист приватності.', concepts:['гідність','рівність','свобода','відповідальність'], example:'Конвенція ООН про права дитини захищає права дітей.'},
    {name:'Демократія', description:'Вибори, участь і верховенство права.', material:'Демократія передбачає участь громадян у прийнятті рішень та дотримання прав меншості. Вибори мають бути вільними, чесними й регулярними.', concepts:['вибори','парламент','суспільний договір','закон'], example:'Громадяни можуть впливати на рішення через вибори та громадські ініціативи.'},
  ]},
  { id:'foreign', name:'Зарубіжна література', description:'Классичні й сучасні світові твори.', icon:'foreign', themes:[
    {name:'Антична міфологія', description:'Міфи Давньої Греції та символи героїв.', material:'Античні міфи пояснювали явища світу й передавали моральні уроки. Герої міфів долають випробування завдяки хоробрості й розуму.', concepts:['міф','герой','олімпійські боги','алегорія'], example:'Геракл проходив дванадцять подвигів як випробування.'},
    {name:'Казка і фольклор', description:'Сюжетні мотиви народних казок.', material:'Фольклорна казка передає народні уявлення про добро, справедливість і розум. Повторення подій і магічні числа створюють своєрідний ритм сюжету.', concepts:['казковий світ','повтор','міжнародний сюжет','мораль'], example:'У багатьох казках герой триразово долає випробування.'},
  ]},
  { id:'astronomy', name:'Астрономія', description:'Планети, зорі та будова Всесвіту.', icon:'astronomy', themes:[
    {name:'Сонячна система', description:'Планети, супутники й малі тіла.', material:'Сонячна система складається зі Сонця та небесних тіл, що рухаються навколо нього під дією гравітації. Планети поділяють на внутрішні кам’яні й зовнішні газові.', concepts:['планета','супутник','астероїд','комета'], example:'Земля — третя планета від Сонця.'},
    {name:'Зорі', description:'Будова зорі й їхня еволюція.', material:'Зорі — розжарені небесні кулі, у яких проходять термоядерні реакції. Основна характеристика зорі — спектральний класс, пов’язаний з температурою.', concepts:['спектр',' світність','червоний гігант','білий карлик'], example:'Сонце належить до жовтих карликів головної послідовності.'},
  ]},
]

const defaultProgress = {
  totalPoints:0, lessonsCompleted:0, answered:0, correct:0,
  bestStreak:0, bySubject:{}, unlockedAchievements:{},
  activeDays:[], dailyAnswered:{}, perfectLessons:0,
  totalSeconds:0, hardCorrect:0, bestQuickRound:0,
  nightAnswers:0, dawnAnswers:0, dailyCorrect:{},
  dailySubjects:{}, dailyQuests:{date:'', ids:[], rewardsClaimed:[]},
  examLessons:0, examPerfect:0, mistakeSessions:0, mistakePerfect:0
}

function readProgress(){
  try {
    const raw = localStorage.getItem('blackboard-ai-2:progress')
    if (!raw) return defaultProgress
    const parsed = JSON.parse(raw)
    return {
      totalPoints: parsed.totalPoints ?? 0,
      lessonsCompleted: parsed.lessonsCompleted ?? 0,
      answered: parsed.answered ?? 0,
      correct: parsed.correct ?? 0,
      bestStreak: parsed.bestStreak ?? 0,
      bySubject: parsed.bySubject ?? {},
      unlockedAchievements: parsed.unlockedAchievements ?? {},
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
    }
  } catch {
    return defaultProgress
  }
}

function saveProgress(progress) {
  localStorage.setItem('blackboard-ai-2:progress', JSON.stringify(progress))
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

  useEffect(()=>saveProgress(progress),[progress])
  useEffect(()=>{
    const saved=localStorage.getItem('blackboard-accent')||'#8b35ff'
    applyAccent(saved)
  },[])

  const navigate=(next)=>{ setPage(next); setMobileOpen(false); window.scrollTo({top:0,behavior:'smooth'}) }

  const chooseSubject=(subject)=>{ setSelectedSubject(subject); setSelectedTheme(subject.themes[0]); navigate('theme') }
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
      const achievements = [...(prev.achievements || [])]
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
    // Apply accent color logic
    document.documentElement.style.setProperty('--accent', accent)
    document.documentElement.style.setProperty('--accent-rgb', `${accent.split('-')[1]||'139'},${accent.split('-')[2]||'53'},${accent.split('-')[3]||'255'}`)
    document.documentElement.style.setProperty('--accent-hue', Number(accent.split('-')[0])||265)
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
        <div className="hero-illustration-card absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rotate-6 rounded-[2rem] border border-zinc-900 bg-zinc-900/80 p-5 shadow-2xl">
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
        ['subject','Працювати з 2 предметами',Math.min(Object.keys(progress.bySubject||{}).length,2),2,25],
      ].map(([id,title,value,target,reward])=><div key={id} className="quest-card rounded-xl border border-zinc-800 bg-zinc-950/40 p-4"><div className="flex items-center justify-between text-sm"><span>{title}</span><span className="text-xs text-violet-300">+{reward}</span></div><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-zinc-800"><div className="h-full rounded-full bg-violet-500" style={{width:`${Math.round(value/target*100)}%`}}/></div><div className="mt-2 text-xs text-zinc-500">{value}/{target}</div></div>)}</div>
    </section>

    <section className="mt-12">
      <div className="mb-5 flex items-end justify-between"><div><p className="text-xs uppercase tracking-[.18em] text-violet-400">Навчальні напрями</p><h2 className="mt-2 text-2xl font-bold">Популярні предмети</h2></div><button onClick={()=>navigate('subjects')} className="hidden text-sm text-zinc-400 hover:text-white sm:block">Усі предмети →</button></div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {popular.map((subject)=>{const Icon=icons[subject.icon];return <button key={subject.id} onClick={()=>navigate('subjects')} className="subject-card card-hover flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-left"><div className="subject-card-icon grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-violet-500/10 text-violet-400"><Icon size={23}/></div><div><h3 className="font-semibold">{subject.name}</h3><p className="mt-1 line-clamp-1 text-xs text-zinc-500">{subject.description}</p></div><ChevronRight size={17} className="subject-card-arrow ml-auto shrink-0 text-zinc-600"/></button>})}
      </div>
    </section>
    <section className="mt-12 grid gap-3 md:grid-cols-3">
      {[['Персональний темп','Навчайся тоді, коли тобі зручно',Clock3],['Розумні пояснення','Отримуй зрозумілі приклади від AI.',Bot],['Відстеження прогресу','Бач прогрес і розвивай сильні сторони.',Trophy]].map(([title,text,Icon])=><div key={title} className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5"><Icon size={22} className="mb-4 text-violet-400"/><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-zinc-500">{text}</p></div>)}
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
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs text-violet-400">{learning.subject.name}</p><h1 className="mt-1 text-xl font-bold md:text-2xl">{learning.theme.name}</h1></div><div className="flex gap-2"><div className="flex h-10 items-center gap-2 rounded-lg border border-zinc-800 px-3 text-sm text-zinc-400"><Clock3 size={16}/>{learning.exam?`${String(Math.floor(examSeconds/60)).padStart(2,'0)}:${String(examSeconds%60).padStart(2,'0')}`:time}</div>{['math','physics'].includes(learning.subject.id)&&<button onClick={()=>setCalculatorOpen(!calculatorOpen)} className="grid h-10 w-10 place-items-center rounded-lg border border-zinc-800 text-zinc-400 hover:border-violet-500/50" title="Калькулятор"><CalculatorIcon size={17}/></button>}<div className="flex h-10 items-center gap-2 rounded-lg border border-zinc-800 px-3 text-sm"><Award size={16} className="text-violet-400"/><span>{points}</span></div></div></div>
    <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-zinc-800"><div className="h-full rounded-full bg-violet-500 transition-all" style={{width:`${progress}%`}}/></div>
    <div className="grid gap-5 lg:grid-cols-[280px_1fr]">