export type Lang = 'en' | 'ru' | 'he';

export const langNames: Record<Lang, string> = {
  en: 'English',
  ru: 'Русский',
  he: 'עברית',
};

export const langFlags: Record<Lang, string> = {
  en: '🇬🇧',
  ru: '🇷🇺',
  he: '🇮🇱',
};

export const isRTL = (lang: Lang) => lang === 'he';

// ---- FULL TRANSLATION DICTIONARY ----
const t: Record<Lang, Record<string, string>> = {
  en: {
    // App
    appName: 'Inner Calm',
    appSubtitle: 'Bilateral stimulation for stress relief, inspired by EMDR therapy. Calm your nervous system in seconds.',
    appFree: 'Free & private. No account needed.',
    beginSession: 'Begin Session',
    disclaimer: 'Important: This tool provides bilateral stimulation for stress relief and nervous system calming. It is not a substitute for professional EMDR therapy. If you have complex trauma, PTSD, or dissociative symptoms, please work with a licensed EMDR therapist. Safe for all ages when used for general stress relief.',
    footer: 'Bilateral stimulation tool for stress relief. Not a substitute for professional therapy.',
    credits: 'Open Source on GitHub',

    // Language
    language: 'Language',

    // Navigation
    back: 'Back',
    setup: 'Setup',
    paused: 'Paused',

    // Session types
    chooseSession: 'Choose Your Session',
    quickCalm: 'Quick Calm',
    quickCalmDesc: 'Bilateral stimulation with ambient sounds for instant stress relief. Great for anxiety, overwhelming moments, or daily reset.',
    butterflyHug: 'Butterfly Hug',
    butterflyHugDesc: 'Guided self-tapping technique used in EMDR therapy. Cross your arms and tap alternating shoulders in rhythm.',
    breatheReset: 'Breathe & Reset',
    breatheResetDesc: '4-7-8 breathing combined with bilateral stimulation. Deeply calming for nervous system regulation.',
    safePlace: 'Safe Place',
    safePlaceDesc: 'Visualize your calm, safe place while receiving gentle bilateral stimulation. Build inner resources and stability.',
    blsOnly: 'BLS Only',
    blsOnlyDesc: 'Pure bilateral stimulation without extras. For those familiar with EMDR who want direct control.',

    // BLS Modes
    stimulationMode: 'Stimulation Mode',
    eyeMovement: 'Eye Movement',
    followDot: 'Follow the dot',
    audioTones: 'Audio Tones',
    alternatingLR: 'Alternating L/R',
    butterflyTap: 'Butterfly Hug',
    selfTapGuide: 'Self-tapping guide',
    combined: 'Combined',
    visualAudio: 'Visual + Audio',

    // Controls
    speed: 'Speed',
    slow: 'Slow',
    fast: 'Fast',
    toneVolume: 'Tone Volume',
    tonePitch: 'Tone Pitch',
    deep: 'Deep',
    bright: 'Bright',
    duration: 'Duration',

    // Ambient
    ambientSound: 'Ambient Sound',
    off: 'Off',
    noBackground: 'No background sound',
    rain: 'Rain',
    gentleRainfall: 'Gentle rainfall',
    ocean: 'Ocean',
    rollingWaves: 'Rolling waves',
    forest: 'Forest',
    birdsWind: 'Birds & wind',
    creek: 'Creek',
    flowingWater: 'Flowing water',
    wind: 'Wind',
    softBreeze: 'Soft breeze',
    whiteNoise: 'White Noise',
    pureWhiteNoise: 'Pure white noise',
    binaural: 'Binaural',
    thetaBeats: '4Hz theta beats',
    headphonesNote: 'Use headphones for binaural beats to work effectively',

    // SUD
    howFeeling: 'How are you feeling?',
    sudScale: 'SUD Scale',
    noDistress: 'No distress',
    barelyNoticeable: 'Barely noticeable',
    mild: 'Mild',
    lowModerate: 'Low moderate',
    moderate: 'Moderate',
    mediumHigh: 'Medium high',
    high: 'High',
    veryHigh: 'Very high',
    intense: 'Intense',
    extreme: 'Extreme',
    maximum: 'Maximum',
    sudHint: '0 = Completely calm  •  10 = Worst imaginable distress',
    distress: 'Distress',

    // Session
    calming: 'Calming...',
    breathing: 'Breathing',
    remaining: 'remaining',
    tone: 'Tone',

    // Safe place prompts
    sp1: 'Imagine a place where you feel completely safe and at peace...',
    sp2: 'Notice the colors around you. What do you see?',
    sp3: 'Feel the temperature. Is it warm or cool?',
    sp4: 'What sounds can you hear in this place?',
    sp5: 'Notice any scents or fragrances...',
    sp6: 'Feel the ground beneath you. Feel supported.',
    sp7: 'Let this place fill you with calm and safety.',
    sp8: 'You can return here anytime you need peace.',

    // Complete
    sessionComplete: 'Session Complete',
    sessionCompleteDesc: 'Take a moment to notice how you feel. You can always come back for another session.',
    duration: 'Duration',
    currentDistress: 'Current Distress',
    newSession: 'New Session',
    returnHome: 'Return to Home',
    pointsEarned: 'Points Earned',
    sudReduction: 'SUD Reduction',

    // Scoring
    score: 'Score',
    points: 'Points',
    level: 'Level',
    streak: 'Streak',
    totalSessions: 'Total Sessions',
    totalTime: 'Total Time',
    minutes: 'min',
    days: 'days',
    streakDesc: 'Consecutive days',
    levelUp: 'Level Up!',
    newLevel: 'You reached a new level!',

    // Goals
    goals: 'Goals',
    setGoal: 'Set a Goal',
    addGoal: 'Add Goal',
    noGoals: 'No goals yet. Set one to track your progress!',
    goalComplete: 'Goal Complete!',
    sessionsPerWeek: 'sessions this week',
    reduceSUD: 'Reduce SUD to',
    dailyStreak: 'day streak',
    totalMinutes: 'total minutes',
    sessionGoal: 'Complete {n} sessions',
    weeklyGoal: '{n} sessions this week',
    sudGoal: 'Reduce SUD to {n}',
    streakGoal: '{n} day streak',
    minutesGoal: '{n} total minutes',
    progress: 'Progress',

    // Cloud Save
    cloudSave: 'Cloud Save',
    saveProgress: 'Save Progress',
    loadProgress: 'Load Progress',
    generateToken: 'Generate Save Token',
    enterToken: 'Enter Save Token',
    saveToken: 'Save Token',
    loadToken: 'Load Token',
    copyToken: 'Copy',
    copied: 'Copied!',
    saveSuccess: 'Progress saved successfully!',
    loadSuccess: 'Progress loaded successfully!',
    invalidToken: 'Invalid token. Please check and try again.',
    saveError: 'Failed to save. Please try again.',
    loadError: 'Failed to load. Please check your token.',
    tokenHint: 'Save this token to restore your progress on any device.',
    pasteToken: 'Paste your save token here...',

    // Stats screen
    stats: 'Statistics',
    history: 'History',
    noHistory: 'No sessions yet. Start your first session!',
    today: 'Today',
    thisWeek: 'This Week',
    allTime: 'All Time',
    avgSUD: 'Avg SUD',
    bestStreak: 'Best Streak',
    achievements: 'Achievements',

    // Tapping
    crossArms: 'Cross your arms and gently tap alternating shoulders in rhythm',
    left: 'Left',
    right: 'Right',

    // Breathing
    breatheIn: 'Breathe In',
    hold: 'Hold',
    breatheOut: 'Breathe Out',

    // Misc
    startSession: 'Start Session',
    profile: 'Profile',
    settings: 'Settings',
  },

  ru: {
    // App
    appName: 'Внутренний Спокой',
    appSubtitle: 'Билатеральная стимуляция для снятия стресса, вдохновлённая терапией EMDR. Успокойте нервную систему за секунды.',
    appFree: 'Бесплатно и приватно. Аккаунт не нужен.',
    beginSession: 'Начать Сессию',
    disclaimer: 'Важно: Этот инструмент обеспечивает билатеральную стимуляцию для снятия стресса и успокоения нервной системы. Он не заменяет профессиональную терапию EMDR. Если у вас сложная травма, ПТСР или диссоциативные симптомы, пожалуйста, работайте с лицензированным терапевтом EMDR. Безопасно для всех возрастов при использовании для общего снятия стресса.',
    footer: 'Инструмент билатеральной стимуляции для снятия стресса. Не заменяет профессиональную терапию.',
    credits: 'Открытый исходный код на GitHub',

    // Language
    language: 'Язык',

    // Navigation
    back: 'Назад',
    setup: 'Настройка',
    paused: 'Пауза',

    // Session types
    chooseSession: 'Выберите Сессию',
    quickCalm: 'Быстрое Успокоение',
    quickCalmDesc: 'Билатеральная стимуляция с фоновыми звуками для мгновенного снятия стресса. Отлично при тревоге, подавляющих моментах или для ежедневной перезагрузки.',
    butterflyHug: 'Объятие Бабочки',
    butterflyHugDesc: 'Направляемая техника самостоятельного постукивания из терапии EMDR. Скрестите руки и похлопывайте поочерёдно по плечам в ритме.',
    breatheReset: 'Дыхание и Перезагрузка',
    breatheResetDesc: 'Дыхание 4-7-8 в сочетании с билатеральной стимуляцией. Глубоко успокаивает нервную систему.',
    safePlace: 'Безопасное Место',
    safePlaceDesc: 'Визуализируйте своё спокойное, безопасное место, получая мягкую билатеральную стимуляцию. Развивайте внутренние ресурсы и стабильность.',
    blsOnly: 'Только БС',
    blsOnlyDesc: 'Чистая билатеральная стимуляция без лишнего. Для знакомых с EMDR, кому нужен прямой контроль.',

    // BLS Modes
    stimulationMode: 'Режим Стимуляции',
    eyeMovement: 'Движение Глаз',
    followDot: 'Следите за точкой',
    audioTones: 'Аудио Тоны',
    alternatingLR: 'Чередование Л/П',
    butterflyTap: 'Объятие Бабочки',
    selfTapGuide: 'Самостоятельное постукивание',
    combined: 'Комбинированный',
    visualAudio: 'Визуальный + Аудио',

    // Controls
    speed: 'Скорость',
    slow: 'Медленно',
    fast: 'Быстро',
    toneVolume: 'Громкость Тона',
    tonePitch: 'Высота Тона',
    deep: 'Низкий',
    bright: 'Высокий',
    duration: 'Длительность',

    // Ambient
    ambientSound: 'Фоновый Звук',
    off: 'Выкл',
    noBackground: 'Без фонового звука',
    rain: 'Дождь',
    gentleRainfall: 'Мягкий дождь',
    ocean: 'Океан',
    rollingWaves: 'Катящиеся волны',
    forest: 'Лес',
    birdsWind: 'Птицы и ветер',
    creek: 'Ручей',
    flowingWater: 'Проточная вода',
    wind: 'Ветер',
    softBreeze: 'Мягкий бриз',
    whiteNoise: 'Белый Шум',
    pureWhiteNoise: 'Чистый белый шум',
    binaural: 'Бинауральный',
    thetaBeats: 'Тета-ритм 4Гц',
    headphonesNote: 'Используйте наушники для бинауральных ритмов',

    // SUD
    howFeeling: 'Как вы себя чувствуете?',
    sudScale: 'Шкала SUD',
    noDistress: 'Без беспокойства',
    barelyNoticeable: 'Едва заметно',
    mild: 'Лёгкое',
    lowModerate: 'Низкое среднее',
    moderate: 'Умеренное',
    mediumHigh: 'Среднее высокое',
    high: 'Высокое',
    veryHigh: 'Очень высокое',
    intense: 'Интенсивное',
    extreme: 'Экстремальное',
    maximum: 'Максимальное',
    sudHint: '0 = Полное спокойствие  •  10 = Самое сильное беспокойство',
    distress: 'Беспокойство',

    // Session
    calming: 'Успокаивание...',
    breathing: 'Дыхание',
    remaining: 'осталось',
    tone: 'Тон',

    // Safe place prompts
    sp1: 'Представьте место, где вы чувствуете себя полностью в безопасности и покое...',
    sp2: 'Обратите внимание на цвета вокруг вас. Что вы видите?',
    sp3: 'Почувствуйте температуру. Тепло или прохладно?',
    sp4: 'Какие звуки вы слышите в этом месте?',
    sp5: 'Заметьте любые запахи или ароматы...',
    sp6: 'Почувствуйте землю под собой. Чувствуйте поддержку.',
    sp7: 'Позвольте этому месту наполнить вас спокойствием и безопасностью.',
    sp8: 'Вы можете вернуться сюда в любое время, когда вам нужен покой.',

    // Complete
    sessionComplete: 'Сессия Завершена',
    sessionCompleteDesc: 'Обратите внимание на свои ощущения. Вы всегда можете вернуться для новой сессии.',
    duration: 'Длительность',
    currentDistress: 'Текущее Беспокойство',
    newSession: 'Новая Сессия',
    returnHome: 'Вернуться На Главную',
    pointsEarned: 'Очки Получены',
    sudReduction: 'Снижение SUD',

    // Scoring
    score: 'Счёт',
    points: 'Очки',
    level: 'Уровень',
    streak: 'Серия',
    totalSessions: 'Всего Сессий',
    totalTime: 'Общее Время',
    minutes: 'мин',
    days: 'дней',
    streakDesc: 'Подряд дней',
    levelUp: 'Новый Уровень!',
    newLevel: 'Вы достигли нового уровня!',

    // Goals
    goals: 'Цели',
    setGoal: 'Установить Цель',
    addGoal: 'Добавить Цель',
    noGoals: 'Целей пока нет. Установите одну для отслеживания прогресса!',
    goalComplete: 'Цель Достигнута!',
    sessionsPerWeek: 'сессий на этой неделе',
    reduceSUD: 'Снизить SUD до',
    dailyStreak: 'дневная серия',
    totalMinutes: 'всего минут',
    sessionGoal: 'Пройти {n} сессий',
    weeklyGoal: '{n} сессий на этой неделе',
    sudGoal: 'Снизить SUD до {n}',
    streakGoal: 'Серия {n} дней',
    minutesGoal: '{n} всего минут',
    progress: 'Прогресс',

    // Cloud Save
    cloudSave: 'Облачное Сохранение',
    saveProgress: 'Сохранить Прогресс',
    loadProgress: 'Загрузить Прогресс',
    generateToken: 'Создать Токен Сохранения',
    enterToken: 'Введите Токен Сохранения',
    saveToken: 'Токен Сохранения',
    loadToken: 'Токен Загрузки',
    copyToken: 'Копировать',
    copied: 'Скопировано!',
    saveSuccess: 'Прогресс успешно сохранён!',
    loadSuccess: 'Прогресс успешно загружен!',
    invalidToken: 'Неверный токен. Проверьте и попробуйте снова.',
    saveError: 'Не удалось сохранить. Попробуйте снова.',
    loadError: 'Не удалось загрузить. Проверьте токен.',
    tokenHint: 'Сохраните этот токен для восстановления прогресса на любом устройстве.',
    pasteToken: 'Вставьте ваш токен сохранения...',

    // Stats
    stats: 'Статистика',
    history: 'История',
    noHistory: 'Сессий пока нет. Начните первую!',
    today: 'Сегодня',
    thisWeek: 'Эта Неделя',
    allTime: 'За Всё Время',
    avgSUD: 'Средний SUD',
    bestStreak: 'Лучшая Серия',
    achievements: 'Достижения',

    // Tapping
    crossArms: 'Скрестите руки и мягко похлопывайте поочерёдно по плечам в ритме',
    left: 'Лево',
    right: 'Право',

    // Breathing
    breatheIn: 'Вдох',
    hold: 'Задержка',
    breatheOut: 'Выдох',

    // Misc
    startSession: 'Начать Сессию',
    profile: 'Профиль',
    settings: 'Настройки',
  },

  he: {
    // App
    appName: 'שקט פנימי',
    appSubtitle: 'גירוי דו-צדדי להפחתת מתח, בהשראת טיפול EMDR. הרגעו את מערכת העצבים תוך שניות.',
    appFree: 'חינם ופרטי. ללא צורך בחשבון.',
    beginSession: 'התחל סשן',
    disclaimer: 'חשוב: כלי זה מספק גירוי דו-צדדי להפחתת מתח והרגעת מערכת העצבים. הוא אינו תחליף לטיפול EMDR מקצועי. אם יש לכם טראומה מורכבת, הפרעת דחק פוסט-טראומטית, או תסמינים דיסוציאטיביים, אנא פנו למטפל EMDR מוסמך. בטוח לכל הגילאים כאשר משמש להפחתת מתח כללית.',
    footer: 'כלי גירוי דו-צדדי להפחתת מתח. אינו מחליף טיפול מקצועי.',
    credits: 'קוד פתוח ב-GitHub',

    // Language
    language: 'שפה',

    // Navigation
    back: 'חזרה',
    setup: 'הגדרות',
    paused: 'הופסק',

    // Session types
    chooseSession: 'בחרו סשן',
    quickCalm: 'רוגע מהיר',
    quickCalmDesc: 'גירוי דו-צדדי עם צלילי רקע להפחתת מתח מיידית. מעולה לחרדה, רגעים מרגישים, או איפוס יומי.',
    butterflyHug: 'חיבוק פרפר',
    butterflyHugDesc: 'טכניקת הקשה עצמית מודרכת מטיפול EMDR. הצטלבו את הידיים והקישו לסירוגין על הכתפיים.',
    breatheReset: 'נשימה ואיפוס',
    breatheResetDesc: 'נשימה 4-7-8 בשילוב גירוי דו-צדדי. מרגיע מאוד את מערכת העצבים.',
    safePlace: 'מקום בטוח',
    safePlaceDesc: 'דמיינו את המקום השקט והבטוח שלכם תוך קבלת גירוי דו-צדדי עדין. בנו משאבים פנימיים ויציבות.',
    blsOnly: 'גירוי בלבד',
    blsOnlyDesc: 'גירוי דו-צדדי טהור בלי תוספות. למכירי EMDR שרוצים שליטה ישירה.',

    // BLS Modes
    stimulationMode: 'מצב גירוי',
    eyeMovement: 'תנועת עיניים',
    followDot: 'עקבו אחרי הנקודה',
    audioTones: 'טונים שמעיים',
    alternatingLR: 'ימין-שמאל לסירוגין',
    butterflyTap: 'חיבוק פרפר',
    selfTapGuide: 'מדריך הקשה עצמית',
    combined: 'משולב',
    visualAudio: 'ויזואלי + שמעי',

    // Controls
    speed: 'מהירות',
    slow: 'איטי',
    fast: 'מהיר',
    toneVolume: 'עוצמת טון',
    tonePitch: 'גובה טון',
    deep: 'נמוך',
    bright: 'גבוה',
    duration: 'משך',

    // Ambient
    ambientSound: 'צליל רקע',
    off: 'כבוי',
    noBackground: 'ללא צליל רקע',
    rain: 'גשם',
    gentleRainfall: 'גשם עדין',
    ocean: 'אוקיינוס',
    rollingWaves: 'גלים גולשים',
    forest: 'יער',
    birdsWind: 'ציפורים ורוח',
    creek: 'נחל',
    flowingWater: 'מים זורמים',
    wind: 'רוח',
    softBreeze: 'נשיבה עדינה',
    whiteNoise: 'רעש לבן',
    pureWhiteNoise: 'רעש לבן טהור',
    binaural: 'בינאורלי',
    thetaBeats: 'פעימות תטא 4Hz',
    headphonesNote: 'השתמשו באוזניות עבור פעימות בינאורליות',

    // SUD
    howFeeling: 'איך אתם מרגישים?',
    sudScale: 'סולם SUD',
    noDistress: 'ללא מצוקה',
    barelyNoticeable: 'כמעט בלתי מורגש',
    mild: 'קל',
    lowModerate: 'בינוני נמוך',
    moderate: 'בינוני',
    mediumHigh: 'בינוני-גבוה',
    high: 'גבוה',
    veryHigh: 'גבוה מאוד',
    intense: 'אינטנסיבי',
    extreme: 'קיצוני',
    maximum: 'מקסימלי',
    sudHint: '0 = שלווה מלאה  •  10 = מצוקה גרועה ביותר שניתן לדמיין',
    distress: 'מצוקה',

    // Session
    calming: 'מרגיע...',
    breathing: 'נשימה',
    remaining: 'נותרו',
    tone: 'טון',

    // Safe place prompts
    sp1: 'דמיינו מקום שבו אתם מרגישים בטוחים לחלוטין ובשלווה...',
    sp2: 'שימו לב לצבעים סביבכם. מה אתם רואים?',
    sp3: 'הרגישו את הטמפרטורה. חם או קריר?',
    sp4: 'אילו צלילים אתם שומעים במקום הזה?',
    sp5: 'שימו לב לריחות או בשמים...',
    sp6: 'הרגישו את הקרקע מתחתיכם. הרגישו נתמכים.',
    sp7: 'תנו למקום הזה למלא אתכם בשלווה וביטחון.',
    sp8: 'תוכלו לחזור לכאן בכל פעם שתצטרכו שלווה.',

    // Complete
    sessionComplete: 'הסשן הסתיים',
    sessionCompleteDesc: 'הקדישו רגע להרגיש את מצבכם. תמיד אפשר לחזור לסשן נוסף.',
    duration: 'משך',
    currentDistress: 'מצוקה נוכחית',
    newSession: 'סשן חדש',
    returnHome: 'חזרה למסך הבית',
    pointsEarned: 'נקודות שנצברו',
    sudReduction: 'הפחתת SUD',

    // Scoring
    score: 'ניקוד',
    points: 'נקודות',
    level: 'רמה',
    streak: 'רצף',
    totalSessions: 'סה"כ סשנים',
    totalTime: 'זמן כולל',
    minutes: 'דקות',
    days: 'ימים',
    streakDesc: 'ימים רצופים',
    levelUp: 'עליית רמה!',
    newLevel: 'הגעתם לרמה חדשה!',

    // Goals
    goals: 'מטרות',
    setGoal: 'הגדר מטרה',
    addGoal: 'הוסף מטרה',
    noGoals: 'אין מטרות עדיין. הגדירו אחת כדי לעקוב אחרי ההתקדמות!',
    goalComplete: 'המטרה הושגה!',
    sessionsPerWeek: 'סשנים השבוע',
    reduceSUD: 'הפחת SUD ל',
    dailyStreak: 'ימי רצף',
    totalMinutes: 'סה"כ דקות',
    sessionGoal: 'השלימו {n} סשנים',
    weeklyGoal: '{n} סשנים השבוע',
    sudGoal: 'הפחיתו SUD ל-{n}',
    streakGoal: 'רצף של {n} ימים',
    minutesGoal: '{n} דקות סה"כ',
    progress: 'התקדמות',

    // Cloud Save
    cloudSave: 'שמירה בענן',
    saveProgress: 'שמור התקדמות',
    loadProgress: 'טען התקדמות',
    generateToken: 'צור טוקן שמירה',
    enterToken: 'הזן טוקן שמירה',
    saveToken: 'טוקן שמירה',
    loadToken: 'טוקן טעינה',
    copyToken: 'העתק',
    copied: 'הועתק!',
    saveSuccess: 'ההתקדמות נשמרה בהצלחה!',
    loadSuccess: 'ההתקדמות נטענה בהצלחה!',
    invalidToken: 'טוקן לא תקין. בדקו ונסו שוב.',
    saveError: 'השמירה נכשלה. נסו שוב.',
    loadError: 'הטעינה נכשלה. בדקו את הטוקן.',
    tokenHint: 'שמרו את הטוקן הזה לשחזור ההתקדמות בכל מכשיר.',
    pasteToken: 'הדביקו את טוקן השמירה כאן...',

    // Stats
    stats: 'סטטיסטיקה',
    history: 'היסטוריה',
    noHistory: 'אין סשנים עדיין. התחילו את הסשן הראשון שלכם!',
    today: 'היום',
    thisWeek: 'השבוע',
    allTime: 'כל הזמנים',
    avgSUD: 'ממוצע SUD',
    bestStreak: 'רצף הכי טוב',
    achievements: 'הישגים',

    // Tapping
    crossArms: 'הצטלבו את הידיים והקישו בעדינות לסירוגין על הכתפיים',
    left: 'שמאל',
    right: 'ימין',

    // Breathing
    breatheIn: 'נשימה',
    hold: 'עצירה',
    breatheOut: 'נשיפה',

    // Misc
    startSession: 'התחל סשן',
    profile: 'פרופיל',
    settings: 'הגדרות',
  },
};

export function tt(lang: Lang, key: string, vars?: Record<string, string | number>): string {
  let str = t[lang]?.[key] ?? t.en[key] ?? key;
  if (vars) {
    Object.entries(vars).forEach(([k, v]) => {
      str = str.replace(`{${k}}`, String(v));
    });
  }
  return str;
}