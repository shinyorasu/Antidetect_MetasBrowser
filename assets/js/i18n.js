/* ==========================================================================
   Тексты сайта: русский и английский.
   Чтобы изменить текст, найдите нужный ключ и поправьте оба языка.
   ========================================================================== */

window.METAS_I18N = {
  ru: {
    /* Метаданные ------------------------------------------------------- */
    "meta.home.title": "MetasBrowser: антидетект-браузер для Windows",
    "meta.home.desc":
      "Профили Firefox для Windows с отдельными cookies, кэшем, прокси и отпечатком. Скачайте MetasBrowser и запускайте окна одновременно.",
    "meta.features.title": "MetasBrowser: возможности",
    "meta.features.desc":
      "Профили, прокси, отпечатки и группы в MetasBrowser.",
    "meta.download.title": "Установка MetasBrowser для Windows",
    "meta.download.desc":
      "Установка MetasBrowser на Windows: скачайте ZIP-архив, подготовьте Python 3.11 или новее, WebView2 Runtime и запустите setup-engine.cmd.",
    "meta.docs-start.title": "MetasBrowser: начало работы и первый профиль",
    "meta.docs-start.desc":
      "Как начать работу с MetasBrowser: создайте профиль, проверьте вкладку «Отпечаток», нажмите «Старт» и управляйте браузером кнопкой «Стоп».",
    "meta.docs-profiles.title": "Профили и отпечатки в MetasBrowser",
    "meta.docs-profiles.desc":
      "Профили и отпечатки MetasBrowser: параметры экрана, процессора, памяти, шрифтов, Canvas, WebGL, аудио и WebRTC, а также значения по умолчанию.",
    "meta.docs-proxies.title": "Настройка прокси в MetasBrowser для Windows",
    "meta.docs-proxies.desc":
      "Настройка прокси в MetasBrowser: API-ключ MetasNode, проверка баланса, шлюзы, регион, ASN, протоколы HTTP и SOCKS5, ротация или Sticky-сессия.",
    "meta.docs-api.title": "Локальный API MetasBrowser для автоматизации",
    "meta.docs-api.desc":
      "Локальный API MetasBrowser на http://127.0.0.1:51500: маршруты /health и /v1/profiles, запуск и остановка браузера, Playwright и автоматизация.",
    "meta.docs-data.title": "Данные и ограничения MetasBrowser",
    "meta.docs-data.desc":
      "Где MetasBrowser хранит профили и настройки в %APPDATA%, какие параметры движка доступны и какие ограничения действуют при работе на Windows.",
    "meta.faq.title": "MetasBrowser FAQ: профили, прокси и данные",
    "meta.faq.desc":
      "Ответы на вопросы о MetasBrowser: чем он отличается от Firefox, нужен ли прокси, сохраняются ли cookies, как перенести профили и где хранятся данные.",
    "meta.contact.title": "Контакты MetasBrowser: Telegram, сообщество и почта",
    "meta.contact.desc":
      "Свяжитесь с MetasBrowser в Telegram @metasbrowserbot или по почте metasbrowserbusiness@gmail.com. Сообщество MetasNodeFREE: обновления и анонсы.",
    "meta.404.title": "MetasBrowser: страница не найдена",
    "meta.404.desc":
      "Страница не найдена: возможно, ссылка устарела. Проверьте адрес или вернитесь на главную страницу MetasBrowser, чтобы скачать приложение и открыть документацию.",

    /* Общее ------------------------------------------------------------ */
    "nav.aria": "Основная навигация",
    "nav.home": "Главная",
    "nav.features": "Возможности",
    "nav.download": "Скачать",
    "nav.docs": "Документация",
    "nav.faq": "FAQ",
    "nav.contact": "Контакты",
    "nav.menu": "Открыть меню",
    "nav.menuClose": "Закрыть меню",
    "lang.aria": "Язык сайта",
    "skip": "Перейти к содержимому",
    "footer.desc":
      "Профили Firefox для Windows: свои cookies, кэш, прокси и отпечаток.",
    "footer.product": "Продукт",
    "footer.docs": "Документация",
    "footer.contact": "Связь",
    "footer.community": "Сообщество",
    "footer.tgBotAria": "Написать в Telegram @metasbrowserbot",
    "footer.emailAria": "Написать на почту metasbrowserbusiness@gmail.com",
    "footer.communityAria": "Открыть сообщество MetasNodeFREE в Telegram",
    "footer.docsInstall": "Установка",
    "footer.docsStart": "Начало работы",
    "footer.docsProfiles": "Профили и отпечатки",
    "footer.docsProxies": "Прокси",
    "footer.docsApi": "API",
    "footer.docsData": "Данные и ограничения",
    "cta.hero": "Скачать MetasBrowser",
    "cta.windows": "Скачать для Windows",
    "cta.how": "Как это работает",
    "common.windows": "Windows 10 / 11 x64",
    "common.early": "Ранний доступ",

    /* Главная ---------------------------------------------------------- */
    "home.eyebrow": "Антидетект-браузер для Windows",
    "home.title":
      "Профили<br /><em class=\"shine\">бесплатно</em>",
    "home.lead":
      "Профиль хранит собственные cookies, кэш, прокси и отпечаток. Нажмите «Старт», и Firefox откроется с этими настройками.",
    "home.visual.aria": "Схема профилей вокруг ядра",
    "home.f1.title": "Профили",
    "home.f1.desc":
      "Каждый профиль живёт в отдельной папке со своими cookies, кэшем и настройками, поэтому два окна не смешают данные.",
    "home.f2.title": "Автоматизация",
    "home.f2.desc":
      "Запишите последовательность действий один раз; дальше сценарий запускается сам сразу после старта профиля.",
    "home.f3.title": "Отпечатки",
    "home.f3.desc":
      "Canvas, WebGL, WebGPU, аудио, локаль и таймзона собираются из seed профиля. При следующих запусках с тем же seed набор остаётся прежним.",
    "home.stage.aria": "Окно приложения MetasBrowser",
    "home.stage.tabsAria": "Разделы приложения",
    "home.stage.profiles": "Профили",
    "home.stage.groups": "Группы",
    "home.stage.proxies": "Прокси",
    "home.stage.extensions": "Расширения",
    "home.stage.settings": "Настройки",
    "home.stage.zoom": "Увеличить",
    "home.stage.zoomAria": "Открыть окно приложения на весь экран",
    "home.stage.close": "Закрыть",
    "home.stage.prev": "Предыдущий раздел",
    "home.stage.next": "Следующий раздел",
    "home.stage.hint": "Потяните снимок, чтобы рассмотреть детали",
    "home.check.1": "Отдельная папка профиля на диске",
    "home.check.2": "Проверка прокси до запуска",
    "home.check.3": "Группы, теги, поиск и фильтры",
    "home.check.4": "Импорт и экспорт профилей в JSON",
    "home.mock.address": "metasbrowser://profiles",
    "home.mock.nav.profiles": "Профили",
    "home.mock.nav.proxies": "Прокси",
    "home.mock.nav.groups": "Группы",
    "home.mock.nav.settings": "Настройки",
    "home.mock.title": "Профили",
    "home.mock.new": "+ Новый",
    "home.mock.col.name": "Профиль",
    "home.mock.col.proxy": "Прокси",
    "home.mock.col.status": "Статус",
    "home.mock.running": "Запущен",
    "home.mock.ready": "Остановлен",
    "home.mock.footer.profiles": "5 профилей",
    "home.mock.footer.running": "3 запущено",
    "home.how.title": "Как запустить профиль",
    "home.step1.title": "Создайте профиль",
    "home.step1.desc":
      "Укажите имя, группу, экран и локаль: движок соберёт отпечаток из seed.",
    "home.step2.title": "Подключите прокси при необходимости",
    "home.step2.desc":
      "Приложение работает и без прокси. Если нужен другой IP, введите API key и готово.",
    "home.step3.title": "Нажмите «Старт»",
    "home.step3.desc": "Браузер откроется с данными выбранного профиля.",

    /* CTA-блок --------------------------------------------------------- */
    "cta.band.title": "Скачать MetasBrowser",
    "cta.band.desc": "Windows 10/11 x64.",
    "cta.band.button": "Скачать для Windows",

    /* Возможности ------------------------------------------------------ */
    "features.title": "Что умеет MetasBrowser",
    "features.lead": "Сборка для Windows 10/11 x64. Вот что в ней есть.",
    "features.f1.title": "Профили",
    "features.f1.desc":
      "Каждый профиль получает отдельную папку на диске, поэтому cookies, кэш и настройки остаются раздельными, даже если открыть несколько окон сразу.",
    "features.f2.title": "Прокси",
    "features.f2.desc":
      "Прокси можно взять из пула или добавить ссылкой: подойдут SOCKS5, HTTP и HTTPS.",
    "features.f3.title": "Отпечатки",
    "features.f3.desc":
      "Canvas, WebGL, WebGPU, аудио, экран, ядра CPU, локаль и таймзона берутся из seed профиля.",
    "features.f4.title": "Группы и поиск",
    "features.f4.desc":
      "Разложите профили по группам с цветом и описанием, а нужные ищите по имени или тегу и отбирайте по статусу.",
    "features.f5.title": "Импорт и экспорт",
    "features.f5.desc":
      "Экспортируйте профили в JSON и импортируйте на другой машине: настройки и привязка к прокси сохранятся.",
    "features.f6.title": "Данные на диске",
    "features.f6.desc":
      "Облачный аккаунт не нужен: профили и настройки лежат в папке приложения на вашем диске.",

    /* Скачать ---------------------------------------------------------- */
    "download.eyebrow": "Скачать",
    "download.title": "MetasBrowser для Windows",
    "download.lead": "Portable-сборка для Windows 10/11 x64. Ранний доступ.",
    "download.card.title": "Portable-сборка",
    "download.card.desc": "ZIP-архив с приложением для Windows x64.",
    "download.cta.pending": "Получить раннюю сборку",
    "download.cta.ready": "Скачать MetasBrowser",
    "download.pending":
      "Архив пока не опубликован. Напишите нам: вышлем сборку и поможем с запуском.",
    "download.requirements.title": "Что нужно",
    "download.req.1": "Windows 10 или 11, 64-бит",
    "download.req.2": "Python 3.11+ и компонент WebView2",
    "download.install.title": "Запуск",
    "download.install.1": "Скачайте ZIP-архив и распакуйте его в папку.",
    "download.install.2":
      "Перед первым запуском откройте setup-engine.cmd: он установит движок Firefox.",
    "download.install.3":
      "Запустите MetasBrowser.exe, создайте профиль и нажмите «Старт».",
    "download.help": "Не получается запустить?",
    "download.help.cta": "Напишите нам",
    "download.vt.label": "VirusTotal",
    "download.vt.desc": "Проверить файл перед запуском",
    "download.vt.action": "Открыть",
    "download.vt.aria": "Открыть VirusTotal",

    /* FAQ -------------------------------------------------------------- */
    "faq.title": "Частые вопросы",
    "faq.q1": "Что такое MetasBrowser?",
    "faq.a1":
      "Браузер для Windows, который запускает каждый профиль Firefox в отдельной папке. У профиля свои cookies, настройки, прокси и отпечаток.",
    "faq.q2": "Чем отличается от обычного Firefox?",
    "faq.a2":
      "Обычный Firefox держит один набор данных и один прокси на окно. MetasBrowser запускает несколько профилей одновременно, и у каждого отдельная папка и свой выход в сеть.",
    "faq.q3": "Нужен ли прокси?",
    "faq.a3":
      "Да, если хотите сменить IP. Без прокси профиль выходит через ваше соединение, и сайты видят реальный адрес; приложение предупреждает об этом до старта.",
    "faq.q4": "Сохраняются ли cookies и логины?",
    "faq.a4":
      "Да, cookies и логины остаются в папке профиля и переживают перезапуск приложения.",
    "faq.q5": "Можно запускать несколько профилей сразу?",
    "faq.a5":
      "Да, каждый профиль открывается в собственном окне Firefox, и данные из одного окна не попадают в другое.",
    "faq.q6": "Какая Windows нужна?",
    "faq.a6": "Windows 10 или 11 x64.",
    "faq.q7": "Можно перенести профили?",
    "faq.a7":
      "Да. Экспортируйте профили в JSON и импортируйте на другом компьютере: настройки и привязка к прокси сохранятся.",
    "faq.q8": "Где хранятся данные?",
    "faq.a8":
      "На вашем диске, в папке приложения. Облачный аккаунт не нужен. Интернет понадобится, чтобы скачать движок при первой настройке и открывать сайты.",
    "faq.q9": "Как получить помощь?",
    "faq.a9":
      "Напишите в Telegram или на почту. Адреса есть на странице «Контакты».",

    /* Контакты --------------------------------------------------------- */
    "contact.eyebrow": "Контакты",
    "contact.title": "Напишите нам",
    "contact.lead":
      "Вопросы по запуску, профилям и прокси можно задать в Telegram или на почту.",
    "contact.telegram.title": "Telegram",
    "contact.telegram.desc": "Связь по запуску, профилям и прокси.",
    "contact.email.title": "Почта",
    "contact.email.desc":
      "Пишите по любым вопросам, в том числе про сотрудничество.",
    "contact.community.title": "Сообщество",
    "contact.community.desc": "Обновления сборки и анонсы.",
    "contact.note.title": "Сначала FAQ",
    "contact.note.text":
      "В FAQ уже есть ответы про запуск, прокси и хранение данных.",
    "contact.note.cta": "Открыть FAQ",

    /* 404 -------------------------------------------------------------- */
    "notfound.eyebrow": "404",
    "notfound.title": "Страница не найдена",
    "notfound.lead":
      "Возможно, ссылка устарела. Проверьте адрес или вернитесь на главную.",
    "notfound.cta": "На главную",
  },

  en: {
    /* Meta ------------------------------------------------------------- */
    "meta.home.title": "MetasBrowser: anti-detect browser for Windows",
    "meta.home.desc":
      "Firefox profiles for Windows with separate cookies, cache, proxies and fingerprints. Download MetasBrowser and run several browser windows side by side.",
    "meta.features.title": "MetasBrowser: features",
    "meta.features.desc":
      "Profiles, proxies, fingerprints and groups in MetasBrowser.",
    "meta.download.title": "Install MetasBrowser for Windows",
    "meta.download.desc":
      "How to install MetasBrowser on Windows: download the ZIP archive, prepare Python 3.11 or newer and WebView2 Runtime, then run setup-engine.cmd.",
    "meta.docs-start.title": "MetasBrowser: getting started and first profile",
    "meta.docs-start.desc":
      "Getting started with MetasBrowser: create a profile, check the Fingerprint tab, click Start to open Firefox and use Stop to close the browser.",
    "meta.docs-profiles.title": "Profiles and fingerprints in MetasBrowser",
    "meta.docs-profiles.desc":
      "MetasBrowser profiles and fingerprints: screen, CPU, memory, fonts, Canvas, WebGL, audio and WebRTC settings, plus the defaults stored in each profile folder.",
    "meta.docs-proxies.title": "Proxy setup in MetasBrowser for Windows",
    "meta.docs-proxies.desc":
      "Proxy setup in MetasBrowser: MetasNode API key and balance check, gateways, country, ASN, HTTP and SOCKS5 protocols, plus rotation or Sticky sessions.",
    "meta.docs-api.title": "MetasBrowser local API for browser automation",
    "meta.docs-api.desc":
      "MetasBrowser local API on http://127.0.0.1:51500: /health and /v1/profiles endpoints, browser launch and stop, Playwright and automation steps with x-api-key.",
    "meta.docs-data.title": "MetasBrowser data storage and app limits",
    "meta.docs-data.desc":
      "Where MetasBrowser stores profiles and settings under %APPDATA%, which engine settings you can change and the limits that apply when running on Windows.",
    "meta.faq.title": "MetasBrowser FAQ: profiles, proxies and data",
    "meta.faq.desc":
      "Answers about MetasBrowser: how it differs from Firefox, whether you need a proxy, how cookies are saved, how to move profiles and where data is stored.",
    "meta.contact.title": "Contact MetasBrowser: Telegram, community and email",
    "meta.contact.desc":
      "Reach MetasBrowser on Telegram at @metasbrowserbot or by email at metasbrowserbusiness@gmail.com. The MetasNodeFREE community posts updates and announcements.",
    "meta.404.title": "MetasBrowser: page not found (404)",
    "meta.404.desc":
      "Page not found: the link may be outdated. Check the address or head back to the MetasBrowser home page to download the app and open the documentation.",

    /* Common ----------------------------------------------------------- */
    "nav.aria": "Main navigation",
    "nav.home": "Home",
    "nav.features": "Features",
    "nav.download": "Download",
    "nav.docs": "Documentation",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",
    "nav.menu": "Open menu",
    "nav.menuClose": "Close menu",
    "lang.aria": "Site language",
    "skip": "Skip to content",
    "footer.desc":
      "Firefox profiles for Windows with separate cookies, cache, proxies and fingerprints.",
    "footer.product": "Product",
    "footer.docs": "Documentation",
    "footer.contact": "Contact",
    "footer.community": "Community",
    "footer.tgBotAria": "Message @metasbrowserbot on Telegram",
    "footer.emailAria": "Email metasbrowserbusiness@gmail.com",
    "footer.communityAria": "Open the MetasNodeFREE community on Telegram",
    "footer.docsInstall": "Installation",
    "footer.docsStart": "Getting started",
    "footer.docsProfiles": "Profiles and fingerprints",
    "footer.docsProxies": "Proxies",
    "footer.docsApi": "API",
    "footer.docsData": "Data and limits",
    "cta.hero": "Download MetasBrowser",
    "cta.windows": "Download for Windows",
    "cta.how": "How it works",
    "common.windows": "Windows 10 / 11 x64",
    "common.early": "Early access",

    /* Home ------------------------------------------------------------- */
    "home.eyebrow": "Anti-detect browser for Windows",
    "home.title":
      "Profiles are<br /><em class=\"shine\">free</em>",
    "home.lead":
      "Each profile keeps its own cookies, cache, proxy and fingerprint. Press Start, and Firefox opens with those settings already in place.",
    "home.visual.aria": "A diagram of profiles around a core",
    "home.f1.title": "Profiles",
    "home.f1.desc":
      "Each profile lives in its own folder with separate cookies, cache and settings, so two windows never mix data.",
    "home.f2.title": "Automation",
    "home.f2.desc":
      "Record a sequence of actions once; after that the scenario runs by itself as soon as the profile starts.",
    "home.f3.title": "Fingerprints",
    "home.f3.desc":
      "Canvas, WebGL, WebGPU, audio, locale and timezone come from the profile seed. Launch the same seed again and the values stay the same.",
    "home.stage.aria": "MetasBrowser app window",
    "home.stage.tabsAria": "App sections",
    "home.stage.profiles": "Profiles",
    "home.stage.groups": "Groups",
    "home.stage.proxies": "Proxies",
    "home.stage.extensions": "Extensions",
    "home.stage.settings": "Settings",
    "home.stage.zoom": "Enlarge",
    "home.stage.zoomAria": "Open the app window full screen",
    "home.stage.close": "Close",
    "home.stage.prev": "Previous section",
    "home.stage.next": "Next section",
    "home.stage.hint": "Drag the screenshot to pan around",
    "home.check.1": "A separate profile folder on disk",
    "home.check.2": "Proxy check before launch",
    "home.check.3": "Groups, tags, search and filters",
    "home.check.4": "JSON profile import and export",
    "home.mock.address": "metasbrowser://profiles",
    "home.mock.nav.profiles": "Profiles",
    "home.mock.nav.proxies": "Proxies",
    "home.mock.nav.groups": "Groups",
    "home.mock.nav.settings": "Settings",
    "home.mock.title": "Profiles",
    "home.mock.new": "+ New",
    "home.mock.col.name": "Profile",
    "home.mock.col.proxy": "Proxy",
    "home.mock.col.status": "Status",
    "home.mock.running": "Running",
    "home.mock.ready": "Stopped",
    "home.mock.footer.profiles": "5 profiles",
    "home.mock.footer.running": "3 running",
    "home.how.title": "How to start a profile",
    "home.step1.title": "Create a profile",
    "home.step1.desc":
      "Set the name, group, screen and locale; the engine builds the fingerprint from the seed.",
    "home.step2.title": "Attach a proxy if needed",
    "home.step2.desc":
      "The app works without a proxy too. To use a different IP, enter your API key and you're done.",
    "home.step3.title": "Press Start",
    "home.step3.desc": "The browser opens with the selected profile's data.",

    /* CTA band --------------------------------------------------------- */
    "cta.band.title": "Download MetasBrowser",
    "cta.band.desc": "Windows 10/11 x64.",
    "cta.band.button": "Download for Windows",

    /* Features --------------------------------------------------------- */
    "features.title": "What MetasBrowser does",
    "features.lead": "Runs on Windows 10/11 x64. Here's what you get.",
    "features.f1.title": "Profiles",
    "features.f1.desc":
      "Each profile gets its own folder on disk, so cookies, cache and settings stay separate even when several windows run at once.",
    "features.f2.title": "Proxies",
    "features.f2.desc":
      "Pick a proxy from the pool or paste a link: SOCKS5, HTTP and HTTPS work.",
    "features.f3.title": "Fingerprints",
    "features.f3.desc":
      "Canvas, WebGL, WebGPU, audio, screen, CPU cores, locale and timezone come from the profile seed.",
    "features.f4.title": "Groups and search",
    "features.f4.desc":
      "Sort profiles into groups with a color and description; find the right one by name or tag, or filter by status.",
    "features.f5.title": "Import and export",
    "features.f5.desc":
      "Export profiles as JSON and import them on another machine; settings and proxy assignments stay intact.",
    "features.f6.title": "Data on disk",
    "features.f6.desc":
      "No cloud account: profiles and settings stay in the app folder on your disk.",

    /* Download -------------------------------------------------------- */
    "download.eyebrow": "Download",
    "download.title": "MetasBrowser for Windows",
    "download.lead": "Portable build for Windows 10/11 x64. Early access.",
    "download.card.title": "Portable build",
    "download.card.desc": "ZIP archive with the Windows x64 app.",
    "download.cta.pending": "Get the early build",
    "download.cta.ready": "Download MetasBrowser",
    "download.pending":
      "The archive isn't published yet. Write to us and we'll send the build and help you set it up.",
    "download.requirements.title": "Requirements",
    "download.req.1": "Windows 10 or 11, 64-bit",
    "download.req.2": "Python 3.11+ and WebView2 runtime",
    "download.install.title": "Getting started",
    "download.install.1": "Download the ZIP archive and extract it to a folder.",
    "download.install.2":
      "Before the first launch, run setup-engine.cmd to install the Firefox engine.",
    "download.install.3":
      "Run MetasBrowser.exe, create a profile and press Start.",
    "download.help": "Trouble launching?",
    "download.help.cta": "Contact us",
    "download.vt.label": "VirusTotal",
    "download.vt.desc": "Check the file before running",
    "download.vt.action": "Open",
    "download.vt.aria": "Open VirusTotal",

    /* FAQ ------------------------------------------------------------- */
    "faq.title": "Frequently asked questions",
    "faq.q1": "What is MetasBrowser?",
    "faq.a1":
      "A Windows browser that runs every Firefox profile from its own folder. Each profile has its own cookies, settings, proxy and fingerprint.",
    "faq.q2": "How is it different from regular Firefox?",
    "faq.a2":
      "Regular Firefox keeps one set of data and one proxy per window. MetasBrowser runs several profiles side by side, each with its own folder and network route.",
    "faq.q3": "Do I need a proxy?",
    "faq.a3":
      "Yes, if you need a different IP. Without a proxy the profile goes out through your connection and sites see your real address; the app warns you before launch.",
    "faq.q4": "Are cookies and logins saved?",
    "faq.a4":
      "Yes. Cookies and logins stay in the profile folder and survive an app restart.",
    "faq.q5": "Can I run several profiles at once?",
    "faq.a5":
      "Yes. Each profile opens in its own Firefox window, and data from one doesn't leak into another.",
    "faq.q6": "Which Windows version do I need?",
    "faq.a6": "Windows 10 or 11 x64.",
    "faq.q7": "Can I move profiles?",
    "faq.a7":
      "Yes. Export the profiles to JSON and import them on another machine; settings and proxy assignments come with them.",
    "faq.q8": "Where is data stored?",
    "faq.a8":
      "On your disk, in the app folder. There's no cloud account. You'll need internet to download the engine during setup and to open sites.",
    "faq.q9": "How do I get help?",
    "faq.a9":
      "Message us on Telegram or email. The addresses are on the contact page.",

    /* Contact --------------------------------------------------------- */
    "contact.eyebrow": "Contact",
    "contact.title": "Write to us",
    "contact.lead":
      "Questions about setup, profiles or proxies? Find us on Telegram or email.",
    "contact.telegram.title": "Telegram",
    "contact.telegram.desc": "Questions about setup, profiles or proxies.",
    "contact.email.title": "Email",
    "contact.email.desc":
      "For any questions, including partnership offers.",
    "contact.community.title": "Community",
    "contact.community.desc": "Build updates and announcements.",
    "contact.note.title": "Start with the FAQ",
    "contact.note.text":
      "The FAQ already covers setup, proxies and where data lives.",
    "contact.note.cta": "Open the FAQ",

    /* 404 ------------------------------------------------------------- */
    "notfound.eyebrow": "404",
    "notfound.title": "Page not found",
    "notfound.lead":
      "The link may be outdated. Check the address or head back home.",
    "notfound.cta": "Back home",
  },
};
