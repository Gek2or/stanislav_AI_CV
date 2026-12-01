export default {
  meta: {
    title: 'Stanislav Kosytskyy — Продуктовий веб-розробник | React, Next.js та автоматизація',
    description:
      'Веб-розробник у Фінляндії. React, Next.js, TypeScript, PostgreSQL, технічне SEO, доступність, Three.js та практична автоматизація бізнес-процесів.',
    ogLocale: 'uk_UA',
  },
  skipLink: 'Перейти до основного вмісту',
  nav: {
    projects: 'Проєкти',
    capabilities: 'Навички',
    background: 'Досвід',
    contact: 'Контакти',
  },
  header: {
    subtitle: 'Веб-розробник і творець продуктів',
    location: 'Туусула / Гельсінкі · Фінляндія',
    menuOpen: 'Відкрити меню',
    menuClose: 'Закрити меню',
    langLabel: 'Вибір мови',
  },
  hero: {
    availability: 'Відкритий до повної, часткової зайнятості або проєктної роботи у Фінляндії (за домовленістю)',
    eyebrow: 'ПРОДУКТОВИЙ ВЕБ-РОЗРОБНИК · ФІНЛЯНДІЯ',
    greeting: 'Stanislav Kosytskyy',
    headline: 'Створюю швидкі вебсайти й цифрові продукти на основі реальних клієнтських процесів.',
    lead:
      'Поєдную сучасну frontend- та full-stack-розробку (React, Next.js, TypeScript, HTML/CSS, PostgreSQL) із практичним досвідом ведення бізнесу, ціноутворення та клієнтського сервісу у Фінляндії. Спочатку чітка структура, SEO та швидкість на мобільних — потім виважена анімація та 3D.',
    ctaPrimary: 'Переглянути проєкти',
    ctaSecondary: 'Зв’язатися',
    cvFiLabel: 'Завантажити CV (FI)',
    cvEnLabel: 'Завантажити CV (EN)',
    panelLabel: 'АРХІТЕКТУРНИЙ ВИГЛЯД · THREE.JS',
    panelTitle: 'Швидкість передусім, 3D зі змістом',
    panelTogglePause: 'Зупинити 3D',
    panelTogglePlay: 'Увімкнути 3D',
    panelFallbackHint: 'Легка векторна сітка (інтерактивне 3D завантажується на десктопі)',
    highlights: [
      ['ІНКУБАТОР 2026', 'Helsinki Incubators', 'SUOJA & SUOJA Hub: offline-first PWA, зашифроване сховище та платформа Next.js + PostgreSQL'],
      ['КОМЕРЦІЙНИЙ ПРОДУКТ', 'Muuttobotti / Autochemix', '289 комітів, детермінований калькулятор цін, Cloudflare D1 та контрольований ШІ-інвентар'],
      ['3D ТА ПРОДУКТИВНІСТЬ', 'Tuuma Next & Three.js', 'Міліметрова 3D-модель житла та WebGL2-тур з активацією лише в зоні видимості'],
    ],
  },
  projectsSection: {
    number: '01',
    eyebrow: 'ОБРАНІ КЕЙСИ',
    title: 'Перевірена реалізація: від проблеми користувача до готової системи.',
    intro:
      'У кожному кейсі чітко відокремлено мій особистий внесок, спільну або ШІ-асистовану розробку та поточний статус. Для приватних інкубаторних проєктів наведено лише безпечний архітектурний опис.',
    filters: {
      all: 'Усі (5)',
      fullstack: 'Web & Full-Stack',
      product: 'Продукт & Offline',
      creative: '3D & Інтерактив',
    },
    labels: {
      problem: 'Проблема',
      solution: 'Рішення',
      contribution: 'Мій внесок',
      tech: 'Технології',
      results: 'Перевірені результати',
      status: 'Статус проєкту',
      confidentiality: 'Обмеження конфіденційності',
      inspect: 'Детальніше про кейс',
      close: 'Закрити',
      privateRepo: 'Приватний репозиторій — демонстрація архітектури за запитом',
      schematicBadge: 'Безпечна архітектурна схема',
    },
    caseStudies: [
      {
        id: 'suoja',
        index: '01',
        category: 'product',
        featured: true,
        title: 'SUOJA — Offline-first застосунок готовності до надзвичайних ситуацій',
        subtitle: 'Середовище University of Helsinki / Helsinki Incubators',
        status: 'Активний PoC (v0.3.12 · TRL 3)',
        summary:
          'Приватний застосунок 72-годинної побутової готовності для Фінляндії без облікового запису та з повною роботою офлайн (PWA + Android WebView).',
        problem:
          'Дані домогосподарства — склад сім’ї, інформація про дітей, нотатки щодо ліків і контакти — є чутливими, а під час відключення світла чи мережі хмарний доступ може бути відсутнім.',
        solution:
          'Створив offline-first PWA та Android WebView-пакет, що поєднує детермінований локальний рушій рекомендацій (suoja-fi-preparedness-core) із клієнтським шифруванням Web Crypto AES-256-GCM (PBKDF2-SHA-256).',
        contribution:
          'Засновник і головний розробник: спроєктував продуктовий сценарій, PWA-оболонку, детермінований рушій правил, локальне сховище з шифруванням, 7 мов інтерфейсу, Android WebView та регресійні тести. Налаштував робочий процес для спільної інкубаторної перевірки.',
        technologies: ['JavaScript', 'HTML / CSS', 'PWA & Service Worker', 'Web Crypto (AES-256-GCM)', 'Android WebView (Java)', 'Node.js тести'],
        results:
          'Незалежний набір тестів (tests/poc-flow.test.mjs) підтверджує детермінованість порад, відсутність незашифрованих даних у сховищі, роботу Service Worker офлайн та 0 запитів геолокації чи фонової мережі. Не позиціонується як система державних сповіщень чи E2E-синхронізації.',
        confidentialityNote:
          'Вихідний код і внутрішня документація інкубатора є конфіденційними. Публічно представлено лише узагальнену архітектуру.',
        visualType: 'schematic-suoja',
        links: [],
      },
      {
        id: 'suoja-hub',
        index: '02',
        category: 'fullstack',
        featured: false,
        title: 'SUOJA Hub — Платформа взаємодії на Next.js',
        subtitle: 'Внутрішній портал команди, співзасновника та менторів',
        status: 'Активний внутрішній прототип (v0.1.0)',
        summary:
          'Full-stack портал на Next.js та PostgreSQL для координації процесів команди, співзасновника та менторів інкубатора навколо SUOJA.',
        problem:
          'Оновлення проєкту, рецензування менторів, віхи розвитку, розклад зустрічей і документи швидко розкидаються по різних чатах без чіткого розмежування прав доступу.',
        solution:
          'Розробив портал на Next.js App Router із рольовою моделлю доступу (founder, cofounder, mentor, viewer), токенами запрошень, SQL-міграціями, календарем зустрічей, чатом і журналом аудиту.',
        contribution:
          'Єдиний розробник і архітектор: написав 5 SQL-міграцій (0001–0005), систему сесій та RBAC, Zod-валідацію API, адаптер Neon PostgreSQL / локального SQLite, UI та тести робочих процесів.',
        technologies: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL (Neon)', 'SQLite', 'Tailwind CSS v4', 'Zod', 'SQL-міграції'],
        results:
          'Працюючий типізований full-stack застосунок із підтримкою двох БД (PostgreSQL у хмарі, SQLite локально), автоматичним тестом test:workflow, перевіркою типів і ESLint.',
        confidentialityNote:
          'Приватний репозиторій. Структура системи описана на високому рівні без розкриття внутрішніх матеріалів.',
        visualType: 'schematic-hub',
        links: [],
      },
      {
        id: 'muuttobotti',
        index: '03',
        category: 'fullstack',
        featured: false,
        title: 'Muuttobotti — Комерційна платформа бронювання й розрахунку',
        subtitle: 'Autochemix Oy · Фінська / Англійська / Українська / Російська',
        status: 'Публічний репозиторій (289 комітів · домен тимчасово офлайн під час аудиту)',
        summary:
          'Багатомовна платформа переїздів, що переводить операційний досвід у зрозумілий калькулятор вартості, базу замовлень D1 та контрольованого ШІ-помічника.',
        problem:
          'Форма "Зв’яжіться з нами" створює зайве тертя: клієнт хоче одразу бачити орієнтовну вартість, потрібний транспорт і склад бригади.',
        solution:
          'Чітко розділив код бізнес-правил та ШІ: детермінований TypeScript-калькулятор відповідає за ціну й об’єм, а POST /api/inventory структурує опис речей через OpenAI Responses API зі строгою JSON-схемою, перевіркою цитат та явним виділенням невизначеностей.',
        contribution:
          'Єдиний автор (289 комітів): перевів реальні операції Autochemix Oy у вимоги, розробив Next.js / React інтерфейс, схему Cloudflare D1 / Drizzle ORM, email-сповіщення, SEO/FAQ-розмітку та тести.',
        technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Drizzle ORM', 'Cloudflare Workers & D1', 'OpenAI Responses API', 'Framer Motion'],
        results:
          '28 успішних контрактних тестів API; 32 синтетичні оціночні кейси 4 мовами з результатом 31/32 точних збігів за категоріями та кількістю; збереження бронювань у D1 незалежно від доступності поштового шлюзу.',
        visualType: 'image',
        image: 'projects/muuttobotti.webp',
        imageWidth: 1200,
        imageHeight: 675,
        imageAlt: 'Інтерфейс платформи переїздів Muuttobotti',
        links: [
          { label: 'Репозиторій GitHub', href: 'https://github.com/Gek2or/muuttobotti-finland', kind: 'repo' },
        ],
      },
      {
        id: 'arki',
        index: '04',
        category: 'product',
        featured: false,
        title: 'ARKI — Nordic 2.0 Result Hub',
        subtitle: 'Концепт тижневого планування бюджету й меню для сім’ї',
        status: 'Верифікований продуктовий концепт',
        summary:
          'Об’єднує щотижневе меню, кошики продуктів, акції магазинів, розміри упаковок і реальну вартість поїздки в одному реактивному екрані.',
        problem:
          'Планування покупок розпорошується між десятком вкладок і списків: заміна однієї страви порушує весь кошик і підсумкову суму.',
        solution:
          'Спроєктував покроковий онбординг і Result Hub, де зміна однієї страви детерміновано перераховує залежні товари, фасування, промоакції та вартість поїздки між магазинами.',
        contribution:
          'Єдиний автор: архітектура продукту, правила перерахунку між екранами, UX-концепція та публічний простір верифікації (12 комітів).',
        technologies: ['Продуктова архітектура', 'Детермінований перерахунок', 'Nordic UX', 'Регресійні тести браузера', 'GitHub Actions'],
        results:
          'Задокументовані перевірки в базовому проєкті: 228 backend-перевірок, 66/66 клієнтських тестів, 9/9 build & HTTP, 109/109 регресійних тестів браузера та 140/140 адаптивних і мовних перевірок. Чесно зафіксовано як концепт, а не робочий магазин.',
        visualType: 'schematic-arki',
        links: [
          { label: 'Репозиторій GitHub', href: 'https://github.com/Gek2or/ARKI', kind: 'repo' },
        ],
      },
      {
        id: 'tuuma-next',
        index: '05',
        category: 'creative',
        featured: false,
        title: 'Tuuma Next — Інтерактивний 3D-концепт житла',
        subtitle: 'Незалежне фінськомовне демо (Three.js / WebGL2)',
        status: 'Живе демо онлайн',
        summary:
          'Єдина міліметрова модель простору (lib/architecture.ts) формує 2D-планування A3 1:50 (SVG/PDF), 3D-розрізи та реальний WebGL2-тур інтер’єром.',
        problem:
          'Статичні панорами низької роздільної здатності розходяться з реальними планами, а постійно активне 3D гальмує завантаження на смартфонах.',
        solution:
          'Реалізовано єдину модель даних для мебльованих/порожніх станів, трьох палітр (Nordic/Clay/Forest) та рендеринг WebGL2, який активується лише поблизу екрана й призупиняється поза зоною перегляду без зовнішніх HDRI.',
        contribution:
          'Продуктовий напрям, просторові обмеження, візуальний QA, видалення застарілих панорам та публікація (14 моїх прямих комітів + 22 коміти за підтримки ШІ Codex — прозоро вказано як ШІ-асистована розробка під моїм контролем).',
        technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Three.js (R3F / Drei)', 'WebGL2', 'Framer Motion', 'SVG/PDF плани'],
        results:
          'Працююче онлайн-демо з 5 типами будівель і 3 детальними квартирами (C09, E15, F20), автопаузою WebGL2 та коректним 2D-фолбеком. Незалежне демо, не є офіційним сайтом Tuuma Kodit Oy.',
        visualType: 'image',
        image: 'projects/tuuma-3d.webp',
        imageWidth: 852,
        imageHeight: 994,
        imageAlt: 'Дворівневий 3D-розріз квартири F20 у концепті Tuuma Next',
        links: [
          { label: 'Відкрити живе демо', href: 'https://tuuma-next-concept.stasgek.chatgpt.site/', kind: 'live' },
          { label: 'Репозиторій GitHub', href: 'https://github.com/Gek2or/tuuma-next-concept', kind: 'repo' },
        ],
      },
    ],
    experiments: {
      eyebrow: 'ДОДАТКОВО: ІГРИ, 3D ТА МОБІЛЬНІ ПРОТОТИПИ',
      title: 'Творча інженерія та експерименти',
      intro: 'Практичні проєкти для поглиблення роботи з рендерингом у реальному часі, станами та збірками під різні платформи.',
      items: [
        {
          id: 'ascii-rain',
          title: 'ASCII//RAIN',
          tag: 'Godot 4.7 · WebGL',
          status: 'Опублікована веб-альфа (v0.19.1-alpha)',
          summary: 'Екшн-гра з власним ASCII-рендерером міста, 3D-персонажем, тактичним боєм та просторовим звуком.',
          contribution: 'Єдиний автор: ігрові механіки, кастомний ASCII-рендерер, рівні та веб-публікація на GitHub Pages.',
          technologies: ['GDScript', 'GDShader', 'Python', 'Web Export'],
          image: 'projects/ascii-rain.webp',
          imageWidth: 1000,
          imageHeight: 562,
          imageAlt: 'Кадр із гри ASCII//RAIN',
          links: [
            { label: 'Грати в браузері', href: 'https://gek2or.github.io/ascii-rain/', kind: 'live' },
            { label: 'GitHub', href: 'https://github.com/Gek2or/ascii-rain', kind: 'repo' },
          ],
        },
        {
          id: 'donetsk-2011',
          title: 'Donetsk 2011',
          tag: 'Unreal Engine 5.8 · C++ · Blender',
          status: 'Приватне 3D-дослідження',
          summary: 'Документована історична реконструкція кварталу (280×660 м) за допомогою Python-скриптів ГІС, асетів Blender та Unreal Engine 5.8.',
          contribution: 'Єдиний автор (69 комітів): підготовка ГІС-даних, моделювання в Blender, документування джерел та збірка в UE5.',
          technologies: ['Unreal Engine 5.8', 'C++', 'Python', 'Blender'],
          links: [],
        },
        {
          id: 'cargo-kingdom',
          title: 'Cargo Kingdom',
          tag: 'Godot 4.7 · Android',
          status: 'Приватна мобільна гра (v27 · 182 коміти)',
          summary: 'Логістична головоломка-кампанія з процедурними сценами пакування фургона, автотестами каскадів та збіркою під Android arm64.',
          contribution: 'Єдиний автор (182 коміти): ігровий цикл, мобільний UX та автоматичні перевірки.',
          technologies: ['GDScript', 'Python', 'JavaScript', 'Android arm64'],
          links: [],
        },
        {
          id: 'pricelayer',
          title: 'Pricelayer',
          tag: 'Kotlin · Android',
          status: 'Приватний інструментальний прототип',
          summary: 'Легка утиліта для Android на Kotlin із діагностикою доступності та автоматичною публікацією APK через приватні релізи GitHub.',
          contribution: 'Єдиний автор (18 комітів): код Kotlin, налаштування JVM 17 та CI-пайплайн.',
          technologies: ['Kotlin', 'Android SDK', 'GitHub Actions'],
          links: [],
        },
      ],
    },
  },
  capabilitiesSection: {
    number: '02',
    eyebrow: 'ТЕХНІЧНІ КОМПЕТЕНЦІЇ',
    title: 'Інженерія, де швидкість, дизайн і підтримка збалансовані.',
    intro:
      'Кожна компетенція нижче спирається на реальні перевірені проєкти, міграції, тести та розгорнутий код.',
    pillars: [
      {
        index: '01',
        title: 'Сучасний Frontend і продуктові інтерфейси',
        summary: 'React 19, Next.js 16 (App Router), TypeScript, JavaScript, HTML5 та CSS / Tailwind.',
        proof: 'Реалізовано в SUOJA Hub, Muuttobotti та Tuuma Next із прозорою модульною структурою.',
        tags: ['React 19', 'Next.js', 'TypeScript', 'CSS / Tailwind'],
      },
      {
        index: '02',
        title: 'Core Web Vitals, SEO та доступність',
        summary: 'Оптимізація LCP/CLS, code splitting, семантична розмітка, навігація клавіатурою, контрастність та reduced-motion.',
        proof: 'У Tuuma Next WebGL2 стартує лише біля екрана; це портфоліо оптимізоване під 95–100 балів Lighthouse.',
        tags: ['Core Web Vitals', 'Технічне SEO', 'WCAG AA', 'LCP / CLS'],
      },
      {
        index: '03',
        title: 'Бази даних, API та локальна безпека',
        summary: 'PostgreSQL (Neon), SQLite, Drizzle ORM, Cloudflare D1, Zod-валідація, RBAC і Web Crypto AES-256-GCM.',
        proof: 'SUOJA Hub має 5 SQL-міграцій і рольовий доступ; SUOJA шифрує дані виключно на пристрої.',
        tags: ['PostgreSQL', 'REST APIs', 'Zod', 'Web Crypto'],
      },
      {
        index: '04',
        title: 'Продуманий рух, GSAP та Three.js',
        summary: 'Стримані GSAP ScrollTrigger переходи та Three.js / WebGL2 лише там, де простір дає реальну користь.',
        proof: 'Адаптивне 3D на десктопі з IntersectionObserver та нульовим навантаженням на мобільний трафік.',
        tags: ['GSAP', 'Three.js', 'WebGL2', 'Reduced Motion'],
      },
      {
        index: '05',
        title: 'Автоматизація та дисципліноване використання ШІ',
        summary: 'Автоматизація бізнес-логіки, API зі строгими JSON-схемами та робота з AI-агентами (Claude Code / Codex).',
        proof: 'ШІ розбирає неструктурований текст із перевіркою цитат, а розрахунок і фінальна перевірка залишаються в коді.',
        tags: ['Claude Code', 'OpenAI API', 'GitHub Actions', 'QA & Тести'],
      },
    ],
    workflowTitle: 'П’ять етапів від задачі до релізу',
    workflow: [
      { step: '01', title: 'Розуміння реального сценарію', detail: 'Визначаю, що намагається зробити клієнт і де втрачається довіра або час.' },
      { step: '02', title: 'Явні правила та схеми', detail: 'Фіксую моделі даних, формули й права доступу до візуального полірування.' },
      { step: '03', title: 'Швидка та легка реалізація', detail: 'Пишу чистий код, який миттєво відкривається на смартфоні й індексується пошуковиками.' },
      { step: '04', title: 'Автоматичний та ручний QA', detail: 'Перевіряю мобільні екрани 360px, консоль, клавіатуру та граничні випадки.' },
      { step: '05', title: 'Надійне розгортання', detail: 'Невеликі прозорі коміти, перевірки збірки та документація для наступного розробника.' },
    ],
  },
  backgroundSection: {
    number: '03',
    eyebrow: 'ПРОФЕСІЙНИЙ ДОСВІД',
    title: 'Реальний досвід бізнесу робить інженерні рішення точнішими.',
    intro:
      'Управління клієнтськими процесами та логістикою у Фінляндії навчило бачити наслідки незрозумілих інтерфейсів і формувати точні технічні вимоги.',
    timeline: [
      {
        period: '2026',
        role: 'Засновник і провідний розробник (інкубатор)',
        org: 'SUOJA · University of Helsinki / Helsinki Incubators',
        summary: 'Розробка offline-first прототипу готовності та платформи взаємодії SUOJA Hub (Next.js + PostgreSQL) у межах Resilience & Security Incubator.',
        highlight: 'Поєднання приватності, детермінованої логіки та full-stack інструментів.',
      },
      {
        period: '2024 – Дотепер',
        role: 'Підприємець і операційний менеджер · розробник продукту',
        org: 'Autochemix Oy / Muuttobotti (компанію засновано у 05/2025)',
        summary: 'Планування почалося у 2024 році; Autochemix Oy офіційно засновано у травні 2025. Повна відповідальність за фінську комунікацію з клієнтами, комерційні пропозиції, ціни, логістику, адміністрування PRH та розробку Muuttobotti.',
        highlight: 'Глибоке розуміння очікувань фінських клієнтів та процесу купівлі.',
      },
      {
        period: '2020 – 2022',
        role: 'Навчання в галузі ІКТ (розробка ПЗ та ігор)',
        org: 'Taitotalo, Фінляндія',
        summary: 'Професійна підготовка з програмування, розробки ігрового ПЗ, командної проєктної роботи та цифрового виробництва.',
        highlight: 'Технічна база з архітектури ПЗ, налагодження та інтерактивної графіки.',
      },
    ],
    advantageTitle: 'Чому це цінно для агенції та клієнтських проєктів',
    advantageText:
      'Я можу безпосередньо спілкуватися з клієнтами, перетворювати бізнес-запити на чітке технічне завдання та створювати швидкі вебпродукти, що реально працюють.',
    languagesTitle: 'Робочі мови',
    languagesList: [
      ['Фінська', 'Спілкування з клієнтами, пропозиції та командна робота'],
      ['Англійська', 'Технічна документація, код і співпраця'],
      ['Українська', 'Рідна мова'],
      ['Російська', 'Вільне володіння для клієнтської підтримки'],
    ],
  },
  contactSection: {
    number: '04',
    eyebrow: 'КОНТАКТИ ТА ДОСТУПНІСТЬ',
    title: 'Обговорімо ваш сайт, вебзастосунок або співпрацю.',
    intro:
      'Працюю з Туусули по всій Фінляндії віддалено та готовий до виїзду на зустрічі з клієнтами в столичному регіоні.',
    availabilityTitle: 'Формат співпраці',
    availabilityText:
      'Розглядаю повну зайнятість, часткову роботу або проєктну співпрацю з виставленням рахунків — умови та старт за попереднім узгодженням.',
    emailLabel: 'Ел. пошта',
    copyEmail: 'Скопіювати',
    copiedEmail: 'Скопійовано',
    phoneLabel: 'Телефон',
    githubLabel: 'GitHub',
    locationLabel: 'Локація',
    locationValue: 'Туусула / Гельсінкі та віддалено (Фінляндія)',
    cvTitle: 'Резюме (ATS-сумісний PDF)',
    cvFiTitle: 'Завантажити CV фінською',
    cvFiMeta: 'Stanislav_Kosytskyy_CV_FI.pdf',
    cvEnTitle: 'Завантажити CV англійською',
    cvEnMeta: 'Stanislav_Kosytskyy_CV_EN.pdf',
  },
  footer: {
    copyright: '© 2026 Stanislav Kosytskyy',
    note: 'Створено на React, Vite, GSAP і Three.js — фокус на швидкості та доступності.',
    backToTop: 'Догори',
  },
}
