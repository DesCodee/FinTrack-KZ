import { useState, useCallback, useEffect } from "react";

/* ═══ ICON SYSTEM ═══ */
const Ic = ({ d, sz = 20, c = "currentColor", f }) => (
  <svg width={sz} height={sz} viewBox="0 0 24 24" fill={f ? c : "none"} stroke={f ? "none" : c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flexShrink: 0 }}><path d={d}/></svg>
);
const PD = {
  wallet:"M21 12V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2v-5zM16 12a1 1 0 100 2 1 1 0 000-2z",
  chart:"M3 3v18h18M7 16l4-5 4 3 5-6",pie:"M21.21 15.89A10 10 0 118 2.83M22 12A10 10 0 0012 2v10z",
  plus:"M12 5v14M5 12h14",user:"M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M16 7a4 4 0 11-8 0 4 4 0 018 0z",
  users:"M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75M9 7a4 4 0 11-8 0 4 4 0 018 0z",
  list:"M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  up:"M12 19V5M5 12l7-7 7 7",down:"M12 5v14M19 12l-7 7-7-7",
  scan:"M4 7V4h3M20 7V4h-3M4 17v3h3M20 17v3h-3M7 7h10v10H7z",
  target:"M22 12A10 10 0 1112 2a10 10 0 0110 10zM18 12a6 6 0 11-6-6 6 6 0 016 6zM14 12a2 2 0 11-2-2 2 2 0 012 2z",
  zap:"M13 2L3 14h9l-1 8 10-12h-9l1-8z",shield:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  plane:"M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z",
  phone:"M19 2H5a2 2 0 00-2 2v16a2 2 0 002 2h14a2 2 0 002-2V4a2 2 0 00-2-2zM12 18h.01",
  sun:"M17 12a5 5 0 11-10 0 5 5 0 0110 0zM12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42",
  moon:"M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z",
  food:"M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zM6 1v3M10 1v3M14 1v3",
  car:"M5 17h14M3 15V9a2 2 0 012-2h1l2-3h8l2 3h1a2 2 0 012 2v6a2 2 0 01-2 2M7.5 19a2 2 0 110-4 2 2 0 010 4zM16.5 19a2 2 0 110-4 2 2 0 010 4z",
  home:"M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9zM9 22V12h6v10",
  book:"M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z",
  film:"M2 2h20v20H2zM7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5",
  bag:"M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0",
  cart:"M9 22a1 1 0 100-2 1 1 0 000 2zM20 22a1 1 0 100-2 1 1 0 000 2zM1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6",
  pill:"M10.5 1.5l-8 8a5.66 5.66 0 008 8l8-8a5.66 5.66 0 00-8-8zM6.5 13.5l4-4",
  wifi:"M5 12.55a11 11 0 0114.08 0M1.42 9a16 16 0 0121.16 0M8.53 16.11a6 6 0 016.95 0M12 20h.01",
  fire:"M12 23c-4.97 0-8-3.58-8-7.5 0-3.07 2.17-5.66 3.5-7 .46-.46 1.24-.13 1.24.52 0 1.27.76 2.46 1.76 2.98.38-1.97 1.53-3.73 3-5 .45-.39 1.15-.1 1.2.48.12 1.37.85 2.52 2.05 3.02A4.5 4.5 0 0120 15.5C20 19.42 16.97 23 12 23z",
  trophy:"M6 9H4.5a2.5 2.5 0 010-5H6M18 9h1.5a2.5 2.5 0 000-5H18M4 4h16v5a8 8 0 01-16 0V4zM8.5 20h7M12 17v3M7 21h10",
  lock:"M3 11h18v11a2 2 0 01-2 2H5a2 2 0 01-2-2V11zM7 11V7a5 5 0 0110 0v4",
  globe:"M12 22a10 10 0 100-20 10 10 0 000 20zM2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z",
  bell:"M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0",
  dl:"M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3",
  alert:"M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01",
  check:"M20 6L9 17l-5-5",back:"M15 18l-6-6 6-6",chevR:"M9 18l6-6-6-6",
  star:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  search:"M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
  settings:"M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z",
  repeat:"M17 1l4 4-4 4M3 11V9a4 4 0 014-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 01-4 4H3",
  crown:"M2 20h20M4 16l2-12 4 5 2-5 2 5 4-5 2 12z",
  split:"M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5",
  creditCard:"M1 4h22v16H1zM1 10h22",
  logout:"M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9",
  x:"M18 6L6 18M6 6l12 12",
  info:"M12 22a10 10 0 100-20 10 10 0 000 20zM12 16v-4M12 8h.01",
};
const Icon = ({ n, sz = 20, c = "currentColor" }) => PD[n] ? <Ic d={PD[n]} sz={sz} c={c} f={["zap","fire","star"].includes(n)}/> : null;
const IB = ({ n, c, sz = 40, isz = 20 }) => <div style={{ width: sz, height: sz, minWidth: sz, borderRadius: sz*.33, background: `${c}14`, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon n={n} sz={isz} c={c}/></div>;

/* ═══ i18n ═══ */
const L = {
  ru: {
    hello:"Сәлем",feb:"Февраль 2026",balance:"Общий баланс",income:"Доходы",expenses:"Расходы",budget:"Бюджет",portfolio:"Портфель",subs:"Подписки",splits:"Сплиты",weekExp:"Расходы за неделю",lastTx:"Последние операции",all:"Все",aiTip:"AI-совет",
    txTitle:"Транзакции",search:"Поиск...",nothing:"Ничего не найдено",
    budgetTitle:"Бюджет и цели",total:"Всего",myGoals:"Мои цели",
    investTitle:"Инвестиции",portVal:"Стоимость портфеля",allTime:"за всё время",assets:"Активы",simTitle:"Симулятор инвестиций",simDesc:"Если вложить",inKASE:"в индекс KASE:",
    addTitle:"Новая операция",addBtn:"Добавить расход",food:"Еда",taxi:"Такси",market:"Базар",housing:"ЖКХ",comm:"Связь",pharmacy:"Аптека",clothes:"Одежда",cinema:"Кино",
    subsTitle:"Подписки",monthly:"Ежемесячно на подписки",perYear:"в год",nextCharge:"Следующее списание",active:"активных",
    splitsTitle:"Сплиты",youOwe:"Ты должен",owedToYou:"Тебе должны",totalSplit:"Всего",paidBy:"Оплатил",ppl:"чел",
    notifsTitle:"Уведомления",
    profileTitle:"Профиль",finScore:"Финансовый скоринг",excellent:"Отлично",average:"Средне",poor:"Плохо",scoreDesc:"Регулярные доходы, копит, контролирует расходы",
    level:"Уровень",streak:"Стрик записей",days:"дней",badges:"Бейджи",banks:"Банки",synced:"Синхронизировано",
    themeDark:"Тёмная тема",themeLight:"Светлая тема",lang:"Язык",notifs:"Уведомления",export:"Экспорт CSV/Excel",security:"Безопасность и 2FA",premium:"Premium подписка",settingsTitle:"Настройки",logout:"Выйти",about:"О приложении",
    login:"Войти",register:"Регистрация",name:"Имя",email:"Email",password:"Пароль",city:"Город",createAcc:"Создать аккаунт",wait:"Подожди...",fillAll:"Заполни все поля",passMin:"Пароль минимум 6 символов",userExists:"Пользователь уже существует",userNotFound:"Пользователь не найден",wrongPass:"Неверный пароль",enterEmailPass:"Введи email и пароль",
    ob1t:"Барлық қаржыңыз бір жерде",ob1s:"Kaspi, Halyk, Freedom — синхронизируй все счета за пару секунд",ob2t:"AI сканирует чеки",ob2s:"Наведи камеру — приложение определит сумму, магазин и категорию",ob3t:"Инвестируй с KASE",ob3s:"Акции, ETF, крипта — портфель и симулятор доходности",
    next:"Далее",start:"Начать",navHome:"Главная",navTx:"Операции",navInvest:"Портфель",navProfile:"Профиль",
    on:"Вкл",off:"Выкл",enabled:"Включены",disabled:"Отключены",
    premDesc:"Расширенная аналитика, AI-прогнозы, экспорт PDF",premPrice:"1 990 ₸/мес",premBtn:"Подключить Premium",premActive:"Premium активен",
    secDesc:"Двухфакторная аутентификация",sec2fa:"2FA",secChange:"Сменить пароль",
    exportDesc:"Экспорт транзакций",exportCSV:"Скачать CSV",exportExcel:"Скачать Excel",exported:"Экспорт начат!",
    aboutVer:"Версия 1.0.0",aboutDev:"FinTrack KZ Team",aboutDesc:"Финансовый трекер для Казахстана",
    back:"Назад",novice:"Новичок",streak7:"7-дн стрик",economist:"Экономист",investor:"Инвестор",budgetChef:"Шеф бюджета",millionaire:"Миллионер",
    rates:"Курсы валют",forecast:"Прогноз",forecastMsg:"При текущем темпе к концу месяца останется",forecastWarn:"Бюджет закончится раньше!",
    limits:"Лимиты",limitSet:"Лимит",limitOf:"из",compare:"Сравнение",thisMonth:"Этот месяц",lastMonth:"Прошлый месяц",
    globalSearch:"Поиск по всему...",gsResults:"Результаты",gsTx:"Транзакции",gsSub:"Подписки",gsSet:"Настройки",
    tip1:"Нажми чтобы перейти к деталям",tip2:"Свайпни фильтры",tip3:"Добавь операцию",tipGot:"Понятно!",
    perDay:"в день",remaining:"Осталось",daysLeft:"дней",
  },
  kz: {
    hello:"Сәлем",feb:"Ақпан 2026",balance:"Жалпы баланс",income:"Кіріс",expenses:"Шығыс",budget:"Бюджет",portfolio:"Портфель",subs:"Жазылымдар",splits:"Бөлу",weekExp:"Аптадағы шығыс",lastTx:"Соңғы операциялар",all:"Барлығы",aiTip:"AI-кеңес",
    txTitle:"Транзакциялар",search:"Іздеу...",nothing:"Ештеңе табылмады",
    budgetTitle:"Бюджет және мақсаттар",total:"Барлығы",myGoals:"Менің мақсаттарым",
    investTitle:"Инвестициялар",portVal:"Портфель құны",allTime:"барлық уақыт",assets:"Активтер",simTitle:"Инвестиция симуляторы",simDesc:"Салсаңыз",inKASE:"KASE индексіне:",
    addTitle:"Жаңа операция",addBtn:"Шығыс қосу",food:"Тамақ",taxi:"Такси",market:"Базар",housing:"ТКШ",comm:"Байланыс",pharmacy:"Дәріхана",clothes:"Киім",cinema:"Кино",
    subsTitle:"Жазылымдар",monthly:"Ай сайынғы жазылымдар",perYear:"жылына",nextCharge:"Келесі шегерім",active:"белсенді",
    splitsTitle:"Бөлу",youOwe:"Сен қарыздарсың",owedToYou:"Саған қарыз",totalSplit:"Барлығы",paidBy:"Төледі",ppl:"адам",
    notifsTitle:"Хабарландырулар",
    profileTitle:"Профиль",finScore:"Қаржылық скоринг",excellent:"Тамаша",average:"Орташа",poor:"Нашар",scoreDesc:"Тұрақты кіріс, жинақтайды, шығысты бақылайды",
    level:"Деңгей",streak:"Жазба стригі",days:"күн",badges:"Бейджілер",banks:"Банктер",synced:"Синхрондалған",
    themeDark:"Қара тема",themeLight:"Ақ тема",lang:"Тіл",notifs:"Хабарландырулар",export:"CSV/Excel экспорт",security:"Қауіпсіздік және 2FA",premium:"Premium жазылым",settingsTitle:"Параметрлер",logout:"Шығу",about:"Қолданба туралы",
    login:"Кіру",register:"Тіркелу",name:"Аты",email:"Email",password:"Құпия сөз",city:"Қала",createAcc:"Аккаунт жасау",wait:"Күтіңіз...",fillAll:"Барлық өрісті толтырыңыз",passMin:"Құпия сөз кемінде 6 таңба",userExists:"Пайдаланушы бар",userNotFound:"Пайдаланушы табылмады",wrongPass:"Құпия сөз қате",enterEmailPass:"Email мен құпия сөзді енгізіңіз",
    ob1t:"Барлық қаржыңыз бір жерде",ob1s:"Kaspi, Halyk, Freedom — барлық шоттарды бірнеше секундта синхрондаңыз",ob2t:"AI чектерді сканерлейді",ob2s:"Камераны бағыттаңыз — қосымша сома, дүкен және санатты анықтайды",ob3t:"KASE-мен инвестициялаңыз",ob3s:"Акциялар, ETF, крипто — портфель мен кірістілік симуляторы",
    next:"Келесі",start:"Бастау",navHome:"Басты",navTx:"Операциялар",navInvest:"Портфель",navProfile:"Профиль",
    on:"Қосу",off:"Өшіру",enabled:"Қосылған",disabled:"Өшірілген",
    premDesc:"Кеңейтілген аналитика, AI-болжамдар, PDF экспорт",premPrice:"1 990 ₸/ай",premBtn:"Premium қосу",premActive:"Premium белсенді",
    secDesc:"Екі факторлы аутентификация",sec2fa:"2FA",secChange:"Құпия сөзді өзгерту",
    exportDesc:"Транзакцияларды экспорттау",exportCSV:"CSV жүктеу",exportExcel:"Excel жүктеу",exported:"Экспорт басталды!",
    aboutVer:"Нұсқа 1.0.0",aboutDev:"FinTrack KZ Team",aboutDesc:"Қазақстан үшін қаржы трекері",
    back:"Артқа",novice:"Жаңадан",streak7:"7-күн стрик",economist:"Экономист",investor:"Инвестор",budgetChef:"Бюджет шефі",millionaire:"Миллионер",
    rates:"Валюта бағамы",forecast:"Болжам",forecastMsg:"Ағымдағы қарқынмен ай соңына қалады",forecastWarn:"Бюджет ертерек бітеді!",
    limits:"Лимиттер",limitSet:"Лимит",limitOf:"ішінен",compare:"Салыстыру",thisMonth:"Бұл ай",lastMonth:"Өткен ай",
    globalSearch:"Барлығын іздеу...",gsResults:"Нәтижелер",gsTx:"Транзакциялар",gsSub:"Жазылымдар",gsSet:"Параметрлер",
    tip1:"Толығырақ көру үшін басыңыз",tip2:"Сүзгілерді сырғытыңыз",tip3:"Операция қосыңыз",tipGot:"Түсіндім!",
    perDay:"күніне",remaining:"Қалды",daysLeft:"күн",
  },
  en: {
    hello:"Hello",feb:"February 2026",balance:"Total Balance",income:"Income",expenses:"Expenses",budget:"Budget",portfolio:"Portfolio",subs:"Subscriptions",splits:"Splits",weekExp:"Weekly Expenses",lastTx:"Recent Transactions",all:"All",aiTip:"AI Tip",
    txTitle:"Transactions",search:"Search...",nothing:"Nothing found",
    budgetTitle:"Budget & Goals",total:"Total",myGoals:"My Goals",
    investTitle:"Investments",portVal:"Portfolio Value",allTime:"all time",assets:"Assets",simTitle:"Investment Simulator",simDesc:"If you invest",inKASE:"in KASE index:",
    addTitle:"New Transaction",addBtn:"Add Expense",food:"Food",taxi:"Taxi",market:"Market",housing:"Utilities",comm:"Telecom",pharmacy:"Pharmacy",clothes:"Clothes",cinema:"Cinema",
    subsTitle:"Subscriptions",monthly:"Monthly subscriptions",perYear:"per year",nextCharge:"Next charge",active:"active",
    splitsTitle:"Splits",youOwe:"You owe",owedToYou:"Owed to you",totalSplit:"Total",paidBy:"Paid by",ppl:"people",
    notifsTitle:"Notifications",
    profileTitle:"Profile",finScore:"Financial Score",excellent:"Excellent",average:"Average",poor:"Poor",scoreDesc:"Regular income, saving, expenses under control",
    level:"Level",streak:"Record Streak",days:"days",badges:"Badges",banks:"Banks",synced:"Synced",
    themeDark:"Dark Theme",themeLight:"Light Theme",lang:"Language",notifs:"Notifications",export:"Export CSV/Excel",security:"Security & 2FA",premium:"Premium Plan",settingsTitle:"Settings",logout:"Log Out",about:"About",
    login:"Log In",register:"Sign Up",name:"Name",email:"Email",password:"Password",city:"City",createAcc:"Create Account",wait:"Wait...",fillAll:"Fill all fields",passMin:"Password min 6 chars",userExists:"User already exists",userNotFound:"User not found",wrongPass:"Wrong password",enterEmailPass:"Enter email and password",
    ob1t:"All your finances in one place",ob1s:"Kaspi, Halyk, Freedom — sync all accounts in seconds",ob2t:"AI scans receipts",ob2s:"Point your camera — the app detects amount, store and category",ob3t:"Invest with KASE",ob3s:"Stocks, ETFs, crypto — portfolio and yield simulator",
    next:"Next",start:"Get Started",navHome:"Home",navTx:"Transactions",navInvest:"Portfolio",navProfile:"Profile",
    on:"On",off:"Off",enabled:"Enabled",disabled:"Disabled",
    premDesc:"Advanced analytics, AI forecasts, PDF export",premPrice:"1,990 ₸/mo",premBtn:"Get Premium",premActive:"Premium active",
    secDesc:"Two-factor authentication",sec2fa:"2FA",secChange:"Change password",
    exportDesc:"Export transactions",exportCSV:"Download CSV",exportExcel:"Download Excel",exported:"Export started!",
    aboutVer:"Version 1.0.0",aboutDev:"FinTrack KZ Team",aboutDesc:"Finance tracker for Kazakhstan",
    back:"Back",novice:"Novice",streak7:"7-day streak",economist:"Economist",investor:"Investor",budgetChef:"Budget Chef",millionaire:"Millionaire",
    rates:"Exchange Rates",forecast:"Forecast",forecastMsg:"At current pace, by month end you'll have",forecastWarn:"Budget will run out early!",
    limits:"Limits",limitSet:"Limit",limitOf:"of",compare:"Compare",thisMonth:"This month",lastMonth:"Last month",
    globalSearch:"Search everything...",gsResults:"Results",gsTx:"Transactions",gsSub:"Subscriptions",gsSet:"Settings",
    tip1:"Tap to see details",tip2:"Swipe filters",tip3:"Add a transaction",tipGot:"Got it!",
    perDay:"per day",remaining:"Remaining",daysLeft:"days",
  },
};

/* ═══ THEMES ═══ */
const TH = {
  light:{bg:"#F3F4F8",card:"#FFFFFF",sf:"#E7EAF2",pri:"#00875A",priD:"#006D48",sec:"#1260CC",gold:"#D4920B",goldL:"#F5B731",ok:"#1B7D3F",err:"#C9302C",warn:"#C65D00",pur:"#7C3AED",tx:"#111827",txM:"#374151",txS:"#6B7280",txT:"#9CA3AF",bd:"#E2E5ED",bdL:"#ECEEF4",sh:"0 1px 3px rgba(0,0,0,.06),0 1px 2px rgba(0,0,0,.04)",m:"light"},
  dark:{bg:"#0B0F1A",card:"#141926",sf:"#1E2536",pri:"#00C278",priD:"#00A665",sec:"#4B9EFF",gold:"#F5B731",goldL:"#FFD060",ok:"#34D16E",err:"#F45B5B",warn:"#FF9F43",pur:"#A78BFA",tx:"#F0F1F5",txM:"#B8BFC8",txS:"#6E7486",txT:"#464D5E",bd:"#1F2737",bdL:"#1A2030",sh:"0 1px 3px rgba(0,0,0,.3)",m:"dark"},
};

/* ═══ DATA ═══ */
const CATS=[{id:"food",ic:"food",c:"#E53935",a:67800},{id:"transport",ic:"car",c:"#1E88E5",a:23400},{id:"housing",ic:"home",c:"#FB8C00",a:45000},{id:"edu",ic:"book",c:"#8E24AA",a:15000},{id:"med",ic:"pill",c:"#43A047",a:8500},{id:"fun",ic:"film",c:"#D81B60",a:32000},{id:"clothes",ic:"bag",c:"#00ACC1",a:28500},{id:"market",ic:"cart",c:"#FF7043",a:19200}];
const catName=(id,l)=>({food:l.food,transport:l.taxi,housing:l.housing,edu:l.clothes,med:l.pharmacy,fun:l.cinema,clothes:l.clothes,market:l.market,income:l.income}[id]||id);
const STOCKS=[
  {t:"KCEL",n:"Kcell",p:2840,ch:2.3,q:50,type:"stock",sec:"Телеком",hist:[2680,2710,2690,2750,2720,2780,2800,2770,2810,2830,2790,2840],candles:[{o:2680,h:2720,l:2660,c:2710},{o:2710,h:2730,l:2690,c:2690},{o:2690,h:2760,l:2680,c:2750},{o:2750,h:2770,l:2710,c:2720},{o:2720,h:2790,l:2720,c:2780},{o:2780,h:2810,l:2760,c:2800},{o:2800,h:2820,l:2770,c:2770},{o:2770,h:2830,l:2760,c:2810},{o:2810,h:2850,l:2800,c:2830},{o:2830,h:2850,l:2780,c:2790},{o:2790,h:2860,l:2780,c:2840}],buyP:2842,sellP:2838,vol:"1.2M",mcap:"340B",pe:12.8,div:3.2},
  {t:"KZTK",n:"КазТрансОйл",p:1560,ch:-.8,q:100,type:"stock",sec:"Нефтегаз",hist:[1590,1600,1580,1570,1585,1575,1568,1572,1565,1558,1562,1560],candles:[{o:1590,h:1610,l:1580,c:1600},{o:1600,h:1610,l:1575,c:1580},{o:1580,h:1585,l:1565,c:1570},{o:1570,h:1590,l:1565,c:1585},{o:1585,h:1590,l:1570,c:1575},{o:1575,h:1580,l:1560,c:1568},{o:1568,h:1580,l:1565,c:1572},{o:1572,h:1575,l:1558,c:1565},{o:1565,h:1570,l:1550,c:1558},{o:1558,h:1568,l:1555,c:1562},{o:1562,h:1570,l:1555,c:1560}],buyP:1562,sellP:1558,vol:"890K",mcap:"620B",pe:8.4,div:5.1},
  {t:"HSBK",n:"Halyk Bank",p:198,ch:1.1,q:200,type:"stock",sec:"Финансы",hist:[188,190,192,189,194,191,195,193,196,194,197,198],candles:[{o:188,h:192,l:187,c:190},{o:190,h:194,l:189,c:192},{o:192,h:195,l:188,c:189},{o:189,h:196,l:188,c:194},{o:194,h:195,l:190,c:191},{o:191,h:197,l:190,c:195},{o:195,h:197,l:192,c:193},{o:193,h:198,l:192,c:196},{o:196,h:198,l:193,c:194},{o:194,h:199,l:193,c:197},{o:197,h:200,l:196,c:198}],buyP:198.5,sellP:197.5,vol:"3.4M",mcap:"1.2T",pe:6.2,div:7.8},
  {t:"KMGZ",n:"КазМунайГаз",p:38500,ch:.5,q:10,type:"stock",sec:"Нефтегаз",hist:[37800,38000,37900,38100,38200,38000,38300,38150,38400,38350,38450,38500],candles:[{o:37800,h:38100,l:37700,c:38000},{o:38000,h:38050,l:37850,c:37900},{o:37900,h:38200,l:37850,c:38100},{o:38100,h:38300,l:38050,c:38200},{o:38200,h:38250,l:37950,c:38000},{o:38000,h:38350,l:37980,c:38300},{o:38300,h:38350,l:38100,c:38150},{o:38150,h:38450,l:38100,c:38400},{o:38400,h:38450,l:38300,c:38350},{o:38350,h:38500,l:38300,c:38450},{o:38450,h:38550,l:38400,c:38500}],buyP:38520,sellP:38480,vol:"420K",mcap:"2.1T",pe:5.6,div:4.5},
  {t:"BTC",n:"Bitcoin",p:40200000,ch:3.7,q:0.015,type:"crypto",sec:"Крипто",hist:[38500000,38800000,39200000,38900000,39500000,39100000,39800000,39600000,40000000,39800000,40100000,40200000],candles:[{o:38500000,h:39000000,l:38200000,c:38800000},{o:38800000,h:39400000,l:38600000,c:39200000},{o:39200000,h:39300000,l:38700000,c:38900000},{o:38900000,h:39600000,l:38800000,c:39500000},{o:39500000,h:39600000,l:39000000,c:39100000},{o:39100000,h:39900000,l:39000000,c:39800000},{o:39800000,h:39900000,l:39400000,c:39600000},{o:39600000,h:40100000,l:39500000,c:40000000},{o:40000000,h:40100000,l:39700000,c:39800000},{o:39800000,h:40200000,l:39700000,c:40100000},{o:40100000,h:40300000,l:40000000,c:40200000}],buyP:40210000,sellP:40190000,vol:"$48B",mcap:"$790B",pe:null,div:null},
  {t:"ETH",n:"Ethereum",p:1670000,ch:2.1,q:0.5,type:"crypto",sec:"Крипто",hist:[1580000,1600000,1590000,1620000,1615000,1640000,1635000,1655000,1648000,1660000,1665000,1670000],candles:[{o:1580000,h:1610000,l:1570000,c:1600000},{o:1600000,h:1605000,l:1585000,c:1590000},{o:1590000,h:1625000,l:1585000,c:1620000},{o:1620000,h:1625000,l:1610000,c:1615000},{o:1615000,h:1645000,l:1610000,c:1640000},{o:1640000,h:1645000,l:1630000,c:1635000},{o:1635000,h:1660000,l:1630000,c:1655000},{o:1655000,h:1658000,l:1645000,c:1648000},{o:1648000,h:1665000,l:1645000,c:1660000},{o:1660000,h:1670000,l:1658000,c:1665000},{o:1665000,h:1675000,l:1660000,c:1670000}],buyP:1671000,sellP:1669000,vol:"$18B",mcap:"$420B",pe:null,div:null},
];
const TXS_FULL=[
  {id:1,n:"Kaspi Магазин",cat:"food",a:-4200,t:"14:32",d:"28 фев 2026",card:"Kaspi Gold",loc:"Magnum, ул. Толе Би 59, Тараз",from:"Magnum Cash&Carry",ref:"KSP-88421934"},
  {id:2,n:"Яндекс Go",cat:"transport",a:-1800,t:"13:15",d:"28 фев 2026",card:"Kaspi Gold",loc:"Маршрут: Дом → Школа №41",from:"Yandex.Go",ref:"YGO-7732918"},
  {id:3,n:"Зарплата",cat:"income",a:450000,t:"10:00",d:"28 фев 2026",card:"Halyk",loc:"Гимназия №41 им. А.С. Пушкина",from:"ГУ Гимназия №41",ref:"HLK-00284712"},
  {id:4,n:"КТЖ",cat:"transport",a:-12500,t:"09:45",d:"27 фев 2026",card:"Kaspi Gold",loc:"ЖД Вокзал Тараз",from:"АО НК КТЖ",ref:"KTZ-11938471"},
  {id:5,n:"Алма-ТВ",cat:"housing",a:-5900,t:"18:30",d:"26 фев 2026",card:"Halyk",loc:"Автоплатёж",from:"ТОО Алма-ТВ",ref:"ATV-39281746"},
  {id:6,n:"Самса",cat:"food",a:-800,t:"12:45",d:"26 фев 2026",card:"Наличные",loc:"Самса у Бахыта, ул. Абая 12",from:"Наличные",ref:"CASH-001"},
  {id:7,n:"Wildberries",cat:"clothes",a:-18900,t:"20:15",d:"25 фев 2026",card:"Freedom",loc:"Доставка на дом",from:"Wildberries KZ",ref:"WB-KZ-88291034"},
  {id:8,n:"Gym",cat:"fun",a:-15000,t:"07:30",d:"25 фев 2026",card:"Kaspi Gold",loc:"FitLife, ул. Сулейменова 8",from:"ТОО FitLife",ref:"FIT-2839104"},
];
const GOALS=[{n:"iPhone 16 Pro",tgt:650000,cur:412000,ic:"phone"},{n:"Анталья",tgt:1200000,cur:340000,ic:"plane"},{n:"Подушка",tgt:3000000,cur:1850000,ic:"shield"}];
const SUBS=[{n:"YouTube Premium",a:2990,c:"#FF0000",next:"5 мар"},{n:"Spotify",a:1990,c:"#1DB954",next:"12 мар"},{n:"Netflix",a:4490,c:"#E50914",next:"1 мар"},{n:"iCloud",a:1290,c:"#3478F6",next:"8 мар"},{n:"Яндекс Плюс",a:2190,c:"#FC3F1D",next:"15 мар"}];
const NOTIFS=[{id:1,title:"Бюджет 80%",msg:"-4 200 ₸ Kaspi",ic:"alert",cl:"warn",ago:"2ч"},{id:2,title:"Kaspi списание",msg:"-4 200 ₸ Магазин",ic:"creditCard",cl:"err",ago:"3ч"},{id:3,title:"KCEL +2.3%",msg:"Kcell выросли",ic:"chart",cl:"ok",ago:"5ч"},{id:4,title:"Стрик 14!",msg:"Так держать!",ic:"fire",cl:"gold",ago:"1д"}];
const SPLITS=[{id:1,n:"Плов у Серика",tot:12000,ppl:["Джозеф","Серик","Айдос"],paid:"Джозеф",my:4000},{id:2,n:"Такси аэропорт",tot:6000,ppl:["Джозеф","Дана"],paid:"Дана",my:-3000},{id:3,n:"Подарок Айгүл",tot:45000,ppl:["Джозеф","Серик","Дана","Айдос"],paid:"Серик",my:-11250}];
const TXS=TXS_FULL;
const fmt=n=>typeof n==="string"?n:new Intl.NumberFormat("ru-KZ").format(Math.abs(n))+" ₸";
const fmtP=n=>n>=1000000?new Intl.NumberFormat("ru-KZ",{maximumFractionDigits:0}).format(n/1000000)+"M ₸":fmt(n);

/* ═══ STORAGE ═══ */
const DB={
  async get(k){try{const r=await window.storage.get(k);return r?JSON.parse(r.value):null}catch{return null}},
  async set(k,v){try{await window.storage.set(k,JSON.stringify(v));return true}catch{return false}},
  async del(k){try{await window.storage.delete(k)}catch{}},
};

/* ═══ COMPONENTS ═══ */
const Anim=({children,d=0})=><div className="anim-rise" style={{animationDelay:`${d}ms`}}>{children}</div>;
const Card=({children,t,s={},onClick})=><div onClick={onClick} style={{background:t.card,borderRadius:18,border:`1px solid ${t.bd}`,boxShadow:t.sh,...(onClick?{cursor:"pointer"}:{}),...s}}>{children}</div>;
const Btn=({children,t,pri,dis,onClick,s={}})=><button className="btn-press" disabled={dis} onClick={onClick} style={{width:"100%",padding:"15px 0",borderRadius:14,border:"none",fontSize:16,fontWeight:700,cursor:dis?"default":"pointer",background:pri?`linear-gradient(135deg,${t.pri},${t.priD})`:t.sf,color:pri?"#fff":t.txS,boxShadow:pri?`0 4px 20px ${t.pri}30`:"none",opacity:dis?.5:1,...s}}>{children}</button>;
const Input=({t,label,val,set,type="text",ph=""})=><div style={{marginBottom:14}}>{label&&<label style={{display:"block",fontSize:12,fontWeight:600,color:t.txS,marginBottom:6}}>{label}</label>}<input type={type} value={val} onChange={e=>set(e.target.value)} placeholder={ph} style={{width:"100%",padding:"13px 14px",borderRadius:12,border:`1.5px solid ${t.bd}`,background:t.sf,color:t.tx,fontSize:15,fontWeight:500,outline:"none"}} onFocus={e=>e.target.style.borderColor=t.pri} onBlur={e=>e.target.style.borderColor=t.bd}/></div>;
const MiniChart=({data,color,h=40,w=100})=>{const mx=Math.max(...data),mn=Math.min(...data),r=mx-mn||1;const pts=data.map((v,i)=>`${(i/(data.length-1))*w},${h-((v-mn)/r)*(h-6)-3}`).join(" ");return<svg width={w} height={h} style={{display:"block"}}><defs><linearGradient id={`g${color.slice(1)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity=".2"/><stop offset="100%" stopColor={color} stopOpacity="0"/></linearGradient></defs><polygon fill={`url(#g${color.slice(1)})`} points={`0,${h} ${pts} ${w},${h}`}/><polyline fill="none" stroke={color} strokeWidth="2.2" points={pts} strokeLinecap="round" strokeLinejoin="round"/></svg>};
const Ring=({pct,sz=130,sw=10,color,bg,children})=>{const r=(sz-sw)/2,c=2*Math.PI*r,o=c-(pct/100)*c;return<div style={{position:"relative",width:sz,height:sz}}><svg width={sz} height={sz} style={{transform:"rotate(-90deg)"}}><circle cx={sz/2} cy={sz/2} r={r} fill="none" stroke={bg} strokeWidth={sw}/><circle cx={sz/2} cy={sz/2} r={r} fill="none" stroke={color} strokeWidth={sw} strokeDasharray={c} strokeDashoffset={o} strokeLinecap="round" style={{transition:"stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1)"}}/></svg><div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>{children}</div></div>};
const Pie=({data,sz=155,hole})=>{const tot=data.reduce((s,d)=>s+d.a,0);let ca=0;return<svg width={sz} height={sz} viewBox="-1.05 -1.05 2.1 2.1" style={{transform:"rotate(-90deg)",display:"block"}}>{data.map((d,i)=>{const a=(d.a/tot)*2*Math.PI,g=.025,x1=Math.cos(ca+g)*.98,y1=Math.sin(ca+g)*.98;ca+=a;const x2=Math.cos(ca-g)*.98,y2=Math.sin(ca-g)*.98;return<path key={i} d={`M ${x1} ${y1} A .98 .98 0 ${a-2*g>Math.PI?1:0} 1 ${x2} ${y2} L 0 0`} fill={d.c}/>})}<circle cx="0" cy="0" r=".56" fill={hole}/></svg>};
const Bar=({data,h=85,t})=>{const mx=Math.max(...data.map(d=>d.v));return<div style={{display:"flex",alignItems:"flex-end",gap:5,height:h}}>{data.map((d,i)=><div key={i} style={{display:"flex",flexDirection:"column",alignItems:"center",flex:1}}><div className="anim-bar" style={{width:"100%",maxWidth:24,borderRadius:"5px 5px 2px 2px",height:`${Math.max((d.v/mx)*h*.82,3)}px`,background:d.hi?`linear-gradient(180deg,${t.pri},${t.priD})`:t.sf}}/><span style={{fontSize:10,marginTop:4,color:d.hi?t.pri:t.txS,fontWeight:d.hi?700:500}}>{d.l}</span></div>)}</div>};
const TxRow=({tx,t,last,go})=>{const cat=CATS.find(c=>c.id===tx.cat);return<div className="btn-press anim-rise" onClick={()=>go("txs")} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 0",borderBottom:last?"none":`1px solid ${t.bdL}`,cursor:"pointer"}}><IB n={cat?.ic||"wallet"} c={cat?.c||t.ok}/><div style={{flex:1,minWidth:0}}><div style={{fontSize:14,fontWeight:600,color:t.tx,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{tx.n}</div><div style={{fontSize:11,color:t.txS,marginTop:2}}>{tx.card} · {tx.t}</div></div><div style={{fontSize:15,fontWeight:700,color:tx.a>0?t.ok:t.tx,whiteSpace:"nowrap",display:"flex",alignItems:"center",gap:4}}>{tx.a>0?"+":"-"}{fmt(tx.a)}<Icon n="chevR" sz={14} c={t.txT}/></div></div>};
const SettRow=({ic,label,t,onClick,right})=><div onClick={onClick} className="btn-press" style={{display:"flex",alignItems:"center",gap:12,padding:"14px 0",borderBottom:`1px solid ${t.bdL}`,cursor:"pointer"}}><div style={{width:34,height:34,borderRadius:10,background:t.sf,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon n={ic} sz={18} c={t.txS}/></div><span style={{flex:1,fontSize:14,color:t.tx}}>{label}</span>{right||<Icon n="chevR" sz={16} c={t.txT}/>}</div>;
const Toggle=({on,t,onToggle})=><div onClick={e=>{e.stopPropagation();onToggle()}} className="btn-press" style={{width:44,height:24,borderRadius:12,padding:2,background:on?t.pri:t.sf,transition:"background .3s",cursor:"pointer"}}><div style={{width:20,height:20,borderRadius:10,background:"#fff",transform:on?"translateX(20px)":"translateX(0)",transition:"transform .3s",boxShadow:"0 1px 3px rgba(0,0,0,.2)"}}/></div>;
const BackHeader=({title,go,t,to="home"})=><div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}><div onClick={()=>go(to)} className="btn-press" style={{width:36,height:36,borderRadius:11,background:t.card,border:`1px solid ${t.bd}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><Icon n="back" sz={18} c={t.txS}/></div><h2 style={{fontSize:20,fontWeight:700,color:t.tx,margin:0}}>{title}</h2></div>;

/* ═══ AUTH ═══ */
function Auth({onAuth,t,l}){
  const[mode,setMode]=useState("login");const[name,setName]=useState("");const[email,setEmail]=useState("");const[pass,setPass]=useState("");const[city,setCity]=useState("");const[err,setErr]=useState("");const[loading,setLoading]=useState(false);
  const cities=["Алматы","Астана","Шымкент","Караганда","Тараз","Атырау"];
  const submit=async()=>{setErr("");if(mode==="register"){if(!name.trim()||!email.trim()||!pass.trim()){setErr(l.fillAll);return}if(pass.length<6){setErr(l.passMin);return}const ex=await DB.get(`user:${email.toLowerCase()}`);if(ex){setErr(l.userExists);return}setLoading(true);const u={name:name.trim(),email:email.toLowerCase().trim(),pass,city:city||"—",created:new Date().toISOString(),premium:false,score:62,avatar:name.trim()[0]?.toUpperCase()||"U",notifsOn:true};await DB.set(`user:${email.toLowerCase()}`,u);await DB.set("currentUser",email.toLowerCase());setLoading(false);onAuth(u)}else{if(!email.trim()||!pass.trim()){setErr(l.enterEmailPass);return}setLoading(true);const u=await DB.get(`user:${email.toLowerCase()}`);setLoading(false);if(!u){setErr(l.userNotFound);return}if(u.pass!==pass){setErr(l.wrongPass);return}await DB.set("currentUser",email.toLowerCase());onAuth(u)}};
  return<div style={{height:"100dvh",display:"flex",flexDirection:"column",justifyContent:"center",padding:"0 24px",maxWidth:440,margin:"0 auto",width:"100%",position:"relative",zIndex:1}}><Anim><div style={{textAlign:"center",marginBottom:32}}><div style={{width:72,height:72,borderRadius:22,background:`linear-gradient(135deg,${t.pri},${t.sec})`,display:"inline-flex",alignItems:"center",justifyContent:"center",marginBottom:16,boxShadow:`0 8px 32px ${t.pri}30`}}><svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display:"block"}}><path d="M3 3v18h18"/><path d="M7 16l4-5 4 3 5-6"/><path d="M18 8h2v2"/></svg></div><h1 style={{fontSize:28,fontWeight:800,color:t.tx,margin:0}}><span style={{color:t.tx}}>Fin</span><span style={{color:t.pri}}>Track</span> <span style={{color:t.gold,fontSize:20}}>KZ</span></h1><p style={{fontSize:14,color:t.txS,margin:"6px 0 0"}}>{mode==="login"?l.login:l.register}</p></div></Anim><Anim d={80}><div style={{display:"flex",borderRadius:12,background:t.sf,padding:3,marginBottom:20}}>{[["login",l.login],["register",l.register]].map(([id,lb])=><button key={id} onClick={()=>{setMode(id);setErr("")}} style={{flex:1,padding:"10px 0",borderRadius:10,border:"none",fontSize:14,fontWeight:600,cursor:"pointer",background:mode===id?t.card:"transparent",color:mode===id?t.tx:t.txS,boxShadow:mode===id?t.sh:"none",transition:"all .2s"}}>{lb}</button>)}</div></Anim><Anim d={140}>{mode==="register"&&<Input t={t} label={l.name} val={name} set={setName} ph="Джозеф"/>}<Input t={t} label={l.email} val={email} set={setEmail} type="email" ph="joseph@mail.kz"/><Input t={t} label={l.password} val={pass} set={setPass} type="password" ph="••••••"/>{mode==="register"&&<div style={{marginBottom:14}}><label style={{display:"block",fontSize:12,fontWeight:600,color:t.txS,marginBottom:6}}>{l.city}</label><div style={{display:"flex",flexWrap:"wrap",gap:6}}>{cities.map(c=><button key={c} className="btn-press" onClick={()=>setCity(c)} style={{padding:"7px 14px",borderRadius:10,border:`1.5px solid ${city===c?t.pri:t.bd}`,background:city===c?`${t.pri}12`:"transparent",color:city===c?t.pri:t.txS,fontSize:13,fontWeight:500,cursor:"pointer"}}>{c}</button>)}</div></div>}{err&&<p style={{fontSize:13,color:t.err,margin:"0 0 12px",fontWeight:600}}>{err}</p>}<Btn t={t} pri={!loading} dis={loading} onClick={submit} s={{marginTop:4}}>{loading?l.wait:mode==="login"?l.login:l.createAcc}</Btn></Anim></div>;
}

/* ═══ ONBOARDING ═══ */
function Onboarding({done,t,l}){const[step,set]=useState(0);const slides=[{ic:"wallet",c:t.pri,title:l.ob1t,sub:l.ob1s},{ic:"scan",c:t.sec,title:l.ob2t,sub:l.ob2s},{ic:"chart",c:t.gold,title:l.ob3t,sub:l.ob3s}];const s=slides[step];return<div style={{height:"100dvh",display:"flex",flexDirection:"column",padding:"0 28px 28px",maxWidth:520,margin:"0 auto",width:"100%",position:"relative",zIndex:1}}><div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}><Anim><div className="anim-float" style={{width:96,height:96,borderRadius:28,marginBottom:28,background:`linear-gradient(135deg,${s.c}20,${s.c}08)`,border:`1.5px solid ${s.c}25`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon n={s.ic} sz={42} c={s.c}/></div></Anim><Anim d={80}><h1 style={{fontSize:24,fontWeight:700,color:t.tx,textAlign:"center",margin:0,lineHeight:1.3}}>{s.title}</h1></Anim><Anim d={140}><p style={{fontSize:15,color:t.txM,textAlign:"center",margin:"14px 0 0",lineHeight:1.6,maxWidth:300}}>{s.sub}</p></Anim></div><div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:24}}>{slides.map((_,i)=><div key={i} style={{width:i===step?28:8,height:8,borderRadius:4,background:i===step?t.pri:t.sf,transition:"all .4s"}}/>)}</div><Btn t={t} pri onClick={()=>step<2?set(step+1):done()}>{step<2?l.next:l.start}</Btn></div>}

/* ═══ HOME ═══ */
function Home({go,t,l,user,tips}){const bal=1247300,inc=450000,exp=239400,bpct=62;const week=[{l:"Пн",v:12000},{l:"Вт",v:8500},{l:"Ср",v:34000},{l:"Чт",v:6200},{l:"Пт",v:18900},{l:"Сб",v:42000,hi:true},{l:"Вс",v:3000}];const perDay=Math.round(exp/28),rem=bal-(exp+perDay*3);return<div className="screen-scroll">
  <Anim><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}><div><p style={{margin:0,fontSize:13,color:t.txS}}>{l.feb}</p><h2 style={{margin:"2px 0 0",fontSize:20,fontWeight:700,color:t.tx}}>{l.hello}, {user?.name||"User"}</h2></div><div style={{display:"flex",gap:8}}><div onClick={()=>go("search")} className="btn-press" style={{width:40,height:40,borderRadius:13,background:t.card,border:`1px solid ${t.bd}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",boxShadow:t.sh}}><Icon n="search" sz={19} c={t.txS}/></div><div onClick={()=>go("notifs")} className="btn-press" style={{width:40,height:40,borderRadius:13,background:t.card,border:`1px solid ${t.bd}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",boxShadow:t.sh,position:"relative"}}><Icon n="bell" sz={19} c={t.txS}/><div style={{position:"absolute",top:6,right:6,width:8,height:8,borderRadius:4,background:t.err}}/></div><div onClick={()=>go("profile")} className="btn-press" style={{width:40,height:40,borderRadius:13,background:`linear-gradient(135deg,${t.sec},${t.pri})`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:"#fff",fontSize:15,fontWeight:700}}>{user?.avatar||"U"}</div></div></div></Anim>
  {tips.show("home")&&<Tooltip text={l.tip1} t={t} onDismiss={Object.assign(()=>tips.dismiss("home"),{_label:l.tipGot})}/>}
  <Anim d={50}><Card t={t} s={{padding:"20px 20px 16px",marginBottom:12,position:"relative",overflow:"hidden"}} onClick={()=>go("budget")}><div style={{position:"absolute",top:-20,right:-15,width:90,height:90,borderRadius:"50%",background:`${t.gold}08`}}/><p style={{margin:0,fontSize:11,color:t.txS,letterSpacing:1.2,textTransform:"uppercase",fontWeight:600}}>{l.balance}</p><h1 style={{margin:"6px 0 16px",fontSize:32,fontWeight:800,color:t.tx,letterSpacing:-.5}}>{fmt(bal)}</h1><div style={{display:"flex",gap:14}}><div style={{flex:1}}><div style={{display:"flex",alignItems:"center",gap:5,marginBottom:3}}><Icon n="up" sz={12} c={t.ok}/><span style={{fontSize:12,color:t.txS}}>{l.income}</span></div><span style={{fontSize:17,fontWeight:700,color:t.ok}}>{fmt(inc)}</span></div><div style={{width:1,background:t.bd}}/><div style={{flex:1}}><div style={{display:"flex",alignItems:"center",gap:5,marginBottom:3}}><Icon n="down" sz={12} c={t.err}/><span style={{fontSize:12,color:t.txS}}>{l.expenses}</span></div><span style={{fontSize:17,fontWeight:700,color:t.err}}>{fmt(exp)}</span></div></div></Card></Anim>
  {/* Rates mini widget */}
  <Anim d={75}><Card t={t} s={{padding:"12px 16px",marginBottom:12}} onClick={()=>go("rates")}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>{RATES.map(r=><div key={r.c} style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontSize:16}}>{r.flag}</span><div><div style={{fontSize:12,fontWeight:700,color:t.tx}}>{r.c}</div><div style={{fontSize:11,color:r.ch>0?t.ok:t.err}}>{r.rate} ₸</div></div></div>)}<Icon n="chevR" sz={14} c={t.txT}/></div></Card></Anim>
  <Anim d={100}><div className="grid-cards" style={{marginBottom:12}}><Card t={t} onClick={()=>go("budget")} s={{padding:15}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}><span className="card-label">{l.budget}</span><Icon n="pie" sz={18} c={t.txT}/></div><div style={{fontSize:22,fontWeight:800,color:t.tx}}>{bpct}%</div><div style={{height:5,borderRadius:3,background:t.sf,marginTop:8,overflow:"hidden"}}><div className="anim-width" style={{height:"100%",borderRadius:3,width:`${bpct}%`,background:`linear-gradient(90deg,${t.pri},${t.priD})`}}/></div></Card><Card t={t} onClick={()=>go("invest")} s={{padding:15}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}><span className="card-label">{l.portfolio}</span><Icon n="chart" sz={18} c={t.txT}/></div><div style={{fontSize:22,fontWeight:800,color:t.ok}}>+4.2%</div><div style={{marginTop:6}}><MiniChart data={[100,105,98,112,108,118,124]} color={t.ok} w={110} h={26}/></div></Card><Card t={t} onClick={()=>go("subs")} s={{padding:15}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}><span className="card-label">{l.subs}</span><Icon n="repeat" sz={18} c={t.txT}/></div><div style={{fontSize:22,fontWeight:800,color:t.pur}}>{fmt(12950)}</div><p style={{fontSize:11,color:t.txS,margin:"6px 0 0"}}>5 {l.active}</p></Card><Card t={t} onClick={()=>go("splits")} s={{padding:15}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}><span className="card-label">{l.splits}</span><Icon n="split" sz={18} c={t.txT}/></div><div style={{fontSize:22,fontWeight:800,color:t.sec}}>3</div><p style={{fontSize:11,color:t.txS,margin:"6px 0 0"}}>{l.owedToYou} 4 000 ₸</p></Card></div></Anim>
  {/* Forecast mini */}
  <Anim d={130}><Card t={t} s={{padding:14,marginBottom:12,borderColor:`${rem>0?t.ok:t.err}15`}} onClick={()=>go("forecast")}><div style={{display:"flex",alignItems:"center",gap:12}}><IB n={rem>0?"check":"alert"} c={rem>0?t.ok:t.err} sz={36} isz={18}/><div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,color:t.tx}}>{l.forecast}</div><div style={{fontSize:12,color:t.txS}}>{fmt(perDay)} {l.perDay} · {l.remaining}: <span style={{color:rem>0?t.ok:t.err,fontWeight:700}}>{fmt(rem)}</span></div></div><Icon n="chevR" sz={14} c={t.txT}/></div></Card></Anim>
  <Anim d={160}><Card t={t} s={{padding:16,marginBottom:12}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:14,alignItems:"center"}}><span style={{fontSize:14,fontWeight:700,color:t.tx}}>{l.weekExp}</span><span style={{fontSize:13,fontWeight:700,color:t.pri}}>121 600 ₸</span></div><Bar data={week} t={t}/></Card></Anim>
  {/* Compare link */}
  <Anim d={190}><Card t={t} s={{padding:14,marginBottom:12}} onClick={()=>go("compare")}><div style={{display:"flex",alignItems:"center",gap:10}}><IB n="pie" c={t.sec} sz={34} isz={17}/><div style={{flex:1}}><span style={{fontSize:13,fontWeight:700,color:t.tx}}>{l.compare}</span><span style={{fontSize:12,color:t.txS,marginLeft:8}}>{l.thisMonth} vs {l.lastMonth}</span></div><Icon n="chevR" sz={14} c={t.txT}/></div></Card></Anim>
  <Anim d={220}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}><span style={{fontSize:14,fontWeight:700,color:t.tx}}>{l.lastTx}</span><span onClick={()=>go("txs")} className="btn-press" style={{fontSize:12,color:t.sec,cursor:"pointer",fontWeight:600}}>{l.all} →</span></div>{TXS.slice(0,4).map((tx,i)=><TxRow key={tx.id} tx={tx} t={t} last={i===3} go={go}/>)}</Anim>
  <Anim d={280}><Card t={t} s={{padding:16,marginTop:12,borderColor:`${t.pur}20`}} onClick={()=>go("ai")}><div style={{display:"flex",gap:12,alignItems:"flex-start"}}><IB n="star" c={t.pur} sz={36} isz={18}/><div><p style={{margin:0,fontSize:13,fontWeight:700,color:t.tx}}>{l.aiTip}</p><p style={{margin:"5px 0 0",fontSize:12,color:t.txM,lineHeight:1.6}}>28% → {l.food}. Спроси AI помощника для советов →</p></div></div></Card></Anim>
  {/* FAB add tx */}
  <div onClick={()=>go("add")} className="btn-press" style={{position:"fixed",bottom:100,right:20,width:52,height:52,borderRadius:"50%",background:`linear-gradient(135deg,${t.sec},${t.pri})`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",boxShadow:`0 4px 20px ${t.pri}40`,zIndex:5}}><Icon n="plus" sz={24} c="#fff"/></div>
  </div>}

/* ═══ TRANSACTIONS with detail view ═══ */
function Transactions({t,l,go}){
  const[f,setF]=useState("all");const[q,setQ]=useState("");const[detail,setDetail]=useState(null);
  const fl=[{id:"all",n:l.all},{id:"food",n:l.food},{id:"transport",n:l.taxi},{id:"housing",n:l.housing},{id:"income",n:l.income}];
  const list=f==="all"?TXS:TXS.filter(x=>x.cat===f);
  const filtered=q?list.filter(x=>x.n.toLowerCase().includes(q.toLowerCase())):list;

  return<div className="screen-scroll"><BackHeader title={l.txTitle} go={go} t={t}/>
    <Anim d={40}><div style={{display:"flex",alignItems:"center",gap:8,padding:"10px 14px",background:t.card,borderRadius:13,border:`1px solid ${t.bd}`,marginBottom:12,boxShadow:t.sh}}><Icon n="search" sz={18} c={t.txT}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={l.search} style={{flex:1,border:"none",background:"none",color:t.tx,fontSize:14,outline:"none"}}/></div></Anim>
    <Anim d={60}><div style={{display:"flex",gap:7,marginBottom:14,overflowX:"auto",paddingBottom:2}}>{fl.map(x=><button key={x.id} className="btn-press" onClick={()=>setF(x.id)} style={{padding:"7px 16px",borderRadius:20,border:"none",whiteSpace:"nowrap",background:f===x.id?t.pri:t.card,color:f===x.id?"#fff":t.txS,fontSize:13,fontWeight:600,cursor:"pointer",boxShadow:f===x.id?`0 2px 8px ${t.pri}30`:t.sh}}>{x.n}</button>)}</div></Anim>
    {filtered.map((tx,i)=>{const cat=CATS.find(c=>c.id===tx.cat);return<div key={tx.id} className="btn-press anim-rise" onClick={()=>setDetail(tx)} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 0",borderBottom:i===filtered.length-1?"none":`1px solid ${t.bdL}`,cursor:"pointer"}}><IB n={cat?.ic||"wallet"} c={cat?.c||t.ok}/><div style={{flex:1,minWidth:0}}><div style={{fontSize:14,fontWeight:600,color:t.tx,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{tx.n}</div><div style={{fontSize:11,color:t.txS,marginTop:2}}>{tx.card} · {tx.t}</div></div><div style={{fontSize:15,fontWeight:700,color:tx.a>0?t.ok:t.tx,whiteSpace:"nowrap",display:"flex",alignItems:"center",gap:4}}>{tx.a>0?"+":"-"}{fmt(tx.a)}<Icon n="chevR" sz={14} c={t.txT}/></div></div>})}
    {filtered.length===0&&<p style={{textAlign:"center",color:t.txS,padding:"30px 0"}}>{l.nothing}</p>}

    {/* TX Detail Modal */}
    {detail&&<div style={{position:"fixed",inset:0,zIndex:300,background:"rgba(0,0,0,.55)",display:"flex",alignItems:"flex-end",justifyContent:"center"}} onClick={()=>setDetail(null)}><div onClick={e=>e.stopPropagation()} className="anim-rise" style={{background:t.card,borderRadius:"22px 22px 0 0",padding:"24px 24px 40px",width:"100%",maxWidth:480,boxShadow:"0 -8px 40px rgba(0,0,0,.3)"}}>
      <div style={{width:40,height:4,borderRadius:2,background:t.sf,margin:"0 auto 16px"}}/>
      <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
        <IB n={CATS.find(c=>c.id===detail.cat)?.ic||"wallet"} c={CATS.find(c=>c.id===detail.cat)?.c||t.ok} sz={48} isz={24}/>
        <div style={{flex:1}}><div style={{fontSize:18,fontWeight:700,color:t.tx}}>{detail.n}</div><div style={{fontSize:13,color:t.txS}}>{detail.card}</div></div>
        <div style={{fontSize:22,fontWeight:800,color:detail.a>0?t.ok:t.err}}>{detail.a>0?"+":"-"}{fmt(detail.a)}</div>
      </div>
      <div style={{background:t.sf,borderRadius:14,padding:14}}>
        {[
          {ic:"list",lb:"Дата",val:detail.d||"—"},
          {ic:"list",lb:"Время",val:detail.t||"—"},
          {ic:"home",lb:"Место",val:detail.loc||"—"},
          {ic:"user",lb:"Отправитель",val:detail.from||"—"},
          {ic:"creditCard",lb:"Карта",val:detail.card||"—"},
          {ic:"shield",lb:"Референс",val:detail.ref||"—"},
        ].map((r,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 0",borderBottom:i<5?`1px solid ${t.bdL}`:"none"}}>
          <Icon n={r.ic} sz={16} c={t.txT}/>
          <span style={{fontSize:12,color:t.txS,minWidth:85}}>{r.lb}</span>
          <span style={{fontSize:13,fontWeight:600,color:t.tx,flex:1,textAlign:"right",wordBreak:"break-all"}}>{r.val}</span>
        </div>)}
      </div>
      <Btn t={t} pri onClick={()=>setDetail(null)} s={{marginTop:16}}>Закрыть</Btn>
    </div></div>}
  </div>
}

/* ═══ BUDGET ═══ */
function Budget({t,l,go}){const colors=[t.sec,t.gold,t.ok];return<div className="screen-scroll"><BackHeader title={l.budgetTitle} go={go} t={t}/><Anim d={50}><Card t={t} s={{padding:20,marginBottom:14,textAlign:"center"}}><div style={{display:"inline-block",position:"relative",marginBottom:14}}><Pie data={CATS} sz={155} hole={t.card}/><div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}><span style={{fontSize:11,color:t.txS}}>{l.total}</span><span style={{fontSize:18,fontWeight:800,color:t.tx}}>239 400 ₸</span></div></div><div style={{display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center"}}>{CATS.map(c=><div key={c.id} style={{display:"flex",alignItems:"center",gap:4}}><div style={{width:8,height:8,borderRadius:2,background:c.c}}/><span style={{fontSize:11,color:t.txS}}>{catName(c.id,l)}</span></div>)}</div></Card></Anim>{CATS.map((c,i)=>{const pct=Math.round((c.a/239400)*100);const lim=LIMITS.find(x=>x.cat===c.id);const limPct=lim?Math.round((c.a/lim.limit)*100):0;const overLimit=lim&&c.a>lim.limit*.8;return<Anim key={c.id} d={80+i*30}><div style={{display:"flex",alignItems:"center",gap:12,padding:"11px 0",borderBottom:`1px solid ${t.bdL}`}}><IB n={c.ic} c={c.c}/><div style={{flex:1}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}><span style={{fontSize:13,fontWeight:600,color:t.tx}}>{catName(c.id,l)}</span><span style={{fontSize:13,fontWeight:700,color:t.tx}}>{fmt(c.a)}{lim?<span style={{fontSize:11,color:overLimit?t.err:t.txT,marginLeft:4}}>/ {fmt(lim.limit)}</span>:null}</span></div><div style={{height:5,borderRadius:3,background:t.sf,overflow:"hidden",position:"relative"}}>{lim&&<div style={{position:"absolute",left:`${Math.min((lim.limit/239400)*100*2.5,100)}%`,top:0,bottom:0,width:2,background:overLimit?t.err:t.txT,opacity:.4,zIndex:1}}/>}<div className="anim-width" style={{height:"100%",borderRadius:3,width:`${lim?limPct:pct}%`,background:overLimit?t.err:c.c,position:"relative",zIndex:0}}/></div></div></div></Anim>})}<Anim d={320}><h3 style={{fontSize:16,fontWeight:700,color:t.tx,margin:"22px 0 12px",display:"flex",alignItems:"center",gap:8}}><Icon n="target" sz={18} c={t.tx}/>{l.myGoals}</h3></Anim>{GOALS.map((g,i)=>{const pct=Math.round((g.cur/g.tgt)*100);const cl=colors[i%3];return<Anim key={g.n} d={360+i*50}><Card t={t} s={{padding:16,marginBottom:10}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}><div style={{display:"flex",alignItems:"center",gap:8}}><IB n={g.ic} c={cl} sz={36} isz={18}/><span style={{fontSize:14,fontWeight:700,color:t.tx}}>{g.n}</span></div><span style={{fontSize:14,fontWeight:800,color:cl}}>{pct}%</span></div><div style={{height:8,borderRadius:4,background:t.sf,overflow:"hidden"}}><div className="anim-width" style={{height:"100%",borderRadius:4,width:`${pct}%`,background:`linear-gradient(90deg,${cl},${cl}BB)`,boxShadow:`0 0 8px ${cl}35`}}/></div><div style={{display:"flex",justifyContent:"space-between",marginTop:7}}><span style={{fontSize:11,color:t.txS}}>{fmt(g.cur)}</span><span style={{fontSize:11,color:t.txS}}>{fmt(g.tgt)}</span></div></Card></Anim>})}</div>}

/* ═══ CANDLESTICK CHART ═══ */
const CandleChart=({candles,color,t,w=300,h=140})=>{
  if(!candles||!candles.length)return null;
  const allP=candles.flatMap(c=>[c.h,c.l]);const mx=Math.max(...allP),mn=Math.min(...allP),rng=mx-mn||1;
  const cw=Math.floor((w-20)/candles.length),gap=2;
  const y=v=>5+((mx-v)/rng)*(h-10);
  return<svg width={w} height={h} style={{display:"block"}}>{candles.map((c,i)=>{
    const x=10+i*cw+cw/2;const up=c.c>=c.o;const cl=up?t.ok:t.err;
    const bT=Math.min(y(c.o),y(c.c)),bB=Math.max(y(c.o),y(c.c)),bH=Math.max(bB-bT,1);
    return<g key={i}><line x1={x} y1={y(c.h)} x2={x} y2={y(c.l)} stroke={cl} strokeWidth="1.2"/><rect x={x-cw/2+gap} y={bT} width={cw-gap*2} height={bH} fill={cl} rx="1"/></g>
  })}</svg>
};

/* ═══ INVEST MAIN ═══ */
function Invest({t,l,go}){
  const[sel,setSel]=useState(null);const[tab,setTab]=useState("all");const[buyModal,setBuyModal]=useState(null);const[qty,setQty]=useState("1");
  const portVal=STOCKS.reduce((s,x)=>{const p=typeof x.p==="number"?x.p:0;return s+p*x.q},0);
  const filtered=tab==="all"?STOCKS:STOCKS.filter(x=>x.type===tab);

  if(sel){const s=sel;const val=s.p*s.q;return<div className="screen-scroll">
    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}><div onClick={()=>setSel(null)} className="btn-press" style={{width:36,height:36,borderRadius:11,background:t.card,border:`1px solid ${t.bd}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><Icon n="back" sz={18} c={t.txS}/></div><h2 style={{fontSize:20,fontWeight:700,color:t.tx,margin:0}}>{s.n}</h2><span style={{fontSize:12,color:t.txS,marginLeft:"auto"}}>{s.t}</span></div>
    <Anim d={30}><Card t={t} s={{padding:18,marginBottom:12}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
        <div><div style={{fontSize:28,fontWeight:800,color:t.tx}}>{fmtP(s.p)}</div><div style={{fontSize:13,color:s.ch>0?t.ok:t.err,fontWeight:700}}>{s.ch>0?"+":""}{s.ch}%</div></div>
        <div style={{textAlign:"right"}}><div style={{fontSize:12,color:t.txS}}>{s.sec}</div><div style={{fontSize:12,color:t.txS}}>Vol: {s.vol}</div></div>
      </div>
      <CandleChart candles={s.candles} color={s.ch>0?t.ok:t.err} t={t} w={320} h={160}/>
    </Card></Anim>
    <Anim d={80}><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:12}}>
      <Card t={t} s={{padding:12,textAlign:"center"}}><div style={{fontSize:11,color:t.txS}}>Bid</div><div style={{fontSize:16,fontWeight:700,color:t.ok}}>{fmtP(s.buyP)}</div></Card>
      <Card t={t} s={{padding:12,textAlign:"center"}}><div style={{fontSize:11,color:t.txS}}>Ask</div><div style={{fontSize:16,fontWeight:700,color:t.err}}>{fmtP(s.sellP)}</div></Card>
    </div></Anim>
    <Anim d={110}><Card t={t} s={{padding:14,marginBottom:12}}>
      <div style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${t.bdL}`}}><span style={{fontSize:12,color:t.txS}}>Капитализация</span><span style={{fontSize:13,fontWeight:700,color:t.tx}}>{s.mcap}</span></div>
      {s.pe!=null&&<div style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${t.bdL}`}}><span style={{fontSize:12,color:t.txS}}>P/E</span><span style={{fontSize:13,fontWeight:700,color:t.tx}}>{s.pe}</span></div>}
      {s.div!=null&&<div style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${t.bdL}`}}><span style={{fontSize:12,color:t.txS}}>Дивиденд</span><span style={{fontSize:13,fontWeight:700,color:t.ok}}>{s.div}%</span></div>}
      <div style={{display:"flex",justifyContent:"space-between",padding:"6px 0"}}><span style={{fontSize:12,color:t.txS}}>У вас</span><span style={{fontSize:13,fontWeight:700,color:t.tx}}>{s.q} шт = {fmtP(val)}</span></div>
    </Card></Anim>
    <Anim d={140}><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
      <Btn t={t} pri onClick={()=>setBuyModal({...s,side:"buy"})} s={{background:`linear-gradient(135deg,${t.ok},${t.ok}CC)`}}>Купить</Btn>
      <Btn t={t} pri onClick={()=>setBuyModal({...s,side:"sell"})} s={{background:`linear-gradient(135deg,${t.err},${t.err}CC)`}}>Продать</Btn>
    </div></Anim>
    <Anim d={180}><Card t={t} s={{padding:14,marginTop:14}}><h4 style={{margin:"0 0 8px",fontSize:13,fontWeight:700,color:t.tx}}>История цен (12 периодов)</h4><div style={{display:"flex",gap:4,flexWrap:"wrap"}}>{s.hist.map((p,i)=><span key={i} style={{fontSize:11,color:i===s.hist.length-1?t.pri:t.txS,fontWeight:i===s.hist.length-1?700:400,padding:"2px 6px",borderRadius:6,background:t.sf}}>{fmtP(p)}</span>)}</div></Card></Anim>
    {buyModal&&<div style={{position:"fixed",inset:0,zIndex:300,background:"rgba(0,0,0,.6)",display:"flex",alignItems:"flex-end",justifyContent:"center"}} onClick={()=>setBuyModal(null)}><div onClick={e=>e.stopPropagation()} style={{background:t.card,borderRadius:"20px 20px 0 0",padding:"24px 24px 40px",width:"100%",maxWidth:480,boxShadow:"0 -8px 40px rgba(0,0,0,.3)"}}>
      <div style={{width:40,height:4,borderRadius:2,background:t.sf,margin:"0 auto 16px"}}/>
      <h3 style={{margin:"0 0 14px",fontSize:18,fontWeight:700,color:t.tx}}>{buyModal.side==="buy"?"Купить":"Продать"} {buyModal.n}</h3>
      <div style={{fontSize:13,color:t.txS,marginBottom:8}}>Цена: {fmtP(buyModal.side==="buy"?buyModal.buyP:buyModal.sellP)}</div>
      <Input t={t} label="Количество" val={qty} set={setQty} type="number" ph="1"/>
      <div style={{fontSize:14,fontWeight:700,color:t.tx,marginBottom:14}}>Итого: {fmtP((buyModal.side==="buy"?buyModal.buyP:buyModal.sellP)*Number(qty||0))}</div>
      <Btn t={t} pri onClick={()=>{setBuyModal(null);setQty("1")}} s={{background:buyModal.side==="buy"?`linear-gradient(135deg,${t.ok},${t.ok}CC)`:`linear-gradient(135deg,${t.err},${t.err}CC)`}}>{buyModal.side==="buy"?"Подтвердить покупку":"Подтвердить продажу"}</Btn>
    </div></div>}
  </div>}

  return<div className="screen-scroll"><BackHeader title={l.investTitle} go={go} t={t}/>
    <Anim d={30}><Card t={t} s={{padding:20,marginBottom:14,borderColor:`${t.ok}18`}}>
      <p style={{margin:0,fontSize:11,color:t.txS,textTransform:"uppercase",letterSpacing:1.2,fontWeight:600}}>{l.portVal}</p>
      <h2 style={{margin:"6px 0 0",fontSize:28,fontWeight:800,color:t.tx,letterSpacing:-.5}}>{fmtP(portVal)}</h2>
      <div style={{display:"flex",alignItems:"center",gap:6,marginTop:6}}><Icon n="up" sz={14} c={t.ok}/><span style={{fontSize:14,fontWeight:700,color:t.ok}}>+42 300 ₸</span><span style={{fontSize:12,color:t.txS}}>{l.allTime}</span></div>
      <div style={{marginTop:14}}><MiniChart data={[520000,535000,510000,560000,548000,580000,598000,610000,590000,620000,portVal/1000]} color={t.ok} w={280} h={48}/></div>
    </Card></Anim>
    <Anim d={60}><div style={{display:"flex",gap:7,marginBottom:14}}>{[{id:"all",n:l.all},{id:"stock",n:"KASE"},{id:"crypto",n:"Крипто"}].map(x=><button key={x.id} className="btn-press" onClick={()=>setTab(x.id)} style={{padding:"7px 16px",borderRadius:20,border:"none",whiteSpace:"nowrap",background:tab===x.id?t.pri:t.card,color:tab===x.id?"#fff":t.txS,fontSize:13,fontWeight:600,cursor:"pointer",boxShadow:tab===x.id?`0 2px 8px ${t.pri}30`:t.sh}}>{x.n}</button>)}</div></Anim>
    <Anim d={80}><h3 style={{fontSize:15,fontWeight:700,color:t.tx,margin:"0 0 10px"}}>{l.assets}</h3></Anim>
    {filtered.map((s,i)=><Anim key={s.t} d={100+i*40}><div onClick={()=>setSel(s)} className="btn-press" style={{display:"flex",alignItems:"center",gap:12,padding:"12px 0",borderBottom:`1px solid ${t.bdL}`,cursor:"pointer"}}>
      <div style={{width:42,height:42,borderRadius:12,background:s.ch>0?`${t.ok}10`:`${t.err}10`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,color:s.ch>0?t.ok:t.err}}>{s.t.length>3?s.t.slice(0,3):s.t}</div>
      <div style={{flex:1,minWidth:0}}><div style={{fontSize:14,fontWeight:600,color:t.tx}}>{s.n}</div><div style={{fontSize:11,color:t.txS}}>{s.t} · {s.q} шт · {s.sec}</div></div>
      <div style={{textAlign:"right",minWidth:80}}><MiniChart data={s.hist.slice(-7)} color={s.ch>0?t.ok:t.err} w={55} h={24}/><div style={{fontSize:12,fontWeight:700,color:s.ch>0?t.ok:t.err,marginTop:2}}>{s.ch>0?"+":""}{s.ch}%</div></div>
      <Icon n="chevR" sz={14} c={t.txT}/>
    </div></Anim>)}
    <Anim d={340}><Card t={t} s={{padding:16,marginTop:16}}><h3 style={{fontSize:14,fontWeight:700,color:t.tx,margin:"0 0 10px",display:"flex",alignItems:"center",gap:6}}><Icon n="star" sz={16} c={t.gold}/>{l.simTitle}</h3><p style={{fontSize:12,color:t.txS,margin:"0 0 12px"}}>{l.simDesc} <span style={{color:t.gold,fontWeight:800}}>100 000 ₸</span> {l.inKASE}</p><div style={{display:"flex",gap:8}}>{[{p:"6 мес",v:108000},{p:"1 год",v:118000},{p:"3 года",v:152000}].map(x=><div key={x.p} style={{flex:1,background:t.sf,borderRadius:12,padding:"10px 6px",textAlign:"center"}}><div style={{fontSize:11,color:t.txS}}>{x.p}</div><div style={{fontSize:14,fontWeight:800,color:t.ok,marginTop:4}}>{fmt(x.v)}</div></div>)}</div></Card></Anim>
  </div>
}

/* ═══ ADD TX ═══ */
function AddTx({go,t,l}){const[amt,setAmt]=useState("");const[cat,setCat]=useState(null);const qc=[{ic:"food",n:l.food,id:"food"},{ic:"car",n:l.taxi,id:"transport"},{ic:"cart",n:l.market,id:"market"},{ic:"home",n:l.housing,id:"housing"},{ic:"wifi",n:l.comm,id:"comm"},{ic:"pill",n:l.pharmacy,id:"med"},{ic:"bag",n:l.clothes,id:"clothes"},{ic:"film",n:l.cinema,id:"fun"}];const keys=["1","2","3","4","5","6","7","8","9",".","0","del"];return<div className="screen-scroll" style={{display:"flex",flexDirection:"column"}}><BackHeader title={l.addTitle} go={go} t={t}/><Anim d={40}><div style={{textAlign:"center",margin:"8px 0 16px"}}><span style={{fontSize:42,fontWeight:800,color:t.tx,letterSpacing:-1}}>{amt||"0"} <span style={{fontSize:20,color:t.txS}}>₸</span></span></div></Anim><Anim d={80}><div style={{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:8,marginBottom:14}}>{qc.map(c=><div key={c.id} onClick={()=>setCat(c.id)} className="btn-press" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:5,padding:"10px 4px",borderRadius:14,cursor:"pointer",background:cat===c.id?`${t.pri}12`:t.card,border:`1.5px solid ${cat===c.id?t.pri:t.bd}`,transition:"all .2s"}}><Icon n={c.ic} sz={20} c={cat===c.id?t.pri:t.txS}/><span style={{fontSize:10,color:cat===c.id?t.pri:t.txS,fontWeight:600}}>{c.n}</span></div>)}</div></Anim><div style={{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:7,flex:1,maxHeight:220}}>{keys.map(k=><button key={k} className="btn-press" onClick={()=>{if(k==="del")setAmt(a=>a.slice(0,-1));else setAmt(a=>a+k)}} style={{border:"none",borderRadius:14,background:k==="del"?t.sf:t.card,color:t.tx,fontSize:k==="del"?16:22,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>{k==="del"?<Icon n="back" sz={20} c={t.txS}/>:k}</button>)}</div><Btn t={t} pri={!!(amt&&cat)} dis={!amt||!cat} onClick={()=>go("home")} s={{marginTop:14}}>{l.addBtn}</Btn></div>}

/* ═══ SUBS / SPLITS / NOTIFS ═══ */
function SubsScr({t,l,go}){const total=SUBS.reduce((s,x)=>s+x.a,0);return<div className="screen-scroll"><BackHeader title={l.subsTitle} go={go} t={t}/><Anim d={50}><Card t={t} s={{padding:20,marginBottom:14,textAlign:"center"}}><p style={{margin:0,fontSize:12,color:t.txS}}>{l.monthly}</p><h2 style={{margin:"6px 0 0",fontSize:28,fontWeight:800,color:t.pur}}>{fmt(total)}</h2><p style={{margin:"4px 0 0",fontSize:12,color:t.txS}}>= {fmt(total*12)} {l.perYear}</p></Card></Anim>{SUBS.map((s,i)=><Anim key={s.n} d={100+i*50}><div style={{display:"flex",alignItems:"center",gap:12,padding:"13px 0",borderBottom:`1px solid ${t.bdL}`}}><div style={{width:42,height:42,borderRadius:13,background:`${s.c}14`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon n="repeat" sz={20} c={s.c}/></div><div style={{flex:1}}><div style={{fontSize:14,fontWeight:600,color:t.tx}}>{s.n}</div><div style={{fontSize:11,color:t.txS}}>{l.nextCharge}: {s.next}</div></div><span style={{fontSize:15,fontWeight:700,color:t.tx}}>{fmt(s.a)}</span></div></Anim>)}</div>}
function SplitsScr({t,l,go}){const owe=SPLITS.reduce((s,x)=>s+x.my,0);return<div className="screen-scroll"><BackHeader title={l.splitsTitle} go={go} t={t}/><Anim d={50}><Card t={t} s={{padding:20,marginBottom:14,textAlign:"center"}}><p style={{margin:0,fontSize:12,color:t.txS}}>{owe>0?l.owedToYou:l.youOwe}</p><h2 style={{margin:"6px 0 0",fontSize:28,fontWeight:800,color:owe>0?t.ok:t.err}}>{owe>0?"+":""}{fmt(owe)}</h2></Card></Anim>{SPLITS.map((s,i)=><Anim key={s.id} d={100+i*50}><Card t={t} s={{padding:16,marginBottom:10}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}><div style={{display:"flex",alignItems:"center",gap:8}}><IB n="users" c={t.sec} sz={36} isz={18}/><span style={{fontSize:14,fontWeight:700,color:t.tx}}>{s.n}</span></div><span style={{fontSize:15,fontWeight:700,color:s.my>0?t.ok:t.err}}>{s.my>0?"+":""}{fmt(s.my)}</span></div><div style={{fontSize:12,color:t.txS}}>{l.totalSplit}: {fmt(s.tot)} · {s.ppl.length} {l.ppl} · {l.paidBy} {s.paid}</div><div style={{display:"flex",gap:4,marginTop:8,flexWrap:"wrap"}}>{s.ppl.map(p=><div key={p} style={{padding:"3px 10px",borderRadius:8,background:t.sf,fontSize:11,color:t.txM,fontWeight:500}}>{p}</div>)}</div></Card></Anim>)}</div>}
function NotifsScr({t,l,go}){return<div className="screen-scroll"><BackHeader title={l.notifsTitle} go={go} t={t}/>{NOTIFS.map((n,i)=><Anim key={n.id} d={50+i*60}><Card t={t} s={{padding:16,marginBottom:10}} onClick={()=>go(n.ic==="chart"?"invest":n.ic==="alert"?"budget":"home")}><div style={{display:"flex",gap:12,alignItems:"flex-start"}}><IB n={n.ic} c={t[n.cl]} sz={40} isz={20}/><div style={{flex:1}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:14,fontWeight:700,color:t.tx}}>{n.title}</span><span style={{fontSize:11,color:t.txT}}>{n.ago}</span></div><p style={{margin:"4px 0 0",fontSize:12,color:t.txM,lineHeight:1.5}}>{n.msg}</p></div><Icon n="chevR" sz={14} c={t.txT}/></div></Card></Anim>)}</div>}

/* ═══ SETTINGS SUB-SCREENS ═══ */
function LangScreen({t,l,go,lang,setLang}){return<div className="screen-scroll"><BackHeader title={l.lang} go={go} t={t} to="settings"/>{[["ru","Русский 🇷🇺"],["kz","Қазақша 🇰🇿"],["en","English 🇬🇧"]].map(([id,lb])=><Anim key={id}><Card t={t} s={{padding:16,marginBottom:10,borderColor:lang===id?t.pri:t.bd}} onClick={()=>{setLang(id);go("settings")}}><div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}><span style={{fontSize:15,fontWeight:600,color:t.tx}}>{lb}</span>{lang===id&&<Icon n="check" sz={20} c={t.pri}/>}</div></Card></Anim>)}</div>}
function PremScreen({t,l,go,user,setUser}){const isPrem=user?.premium;return<div className="screen-scroll"><BackHeader title={l.premium} go={go} t={t} to="settings"/><Anim><Card t={t} s={{padding:24,textAlign:"center",borderColor:`${t.gold}30`}}><div style={{width:56,height:56,borderRadius:16,background:`${t.gold}15`,display:"inline-flex",alignItems:"center",justifyContent:"center",marginBottom:12}}><Icon n="crown" sz={28} c={t.gold}/></div><h2 style={{margin:"0 0 8px",fontSize:22,fontWeight:800,color:t.tx}}>FinTrack Premium</h2><p style={{margin:0,fontSize:14,color:t.txM,lineHeight:1.6}}>{l.premDesc}</p><p style={{margin:"12px 0 16px",fontSize:20,fontWeight:800,color:t.gold}}>{l.premPrice}</p>{isPrem?<div style={{padding:"10px 20px",borderRadius:10,background:`${t.ok}15`,display:"inline-flex",alignItems:"center",gap:6}}><Icon n="check" sz={18} c={t.ok}/><span style={{fontSize:14,fontWeight:700,color:t.ok}}>{l.premActive}</span></div>:<Btn t={t} pri onClick={async()=>{const u={...user,premium:true};setUser(u);await DB.set(`user:${u.email}`,u)}}>{l.premBtn}</Btn>}</Card></Anim></div>}
function SecurityScreen({t,l,go}){const[tfa,setTfa]=useState(false);return<div className="screen-scroll"><BackHeader title={l.security} go={go} t={t} to="settings"/><Anim><Card t={t} s={{padding:16,marginBottom:12}}><div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}><div style={{display:"flex",alignItems:"center",gap:10}}><IB n="shield" c={t.sec} sz={36} isz={18}/><div><div style={{fontSize:14,fontWeight:600,color:t.tx}}>{l.sec2fa}</div><div style={{fontSize:12,color:t.txS}}>{l.secDesc}</div></div></div><Toggle on={tfa} t={t} onToggle={()=>setTfa(!tfa)}/></div></Card></Anim><Anim d={60}><SettRow ic="lock" label={l.secChange} t={t} onClick={()=>{}}/></Anim></div>}
function ExportScreen({t,l,go}){const[done,setDone]=useState("");return<div className="screen-scroll"><BackHeader title={l.export} go={go} t={t} to="settings"/><Anim><p style={{fontSize:14,color:t.txM,margin:"0 0 16px"}}>{l.exportDesc}</p></Anim><Anim d={60}><Btn t={t} pri onClick={()=>setDone("CSV")} s={{marginBottom:10}}>{l.exportCSV}</Btn></Anim><Anim d={100}><Btn t={t} pri onClick={()=>setDone("Excel")} s={{background:`linear-gradient(135deg,${t.sec},${t.sec}CC)`}}>{l.exportExcel}</Btn></Anim>{done&&<Anim><div style={{marginTop:16,padding:14,borderRadius:12,background:`${t.ok}15`,display:"flex",alignItems:"center",gap:8}}><Icon n="check" sz={20} c={t.ok}/><span style={{fontSize:14,fontWeight:600,color:t.ok}}>{l.exported} ({done})</span></div></Anim>}</div>}
function NotifsSettScreen({t,l,go,user,setUser}){const on=user?.notifsOn!==false;const toggle=async()=>{const u={...user,notifsOn:!on};setUser(u);await DB.set(`user:${u.email}`,u)};return<div className="screen-scroll"><BackHeader title={l.notifs} go={go} t={t} to="settings"/><Anim><Card t={t} s={{padding:16}}><div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}><div style={{display:"flex",alignItems:"center",gap:10}}><IB n="bell" c={t.sec} sz={36} isz={18}/><div><div style={{fontSize:14,fontWeight:600,color:t.tx}}>{l.notifs}</div><div style={{fontSize:12,color:t.txS}}>{on?l.enabled:l.disabled}</div></div></div><Toggle on={on} t={t} onToggle={toggle}/></div></Card></Anim></div>}
function AboutScreen({t,l,go}){return<div className="screen-scroll"><BackHeader title={l.about} go={go} t={t} to="settings"/><Anim><Card t={t} s={{padding:24,textAlign:"center"}}><div style={{width:56,height:56,borderRadius:16,background:`linear-gradient(135deg,${t.pri},${t.sec})`,display:"inline-flex",alignItems:"center",justifyContent:"center",marginBottom:12}}><Icon n="wallet" sz={28} c="#fff"/></div><h2 style={{margin:"0 0 4px",fontSize:20,fontWeight:800,color:t.tx}}>FinTrack KZ</h2><p style={{margin:0,fontSize:13,color:t.txS}}>{l.aboutVer}</p><p style={{margin:"8px 0 0",fontSize:14,color:t.txM}}>{l.aboutDesc}</p><p style={{margin:"4px 0 0",fontSize:12,color:t.txT}}>{l.aboutDev}</p></Card></Anim></div>}
function Settings({t,l,go,theme,setTheme,user,setUser}){const isDark=theme==="dark";return<div className="screen-scroll"><BackHeader title={l.settingsTitle} go={go} t={t} to="profile"/><Anim><SettRow ic={isDark?"moon":"sun"} label={isDark?l.themeDark:l.themeLight} t={t} onClick={()=>setTheme(isDark?"light":"dark")} right={<Toggle on={isDark} t={t} onToggle={()=>setTheme(isDark?"light":"dark")}/>}/></Anim><Anim d={30}><SettRow ic="globe" label={l.lang} t={t} onClick={()=>go("lang")}/></Anim><Anim d={60}><SettRow ic="bell" label={l.notifs} t={t} onClick={()=>go("notifsSet")} right={<span style={{fontSize:12,color:t.txS,marginRight:4}}>{user?.notifsOn!==false?l.on:l.off}</span>}/></Anim><Anim d={90}><SettRow ic="dl" label={l.export} t={t} onClick={()=>go("export")}/></Anim><Anim d={120}><SettRow ic="lock" label={l.security} t={t} onClick={()=>go("security")}/></Anim><Anim d={150}><SettRow ic="crown" label={l.premium} t={t} onClick={()=>go("premium")} right={user?.premium?<Icon n="check" sz={16} c={t.ok}/>:<Icon n="chevR" sz={16} c={t.txT}/>}/></Anim><Anim d={180}><SettRow ic="info" label={l.about} t={t} onClick={()=>go("about")}/></Anim></div>}

/* ═══ CURRENCY RATES ═══ */
const RATES=[{c:"USD",flag:"🇺🇸",rate:476.5,ch:+0.8,spark:[470,472,474,473,476,475,476.5]},{c:"EUR",flag:"🇪🇺",rate:518.2,ch:-0.3,spark:[520,519,521,518,517,519,518.2]},{c:"RUB",flag:"🇷🇺",rate:5.12,ch:+1.2,spark:[5.0,5.05,5.08,5.1,5.09,5.11,5.12]}];
const LIMITS=[{cat:"food",limit:80000},{cat:"transport",limit:30000},{cat:"housing",limit:50000},{cat:"fun",limit:40000},{cat:"clothes",limit:35000},{cat:"market",limit:25000}];
const COMPARE=[{cat:"food",cur:67800,prev:60500},{cat:"transport",cur:23400,prev:28000},{cat:"housing",cur:45000,prev:44000},{cat:"fun",cur:32000,prev:25000},{cat:"clothes",cur:28500,prev:31000},{cat:"market",cur:19200,prev:16000}];

/* ═══ THEMED BG PER SCREEN ═══ */
const ScreenBg=({t,variant="default"})=>{
  const configs={
    default:{blobs:[{x:"-8%",y:"-10%",c:t.pri,s:300},{x:"-12%",y:"80%",c:t.sec,s:350},{x:"90%",y:"40%",c:t.gold,s:200}],icons:[{ic:"wallet",x:30,y:60,s:120,c:t.pri},{ic:"chart",x:"85%",y:"75%",s:100,c:t.sec}]},
    finance:{blobs:[{x:"85%",y:"-5%",c:t.ok,s:280},{x:"-10%",y:"60%",c:t.gold,s:300},{x:"70%",y:"85%",c:t.pri,s:180}],icons:[{ic:"pie",x:20,y:50,s:110,c:t.ok},{ic:"target",x:"80%",y:"80%",s:90,c:t.gold}]},
    invest:{blobs:[{x:"90%",y:"5%",c:t.ok,s:320},{x:"-5%",y:"45%",c:t.sec,s:250},{x:"50%",y:"90%",c:t.gold,s:200}],icons:[{ic:"chart",x:25,y:70,s:130,c:t.ok},{ic:"zap",x:"88%",y:"65%",s:80,c:t.gold}]},
    social:{blobs:[{x:"-8%",y:"10%",c:t.sec,s:300},{x:"85%",y:"70%",c:t.pur,s:280},{x:"30%",y:"90%",c:t.pri,s:180}],icons:[{ic:"users",x:30,y:80,s:100,c:t.sec},{ic:"split",x:"85%",y:"20%",s:90,c:t.pur}]},
    profile:{blobs:[{x:"80%",y:"-5%",c:t.sec,s:300},{x:"-10%",y:"50%",c:t.pri,s:280},{x:"60%",y:"85%",c:t.gold,s:200}],icons:[{ic:"user",x:20,y:60,s:110,c:t.sec},{ic:"trophy",x:"85%",y:"75%",s:90,c:t.gold}]},
    settings:{blobs:[{x:"85%",y:"10%",c:t.pur,s:260},{x:"-8%",y:"65%",c:t.sec,s:300}],icons:[{ic:"settings",x:30,y:50,s:100,c:t.pur},{ic:"shield",x:"80%",y:"80%",s:80,c:t.sec}]},
    notifs:{blobs:[{x:"80%",y:"-5%",c:t.warn,s:280},{x:"-10%",y:"70%",c:t.err,s:250}],icons:[{ic:"bell",x:25,y:55,s:110,c:t.warn},{ic:"alert",x:"85%",y:"75%",s:80,c:t.err}]},
    rates:{blobs:[{x:"85%",y:"5%",c:t.gold,s:300},{x:"-10%",y:"55%",c:t.ok,s:280}],icons:[{ic:"globe",x:25,y:60,s:120,c:t.gold},{ic:"chart",x:"85%",y:"70%",s:90,c:t.ok}]},
  };
  const cfg=configs[variant]||configs.default;
  return<div style={{position:"fixed",inset:0,pointerEvents:"none",overflow:"hidden",zIndex:0}}>
    {cfg.blobs.map((b,i)=><div key={i} style={{position:"absolute",left:b.x,top:b.y,width:b.s,height:b.s,borderRadius:"50%",background:`radial-gradient(circle,${b.c}08,transparent 70%)`,filter:"blur(60px)"}}/>)}
    {cfg.icons.map((ic,i)=><svg key={i} style={{position:"absolute",left:ic.x,top:ic.y,opacity:.025}} width={ic.s} height={ic.s} viewBox="0 0 24 24" fill="none" stroke={ic.c} strokeWidth=".5"><path d={PD[ic.ic]}/></svg>)}
  </div>;
};

/* ═══ TOOLTIP SYSTEM ═══ */
function Tooltip({text,t,onDismiss}){
  return<div className="anim-rise" style={{position:"relative",background:`linear-gradient(135deg,${t.pri},${t.priD})`,color:"#fff",padding:"10px 14px",borderRadius:12,fontSize:12,fontWeight:600,marginBottom:10,display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,boxShadow:`0 4px 16px ${t.pri}30`}}>
    <span>{text}</span>
    <button onClick={onDismiss} style={{background:"rgba(255,255,255,.2)",border:"none",borderRadius:8,color:"#fff",padding:"4px 10px",fontSize:11,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap"}}>{onDismiss._label||"OK"}</button>
  </div>;
}
function useTips(){const[seen,setSeen]=useState({});const dismiss=k=>setSeen(p=>({...p,[k]:true}));const show=k=>!seen[k];return{show,dismiss};}

/* ═══ GLOBAL SEARCH ═══ */
function GlobalSearch({t,l,go,onClose}){
  const[q,setQ]=useState("");
  const txR=q?TXS.filter(x=>x.n.toLowerCase().includes(q.toLowerCase())):[];
  const subR=q?SUBS.filter(x=>x.n.toLowerCase().includes(q.toLowerCase())):[];
  const setR=q?[
    {n:l.themeDark,ic:"moon",to:"settings"},{n:l.lang,ic:"globe",to:"lang"},{n:l.notifs,ic:"bell",to:"notifsSet"},{n:l.export,ic:"dl",to:"export"},{n:l.security,ic:"lock",to:"security"},{n:l.premium,ic:"crown",to:"premium"},{n:l.about,ic:"info",to:"about"},
    {n:l.rates,ic:"globe",to:"rates"},{n:l.forecast,ic:"chart",to:"forecast"},{n:l.compare,ic:"pie",to:"compare"},{n:l.budget,ic:"pie",to:"budget"},{n:l.subs,ic:"repeat",to:"subs"},{n:l.splits,ic:"split",to:"splits"},{n:l.investTitle,ic:"chart",to:"invest"},
  ].filter(x=>x.n.toLowerCase().includes(q.toLowerCase())):[];
  const hasResults=txR.length+subR.length+setR.length>0;
  return<div style={{position:"fixed",inset:0,zIndex:100,background:t.bg,overflow:"auto"}}>
    <div style={{maxWidth:820,margin:"0 auto",padding:"20px 24px"}}>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
        <div style={{flex:1,display:"flex",alignItems:"center",gap:8,padding:"12px 14px",background:t.card,borderRadius:14,border:`1.5px solid ${t.pri}`,boxShadow:`0 0 0 3px ${t.pri}15`}}><Icon n="search" sz={20} c={t.pri}/><input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder={l.globalSearch} style={{flex:1,border:"none",background:"none",color:t.tx,fontSize:16,fontWeight:500,outline:"none"}}/></div>
        <div onClick={onClose} className="btn-press" style={{width:42,height:42,borderRadius:13,background:t.card,border:`1px solid ${t.bd}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><Icon n="x" sz={18} c={t.txS}/></div>
      </div>
      {q&&!hasResults&&<p style={{textAlign:"center",color:t.txS,padding:"40px 0"}}>{l.nothing}</p>}
      {txR.length>0&&<><h3 style={{fontSize:13,fontWeight:700,color:t.txS,margin:"0 0 8px",textTransform:"uppercase",letterSpacing:1}}>{l.gsTx}</h3>{txR.map((tx,i)=><TxRow key={tx.id} tx={tx} t={t} last={i===txR.length-1} go={s=>{onClose();go(s)}}/>)}</>}
      {subR.length>0&&<><h3 style={{fontSize:13,fontWeight:700,color:t.txS,margin:"16px 0 8px",textTransform:"uppercase",letterSpacing:1}}>{l.gsSub}</h3>{subR.map(s=><div key={s.n} onClick={()=>{onClose();go("subs")}} className="btn-press" style={{display:"flex",alignItems:"center",gap:12,padding:"12px 0",borderBottom:`1px solid ${t.bdL}`,cursor:"pointer"}}><div style={{width:38,height:38,borderRadius:11,background:`${s.c}14`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon n="repeat" sz={18} c={s.c}/></div><span style={{flex:1,fontSize:14,fontWeight:600,color:t.tx}}>{s.n}</span><span style={{fontSize:14,fontWeight:700,color:t.tx}}>{fmt(s.a)}</span></div>)}</>}
      {setR.length>0&&<><h3 style={{fontSize:13,fontWeight:700,color:t.txS,margin:"16px 0 8px",textTransform:"uppercase",letterSpacing:1}}>{l.gsSet}</h3>{setR.map(s=><div key={s.n} onClick={()=>{onClose();go(s.to)}} className="btn-press" style={{display:"flex",alignItems:"center",gap:12,padding:"12px 0",borderBottom:`1px solid ${t.bdL}`,cursor:"pointer"}}><div style={{width:34,height:34,borderRadius:10,background:t.sf,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon n={s.ic} sz={18} c={t.txS}/></div><span style={{fontSize:14,color:t.tx}}>{s.n}</span><Icon n="chevR" sz={14} c={t.txT}/></div>)}</>}
    </div>
  </div>;
}

/* ═══ RATES SCREEN ═══ */
function RatesScr({t,l,go}){return<div className="screen-scroll"><BackHeader title={l.rates} go={go} t={t}/>{RATES.map((r,i)=><Anim key={r.c} d={50+i*60}><Card t={t} s={{padding:16,marginBottom:10}}><div style={{display:"flex",alignItems:"center",gap:14}}><span style={{fontSize:28}}>{r.flag}</span><div style={{flex:1}}><div style={{fontSize:16,fontWeight:700,color:t.tx}}>{r.c}/KZT</div><div style={{fontSize:12,color:t.txS}}>1 {r.c} = {r.rate} ₸</div></div><div style={{textAlign:"right"}}><MiniChart data={r.spark} color={r.ch>0?t.ok:t.err} w={80} h={32}/><div style={{fontSize:12,fontWeight:700,color:r.ch>0?t.ok:t.err,marginTop:4}}>{r.ch>0?"+":""}{r.ch}%</div></div></div></Card></Anim>)}</div>}

/* ═══ FORECAST SCREEN ═══ */
function ForecastScr({t,l,go}){
  const dIM=31;
  const spent=239400,daysPassed=28,daysRem=dIM-daysPassed;
  const perDay=Math.round(spent/daysPassed);const projected=spent+perDay*daysRem;const bal=1247300;const remaining=bal-projected;
  const isOk=remaining>0;
  return<div className="screen-scroll"><BackHeader title={l.forecast} go={go} t={t}/>
    <Anim d={50}><Card t={t} s={{padding:20,marginBottom:14,textAlign:"center",borderColor:isOk?`${t.ok}20`:`${t.err}20`}}>
      <Ring pct={Math.min(Math.round((spent/bal)*100),100)} sz={120} sw={9} color={isOk?t.ok:t.err} bg={t.sf}><div><span style={{fontSize:24,fontWeight:800,color:t.tx}}>{Math.round((spent/bal)*100)}%</span><div style={{fontSize:10,color:t.txS}}>потрачено</div></div></Ring>
    </Card></Anim>
    <Anim d={100}><Card t={t} s={{padding:16,marginBottom:10}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}><span style={{fontSize:13,color:t.txS}}>Средний расход</span><span style={{fontSize:14,fontWeight:700,color:t.tx}}>{fmt(perDay)} {l.perDay}</span></div><div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}><span style={{fontSize:13,color:t.txS}}>Прогноз на месяц</span><span style={{fontSize:14,fontWeight:700,color:t.tx}}>{fmt(projected)}</span></div><div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontSize:13,color:t.txS}}>{l.remaining}</span><span style={{fontSize:14,fontWeight:700,color:isOk?t.ok:t.err}}>{isOk?"+":""}{fmt(remaining)}</span></div></Card></Anim>
    <Anim d={150}><Card t={t} s={{padding:16,borderColor:isOk?`${t.ok}15`:`${t.err}15`}}><div style={{display:"flex",gap:10,alignItems:"center"}}><IB n={isOk?"check":"alert"} c={isOk?t.ok:t.err} sz={36} isz={18}/><p style={{margin:0,fontSize:13,color:t.txM,lineHeight:1.6}}>{isOk?l.forecastMsg+` ${fmt(remaining)}`:l.forecastWarn}</p></div></Card></Anim>
  </div>;
}

/* ═══ COMPARE MONTHS ═══ */
function CompareScr({t,l,go}){const mx=Math.max(...COMPARE.flatMap(c=>[c.cur,c.prev]));return<div className="screen-scroll"><BackHeader title={l.compare} go={go} t={t}/>
  <Anim d={40}><div style={{display:"flex",gap:12,marginBottom:16}}><div style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:12,height:12,borderRadius:3,background:t.pri}}/><span style={{fontSize:12,color:t.txS}}>{l.thisMonth}</span></div><div style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:12,height:12,borderRadius:3,background:t.sf}}/><span style={{fontSize:12,color:t.txS}}>{l.lastMonth}</span></div></div></Anim>
  {COMPARE.map((c,i)=>{const cat=CATS.find(x=>x.id===c.cat);const diff=c.cur-c.prev;const pctC=Math.round((c.cur/mx)*100);const pctP=Math.round((c.prev/mx)*100);return<Anim key={c.cat} d={80+i*40}><div style={{marginBottom:14}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}><div style={{display:"flex",alignItems:"center",gap:8}}><IB n={cat?.ic||"wallet"} c={cat?.c||t.txS} sz={32} isz={16}/><span style={{fontSize:13,fontWeight:600,color:t.tx}}>{catName(c.cat,l)}</span></div><span style={{fontSize:12,fontWeight:700,color:diff>0?t.err:t.ok}}>{diff>0?"+":""}{fmt(diff)}</span></div><div style={{height:8,borderRadius:4,background:t.sf,marginBottom:3,overflow:"hidden"}}><div className="anim-width" style={{height:"100%",borderRadius:4,width:`${pctC}%`,background:t.pri}}/></div><div style={{height:6,borderRadius:3,background:t.sf,overflow:"hidden",opacity:.5}}><div style={{height:"100%",borderRadius:3,width:`${pctP}%`,background:t.txT}}/></div><div style={{display:"flex",justifyContent:"space-between",marginTop:4}}><span style={{fontSize:11,color:t.txS}}>{fmt(c.cur)}</span><span style={{fontSize:11,color:t.txT}}>{fmt(c.prev)}</span></div></div></Anim>})}
</div>}

/* ═══ AI ASSISTANT ═══ */
function AIChat({t,l,go}){
  const[msgs,setMsgs]=useState([{role:"ai",text:"Сәлем! Я FinTrack AI — твой финансовый помощник. Спроси что угодно про бюджет, инвестиции или экономию. Какой у тебя вопрос?"}]);
  const[inp,setInp]=useState("");const[loading,setLoading]=useState(false);
  const[model,setModel]=useState("perplexity");const[showModels,setShowModels]=useState(false);
  const models=[
    {id:"perplexity",n:"Perplexity",desc:"Финансовый поиск",c:"#20B2AA",ic:"search"},
    {id:"claude",n:"Claude",desc:"Глубокий анализ",c:"#D97706",ic:"star"},
    {id:"gpt",n:"GPT-4o",desc:"Общие вопросы",c:"#10A37F",ic:"zap"},
    {id:"deepseek",n:"DeepSeek R1",desc:"Рассуждения",c:"#6366F1",ic:"target"},
  ];
  const curModel=models.find(m=>m.id===model);

  const RESPONSES={
    perplexity:[
      "Судя по данным KASE за последнюю неделю, акции Kcell (KCEL) показали рост +2.3%. Аналитики Halyk Finance прогнозируют дальнейший рост в секторе телекома на фоне роста data-трафика в РК.",
      "По текущему курсу: USD/KZT 476.5 (+0.8%), EUR/KZT 518.2 (-0.3%). Нацбанк РК удерживает базовую ставку на уровне 14.25%. Рекомендация: держать тенговые депозиты при текущих ставках.",
      "Твои расходы на еду составляют 28% бюджета (67 800 ₸). Средний показатель по Таразу — около 22%. Рекомендую установить лимит 60 000 ₸ и отслеживать через категории.",
    ],
    claude:[
      "Проанализировав твой портфель: основной риск — концентрация в нефтегазе (КазТрансОйл + КМГ = 48% портфеля). Рекомендую диверсифицировать через ETF на KASE или увеличить долю финансового сектора.",
      "С точки зрения долгосрочной стратегии, при текущем уровне расходов 239 400 ₸/мес и доходе 450 000 ₸, ты сберегаешь 47%. Это отличный показатель. Рассмотри направить часть в KASE индекс.",
      "Анализ твоих подписок: 12 950 ₸/мес (155 400 ₸/год). Netflix можно заменить на YouTube Premium Family — экономия ~2 000 ₸/мес. Яндекс Плюс покрывает музыку, можно отменить Spotify.",
    ],
    gpt:[
      "Вот несколько способов оптимизировать бюджет: правило 50/30/20 — половина на нужды, треть на желания, пятая часть в сбережения. Заведи фонд на 3 месяца. Автоматизируй переводы на сберсчёт.",
      "Bitcoin сейчас в восходящем тренде. Однако для новичков рекомендую не более 5-10% портфеля в крипте. Остальное — в голубые фишки KASE с дивидендами.",
      "Для вашего города Тараз средние расходы на ЖКХ — около 40-50 тыс. тенге. У вас 45 000 ₸, это в норме. Транспорт 23 400 ₸ — тоже средний показатель для города.",
    ],
    deepseek:[
      "Давайте рассуждать пошагово. Ваш P/E портфеля: средневзвешенный = (12.8×142K + 8.4×156K + 6.2×39.6K + 5.6×385K) / 722.6K ≈ 7.2. Это ниже рыночного P/E KASE (~9.5), значит портфель недооценён относительно рынка.",
      "Рассмотрим дивидендную доходность: HSBK 7.8%, KZTK 5.1%, KMGZ 4.5%, KCEL 3.2%. Средневзвешенная ≈ 4.8%. При реинвестировании дивидендов за 5 лет при тех же ставках портфель удвоится за ~15 лет по правилу 72.",
      "Анализируя паттерн расходов: пиковые траты в субботу (42K). Это типичный выходной шоппинг-эффект. Решение: установить суточный лимит 15K на выходные + использовать список покупок.",
    ],
  };

  const send=()=>{
    if(!inp.trim()||loading)return;
    const userMsg=inp.trim();setInp("");
    setMsgs(p=>[...p,{role:"user",text:userMsg}]);
    setLoading(true);
    setTimeout(()=>{
      const pool=RESPONSES[model]||RESPONSES.perplexity;
      const resp=pool[Math.floor(Math.random()*pool.length)];
      setMsgs(p=>[...p,{role:"ai",text:resp,model:curModel.n}]);
      setLoading(false);
    },800+Math.random()*1200);
  };

  return<div style={{display:"flex",flexDirection:"column",height:"100%"}}>
    <div style={{padding:"16px 20px 0",display:"flex",alignItems:"center",gap:10}}>
      <div onClick={()=>go("home")} className="btn-press" style={{width:36,height:36,borderRadius:11,background:t.card,border:`1px solid ${t.bd}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><Icon n="back" sz={18} c={t.txS}/></div>
      <h2 style={{fontSize:18,fontWeight:700,color:t.tx,margin:0,flex:1}}>AI Помощник</h2>
      <div onClick={()=>setShowModels(!showModels)} className="btn-press" style={{display:"flex",alignItems:"center",gap:6,padding:"6px 12px",borderRadius:10,background:`${curModel.c}15`,border:`1px solid ${curModel.c}30`,cursor:"pointer"}}>
        <Icon n={curModel.ic} sz={14} c={curModel.c}/>
        <span style={{fontSize:12,fontWeight:600,color:curModel.c}}>{curModel.n}</span>
        <Icon n="chevR" sz={12} c={curModel.c}/>
      </div>
    </div>

    {showModels&&<div className="anim-rise" style={{padding:"8px 20px"}}>
      <div style={{background:t.card,borderRadius:14,border:`1px solid ${t.bd}`,padding:6,boxShadow:t.sh}}>
        {models.map(m=><div key={m.id} onClick={()=>{setModel(m.id);setShowModels(false)}} className="btn-press" style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",borderRadius:10,cursor:"pointer",background:model===m.id?`${m.c}12`:"transparent"}}>
          <div style={{width:28,height:28,borderRadius:8,background:`${m.c}18`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon n={m.ic} sz={14} c={m.c}/></div>
          <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600,color:t.tx}}>{m.n}</div><div style={{fontSize:11,color:t.txS}}>{m.desc}</div></div>
          {model===m.id&&<Icon n="check" sz={16} c={m.c}/>}
        </div>)}
      </div>
    </div>}

    <div style={{flex:1,overflow:"auto",padding:"12px 20px",display:"flex",flexDirection:"column",gap:10}}>
      {msgs.map((m,i)=><div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start"}}>
        <div style={{maxWidth:"85%",padding:"10px 14px",borderRadius:m.role==="user"?"14px 14px 4px 14px":"14px 14px 14px 4px",background:m.role==="user"?`linear-gradient(135deg,${t.pri},${t.priD})`:t.card,border:m.role==="ai"?`1px solid ${t.bd}`:"none",boxShadow:m.role==="ai"?t.sh:"none"}}>
          {m.model&&<div style={{fontSize:10,color:t.txT,marginBottom:4}}>{m.model}</div>}
          <div style={{fontSize:13,lineHeight:1.6,color:m.role==="user"?"#fff":t.tx,whiteSpace:"pre-wrap"}}>{m.text}</div>
        </div>
      </div>)}
      {loading&&<div style={{display:"flex",gap:4,padding:"10px 0"}}>{[0,1,2].map(i=><div key={i} className="anim-float" style={{width:8,height:8,borderRadius:4,background:t.txT,animationDelay:`${i*150}ms`}}/>)}</div>}
    </div>

    <div style={{padding:"12px 20px 20px",display:"flex",gap:8}}>
      <div style={{flex:1,display:"flex",alignItems:"center",gap:8,padding:"10px 14px",background:t.card,borderRadius:14,border:`1.5px solid ${t.bd}`}}>
        <input value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Спроси про финансы..." style={{flex:1,border:"none",background:"none",color:t.tx,fontSize:14,outline:"none"}}/>
      </div>
      <div onClick={send} className="btn-press" style={{width:46,height:46,borderRadius:14,background:inp.trim()?`linear-gradient(135deg,${t.pri},${t.priD})`:t.sf,display:"flex",alignItems:"center",justifyContent:"center",cursor:inp.trim()?"pointer":"default"}}>
        <Icon n="plane" sz={18} c={inp.trim()?"#fff":t.txT}/>
      </div>
    </div>
  </div>
}

/* ═══ PROFILE ═══ */
function Profile({t,l,go,theme,setTheme,user,setUser,onLogout}){
  const score=user?.score||62;
  const scoreColor=score>=70?t.ok:score>=40?t.warn:t.err;
  const scoreLabel=score>=70?l.excellent:score>=40?l.average:l.poor;
  const banks=[{n:"Kaspi Gold",bal:847300,c:"#FF2D55"},{n:"Halyk Homebank",bal:312000,c:"#0FA958"},{n:"Freedom Finance",bal:88000,c:"#6C5CE7"}];
  const badges=[{n:l.novice,ic:"star",on:true},{n:l.streak7,ic:"fire",on:true},{n:l.economist,ic:"pie",on:true},{n:l.investor,ic:"chart",on:false},{n:l.budgetChef,ic:"target",on:false},{n:l.millionaire,ic:"zap",on:false}];

  return (
    <div className="screen-scroll">
      {/* Profile Card */}
      <Anim>
        <Card t={t} s={{padding:24,marginBottom:14,textAlign:"center",position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:80,background:`linear-gradient(135deg,${t.sec}20,${t.pri}15)`}}/>
          <div style={{position:"relative"}}>
            <div style={{width:72,height:72,borderRadius:"50%",margin:"20px auto 10px",background:`linear-gradient(135deg,${t.sec},${t.pri})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,fontWeight:700,color:"#fff",border:`3px solid ${t.card}`,boxShadow:`0 4px 16px ${t.sec}30`}}>{user?.avatar||"U"}</div>
            <h2 style={{margin:0,fontSize:20,fontWeight:700,color:t.tx}}>{user?.name||"User"}</h2>
            <p style={{margin:"4px 0 0",fontSize:13,color:t.txS}}>{user?.email}</p>
            <p style={{margin:"2px 0 0",fontSize:12,color:t.txT}}>{user?.city||""} · {user?.created ? new Date(user.created).toLocaleDateString("ru") : "—"}</p>
            {user?.premium && <div style={{display:"inline-flex",alignItems:"center",gap:4,padding:"4px 12px",borderRadius:8,background:`${t.gold}15`,marginTop:8}}><Icon n="crown" sz={14} c={t.gold}/><span style={{fontSize:12,fontWeight:700,color:t.gold}}>Premium</span></div>}
          </div>
        </Card>
      </Anim>

      {/* Financial Score */}
      <Anim d={60}>
        <Card t={t} s={{padding:20,marginBottom:14}} onClick={()=>go("invest")}>
          <div style={{display:"flex",alignItems:"center",gap:16}}>
            <Ring pct={score} sz={80} sw={7} color={scoreColor} bg={t.sf}>
              <span style={{fontSize:22,fontWeight:800,color:t.tx}}>{score}</span>
            </Ring>
            <div>
              <h3 style={{margin:0,fontSize:15,fontWeight:700,color:t.tx}}>{l.finScore}</h3>
              <p style={{margin:"4px 0 0",fontSize:13,color:scoreColor,fontWeight:600}}>{scoreLabel}</p>
              <p style={{margin:"4px 0 0",fontSize:12,color:t.txS,lineHeight:1.5}}>{l.scoreDesc}</p>
            </div>
            <Icon n="chevR" sz={16} c={t.txT}/>
          </div>
        </Card>
      </Anim>

      {/* Level & Streak */}
      <Anim d={100}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
          <Card t={t} s={{padding:16,textAlign:"center"}}>
            <Icon n="trophy" sz={24} c={t.gold}/>
            <div style={{fontSize:17,fontWeight:800,color:t.gold,marginTop:6}}>{l.level} 3</div>
            <div style={{height:5,borderRadius:3,background:t.sf,marginTop:8,overflow:"hidden"}}><div className="anim-width" style={{height:"100%",borderRadius:3,width:"72%",background:`linear-gradient(90deg,${t.gold},${t.goldL})`}}/></div>
            <p style={{fontSize:11,color:t.txS,margin:"5px 0 0"}}>720/1000 XP</p>
          </Card>
          <Card t={t} s={{padding:16,textAlign:"center"}}>
            <Icon n="fire" sz={24} c={t.warn}/>
            <div style={{fontSize:17,fontWeight:800,color:t.warn,marginTop:6}}>14 {l.days}</div>
            <p style={{fontSize:11,color:t.txS,margin:"8px 0 0"}}>{l.streak}</p>
          </Card>
        </div>
      </Anim>

      {/* Badges */}
      <Anim d={140}>
        <h3 style={{fontSize:15,fontWeight:700,color:t.tx,margin:"0 0 10px"}}>{l.badges}</h3>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:8,marginBottom:18}}>
          {badges.map(b => (
            <Card key={b.n} t={t} s={{padding:"12px 6px",textAlign:"center",opacity:b.on?1:.3}}>
              <Icon n={b.ic} sz={22} c={b.on?t.pri:t.txT}/>
              <div style={{fontSize:10,color:t.txS,marginTop:4}}>{b.n}</div>
            </Card>
          ))}
        </div>
      </Anim>

      {/* Banks */}
      <Anim d={180}>
        <h3 style={{fontSize:15,fontWeight:700,color:t.tx,margin:"0 0 10px"}}>{l.banks}</h3>
        {banks.map(b => (
          <div key={b.n} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 0",borderBottom:`1px solid ${t.bdL}`}}>
            <div style={{width:38,height:38,borderRadius:11,background:`${b.c}12`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon n="creditCard" sz={18} c={b.c}/></div>
            <div style={{flex:1}}><div style={{fontSize:14,fontWeight:600,color:t.tx}}>{b.n}</div><div style={{fontSize:12,color:t.txS}}>{l.synced}</div></div>
            <span style={{fontSize:14,fontWeight:700,color:t.tx}}>{fmt(b.bal)}</span>
          </div>
        ))}
      </Anim>

      {/* Quick actions */}
      <Anim d={220}>
        <div style={{marginTop:18}}>
          <SettRow ic="settings" label={l.settingsTitle} t={t} onClick={()=>go("settings")}/>
          <div onClick={onLogout} className="btn-press" style={{display:"flex",alignItems:"center",gap:12,padding:"14px 0",cursor:"pointer"}}>
            <div style={{width:34,height:34,borderRadius:10,background:`${t.err}10`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon n="logout" sz={18} c={t.err}/></div>
            <span style={{fontSize:14,color:t.err,fontWeight:600}}>{l.logout}</span>
          </div>
        </div>
      </Anim>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════════════════════ */
export default function App() {
  const [phase, setPhase] = useState("loading");
  const [scr, setScr] = useState("home");
  const [theme, setTheme] = useState("dark");
  const [lang, setLang] = useState("ru");
  const [user, setUser] = useState(null);
  const [showSearch, setShowSearch] = useState(false);
  const tips = useTips();
  const t = TH[theme];
  const l = L[lang];
  const go = useCallback(s => { if(s==="search"){setShowSearch(true)} else {setShowSearch(false);setScr(s)} }, []);

  const scrBg = {home:"default",txs:"finance",budget:"finance",invest:"invest",add:"default",profile:"profile",subs:"finance",splits:"social",notifs:"notifs",settings:"settings",lang:"settings",premium:"settings",security:"settings",export:"settings",notifsSet:"settings",about:"settings",rates:"rates",forecast:"finance",compare:"finance",ai:"default"}[scr]||"default";

  useEffect(() => {
    (async () => {
      const email = await DB.get("currentUser");
      if (email) {
        const u = await DB.get(`user:${email}`);
        if (u) { setUser(u); setPhase("app"); return; }
      }
      setPhase("auth");
    })();
  }, []);

  const onAuth = u => { setUser(u); setPhase("onboard"); };
  const onOnboardDone = () => setPhase("app");
  const onLogout = async () => { await DB.del("currentUser"); setUser(null); setPhase("auth"); };

  const nav = [
    {id:"home",ic:"wallet",lb:l.navHome},
    {id:"txs",ic:"list",lb:l.navTx},
    {id:"ai",ic:"star",lb:"AI"},
    {id:"invest",ic:"chart",lb:l.navInvest},
    {id:"profile",ic:"user",lb:l.navProfile},
  ];

  const showNav = phase === "app";

  if (phase === "loading") return (
    <div style={{height:"100dvh",display:"flex",alignItems:"center",justifyContent:"center",background:t.bg}}>
      <style>{CSS(t)}</style>
      <div className="anim-spinner" style={{width:40,height:40,border:`3px solid ${t.pri}`,borderTop:"3px solid transparent",borderRadius:"50%"}}/>
    </div>
  );

  if (phase === "auth") return (
    <div style={{width:"100%",height:"100dvh",background:t.bg,color:t.tx}}>
      <style>{CSS(t)}</style><ScreenBg t={t} variant="default"/><Auth onAuth={onAuth} t={t} l={l}/>
    </div>
  );

  if (phase === "onboard") return (
    <div style={{width:"100%",height:"100dvh",background:t.bg,color:t.tx}}>
      <style>{CSS(t)}</style><ScreenBg t={t} variant="default"/><Onboarding done={onOnboardDone} t={t} l={l}/>
    </div>
  );

  return (
    <div style={{width:"100%",height:"100dvh",background:t.bg,position:"relative",overflow:"hidden",color:t.tx,transition:"background .35s ease"}}>
      <style>{CSS(t)}</style>
      <ScreenBg t={t} variant={scrBg}/>

      {showSearch && <GlobalSearch t={t} l={l} go={go} onClose={()=>setShowSearch(false)}/>}

      <div style={{height:"calc(100dvh - 68px)",overflow:"auto",position:"relative",zIndex:1}}>
        {scr==="home" && <Home go={go} t={t} l={l} user={user} tips={tips}/>}
        {scr==="txs" && <Transactions t={t} l={l} go={go}/>}
        {scr==="budget" && <Budget t={t} l={l} go={go}/>}
        {scr==="invest" && <Invest t={t} l={l} go={go}/>}
        {scr==="add" && <AddTx go={go} t={t} l={l}/>}
        {scr==="profile" && <Profile t={t} l={l} go={go} theme={theme} setTheme={setTheme} user={user} setUser={setUser} onLogout={onLogout}/>}
        {scr==="subs" && <SubsScr t={t} l={l} go={go}/>}
        {scr==="splits" && <SplitsScr t={t} l={l} go={go}/>}
        {scr==="notifs" && <NotifsScr t={t} l={l} go={go}/>}
        {scr==="settings" && <Settings t={t} l={l} go={go} theme={theme} setTheme={setTheme} user={user} setUser={setUser}/>}
        {scr==="lang" && <LangScreen t={t} l={l} go={go} lang={lang} setLang={setLang}/>}
        {scr==="premium" && <PremScreen t={t} l={l} go={go} user={user} setUser={setUser}/>}
        {scr==="security" && <SecurityScreen t={t} l={l} go={go}/>}
        {scr==="export" && <ExportScreen t={t} l={l} go={go}/>}
        {scr==="notifsSet" && <NotifsSettScreen t={t} l={l} go={go} user={user} setUser={setUser}/>}
        {scr==="about" && <AboutScreen t={t} l={l} go={go}/>}
        {scr==="rates" && <RatesScr t={t} l={l} go={go}/>}
        {scr==="forecast" && <ForecastScr t={t} l={l} go={go}/>}
        {scr==="compare" && <CompareScr t={t} l={l} go={go}/>}
        {scr==="ai" && <AIChat t={t} l={l} go={go}/>}
      </div>

      {/* Tab Bar */}
      {showNav && (
        <div style={{position:"absolute",bottom:0,left:0,right:0,background:t.m==="light"?`${t.card}F5`:`${t.card}EE`,borderTop:`1px solid ${t.bd}`,backdropFilter:"blur(16px)",WebkitBackdropFilter:"blur(16px)",zIndex:10,paddingBottom:"env(safe-area-inset-bottom,0px)"}}>
          <div style={{display:"flex",justifyContent:"space-around",alignItems:"center",padding:"8px 0 12px",maxWidth:600,margin:"0 auto"}}>
            {nav.map(n => {
              const isCenter = n.id === "ai";
              const active = scr === n.id;
              return (
                <div key={n.id} onClick={() => go(n.id)} className="btn-press" style={{
                  display:"flex",flexDirection:"column",alignItems:"center",cursor:"pointer",
                  ...(isCenter ? {width:48,height:48,borderRadius:"50%",justifyContent:"center",background:`linear-gradient(135deg,${t.pri},${t.priD})`,marginTop:-20,boxShadow:`0 4px 14px ${t.pri}35`} : {}),
                }}>
                  <Icon n={n.ic} sz={isCenter?22:21} c={isCenter?"#fff":active?t.pri:t.txT}/>
                  {!isCenter && n.lb && <span style={{fontSize:10,marginTop:3,color:active?t.pri:t.txS,fontWeight:active?700:500}}>{n.lb}</span>}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══ GLOBAL CSS ═══ */
function CSS(t) {
  return `
    @import url('https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600;700;800&display=swap');
    html,body,#root{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:${t.bg}}
    *{box-sizing:border-box;scrollbar-width:none;-webkit-tap-highlight-color:transparent;font-family:'Golos Text',system-ui,sans-serif;margin:0}
    *::-webkit-scrollbar{display:none}
    input::placeholder{color:${t.txT}}
    input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
    input[type=number]{-moz-appearance:textfield}
    .screen-scroll{padding:20px 24px 120px;overflow-y:auto;height:100%;-webkit-overflow-scrolling:touch;max-width:820px;margin:0 auto}
    @media(min-width:768px){.screen-scroll{padding:28px 40px 120px}}
    @media(min-width:1200px){.screen-scroll{padding:32px 48px 110px;max-width:960px}}
    .grid-cards{display:grid;grid-template-columns:1fr 1fr;gap:10px}
    @media(min-width:640px){.grid-cards{grid-template-columns:repeat(4,1fr);gap:12px}}
    .card-label{font-size:11px;color:${t.txS};font-weight:600;text-transform:uppercase;letter-spacing:.5px}
    @keyframes rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
    @keyframes spin{to{transform:rotate(360deg)}}
    @keyframes widthIn{from{width:0}}
    @keyframes barGrow{from{height:0}}
    .anim-rise{animation:rise .5s cubic-bezier(.4,0,.2,1) both}
    .anim-float{animation:float 3s ease-in-out infinite}
    .anim-spinner{animation:spin .8s linear infinite}
    .anim-width{animation:widthIn .8s cubic-bezier(.4,0,.2,1) both}
    .anim-bar{animation:barGrow .6s cubic-bezier(.4,0,.2,1) both}
    .btn-press{transition:transform .12s ease,opacity .12s ease}
    .btn-press:active{transform:scale(.96)!important;opacity:.85}
  `;
}