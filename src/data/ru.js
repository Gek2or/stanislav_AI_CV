export default {
  meta: {
    title: 'Stanislav Kosytskyy — Продуктовый веб-разработчик | React, Next.js и автоматизация',
    description:
      'Веб-разработчик в Финляндии. React, Next.js, TypeScript, PostgreSQL, техническое SEO, доступность, Three.js и практическая автоматизация бизнес-процессов.',
    ogLocale: 'ru_RU',
  },
  skipLink: 'Перейти к основному содержанию',
  nav: {
    projects: 'Проекты',
    capabilities: 'Навыки',
    background: 'Опыт',
    contact: 'Контакты',
  },
  header: {
    subtitle: 'Веб-разработчик и создатель продуктов',
    location: 'Туусула / Хельсинки · Финляндия',
    menuOpen: 'Открыть меню',
    menuClose: 'Закрыть меню',
    langLabel: 'Выбор языка',
  },
  hero: {
    availability: 'Открыт к полной, частичной занятости или проектной работе в Финляндии (по согласованию)',
    eyebrow: 'ПРОДУКТОВЫЙ ВЕБ-РАЗРАБОТЧИК · ФИНЛЯНДИЯ',
    greeting: 'Stanislav Kosytskyy',
    headline: 'Создаю быстрые сайты и веб-продукты на основе реальных клиентских процессов.',
    lead:
      'Совмещаю современную frontend- и full-stack-разработку (React, Next.js, TypeScript, HTML/CSS, PostgreSQL) с практическим опытом клиентского сервиса, ценообразования и логистики в Финляндии. Сначала структура, SEO и скорость на мобильных — затем выверенное движение и 3D.',
    ctaPrimary: 'Смотреть проекты',
    ctaSecondary: 'Связаться',
    cvFiLabel: 'Скачать CV (FI)',
    cvEnLabel: 'Скачать CV (EN)',
    panelLabel: 'АРХИТЕКТУРНЫЙ ВИД · THREE.JS',
    panelTitle: 'Производительность прежде всего, 3D по делу',
    panelTogglePause: 'Остановить 3D',
    panelTogglePlay: 'Запустить 3D',
    panelFallbackHint: 'Лёгкая векторная сетка (интерактивное 3D загружается на десктопе)',
    highlights: [
      ['ИНКУБАТОР 2026', 'Helsinki Incubators', 'SUOJA & SUOJA Hub: offline-first PWA, локальное шифрование и платформа Next.js + PostgreSQL'],
      ['КОММЕРЧЕСКИЙ ПРОДУКТ', 'Muuttobotti / Autochemix', '289 коммитов, детерминированный калькулятор, Cloudflare D1 и ограниченный ИИ-инвентарь'],
      ['3D И СКОРОСТЬ', 'Tuuma Next & Three.js', 'Миллиметровая 3D-модель жилья и WebGL2-тур с активацией только в области видимости'],
    ],
  },
  projectsSection: {
    number: '01',
    eyebrow: 'ИЗБРАННЫЕ КЕЙСЫ',
    title: 'Подтверждённая реализация: от задачи клиента к работающей системе.',
    intro:
      'В каждом кейсе чётко разделены мой личный вклад, совместная или ИИ-ассистированная разработка и текущий статус. Для закрытых инкубаторных проектов приведены только безопасные архитектурные схемы.',
    filters: {
      all: 'Все (5)',
      fullstack: 'Web & Full-Stack',
      product: 'Продукт & Offline',
      creative: '3D & Интерактив',
    },
    labels: {
      problem: 'Проблема',
      solution: 'Решение',
      contribution: 'Мой вклад',
      tech: 'Технологии',
      results: 'Проверенные результаты',
      status: 'Статус проекта',
      confidentiality: 'Границы конфиденциальности',
      inspect: 'Открыть кейс',
      close: 'Закрыть',
      privateRepo: 'Приватный репозиторий — обзор архитектуры по запросу',
      schematicBadge: 'Безопасная архитектурная схема',
    },
    caseStudies: [
      {
        id: 'suoja',
        index: '01',
        category: 'product',
        featured: true,
        title: 'SUOJA — Offline-first приложение готовности к ЧС',
        subtitle: 'Среда University of Helsinki / Helsinki Incubators',
        status: 'Активный PoC (v0.3.12 · TRL 3)',
        summary:
          'Приватное приложение 72-часовой готовности домохозяйств в Финляндии без регистрации и с полной автономной работой (PWA + Android WebView).',
        problem:
          'Данные семьи — состав, информация о детях, заметки по лекарствам и экстренные контакты — конфиденциальны, а при перебоях связи нельзя полагаться на облако.',
        solution:
          'Разработал offline-first PWA и Android WebView-сборку, объединяющую детерминированный локальный движок рекомендаций (suoja-fi-preparedness-core) и клиентское шифрование Web Crypto AES-256-GCM (PBKDF2-SHA-256).',
        contribution:
          'Основатель и главный разработчик: спроектировал продуктовый поток, PWA-оболочку, движок правил, локальное шифрованное хранилище, 7 языков интерфейса, Android WebView и регрессионные тесты. Настроил коллаборационный процесс в инкубаторе.',
        technologies: ['JavaScript', 'HTML / CSS', 'PWA & Service Worker', 'Web Crypto (AES-256-GCM)', 'Android WebView (Java)', 'Node.js тесты'],
        results:
          'Независимый набор регрессионных тестов (tests/poc-flow.test.mjs) подтверждает детерминированность советов, 0 открытых данных в хранилище, работу Service Worker офлайн и отсутствие запросов геолокации или внешней сети. Не заявляется как система госоповещений или E2E-синхронизации.',
        confidentialityNote:
          'Исходный код и внутренние документы инкубатора закрыты. В портфолио публикуется только безопасная верхнеуровневая архитектура.',
        visualType: 'schematic-suoja',
        links: [],
      },
      {
        id: 'suoja-hub',
        index: '02',
        category: 'fullstack',
        featured: false,
        title: 'SUOJA Hub — Командная платформа на Next.js',
        subtitle: 'Внутренний портал команды, сооснователя и менторов',
        status: 'Активный внутренний прототип (v0.1.0)',
        summary:
          'Full-stack портал на Next.js и PostgreSQL для координации работы команды, сооснователя и менторов инкубатора вокруг SUOJA.',
        problem:
          'Обновления статуса, назначения ревью для менторов, вехи, встречи и документы размываются по чатам без разграничения ролей и журнала действий.',
        solution:
          'Создал приложение на Next.js App Router с ролевой моделью доступа (founder, cofounder, mentor, viewer), токенами приглашений, SQL-миграциями, календарём встреч, чатом и журналом аудита.',
        contribution:
          'Единственный разработчик и архитектор: написал 5 SQL-миграций (0001–0005), аутентификацию сессий и RBAC, Zod-валидацию API, слой Neon PostgreSQL / SQLite, интерфейс и тесты рабочих сценариев.',
        technologies: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL (Neon)', 'SQLite', 'Tailwind CSS v4', 'Zod', 'SQL-миграции'],
        results:
          'Типизированное full-stack приложение с поддержкой двух СУБД (PostgreSQL в облаке, SQLite локально), автотестом test:workflow, проверкой типов и ESLint.',
        confidentialityNote:
          'Приватный репозиторий. Архитектура описана обобщённо без публикации чувствительных материалов.',
        visualType: 'schematic-hub',
        links: [],
      },
      {
        id: 'muuttobotti',
        index: '03',
        category: 'fullstack',
        featured: false,
        title: 'Muuttobotti — Коммерческая платформа расчёта и бронирования',
        subtitle: 'Autochemix Oy · Финский / Английский / Украинский / Русский',
        status: 'Публичный репозиторий (289 коммитов · домен офлайн на момент аудита)',
        summary:
          'Мультиязычная платформа переездов, превращающая реальный операционный опыт в точный калькулятор, базу бронирований D1 и контролируемый ИИ-разбор описи.',
        problem:
          'Абстрактные формы «связаться с нами» отпугивают заказчиков: клиент сразу хочет понимать ориентировочную цену, объём фургона и состав бригады.',
        solution:
          'Отделил бизнес-логику от ИИ: детерминированный TypeScript-калькулятор рассчитывает цену и вместимость, а POST /api/inventory обрабатывает свободный текст через OpenAI Responses API со строгой JSON-схемой, проверкой точных цитат и пометкой неясных позиций.',
        contribution:
          'Единственный автор (289 коммитов): перенёс реальные процессы Autochemix Oy в код, создал интерфейс Next.js / React, базу Cloudflare D1 / Drizzle ORM, email-уведомления, SEO/FAQ-структуру и тесты.',
        technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Drizzle ORM', 'Cloudflare Workers & D1', 'OpenAI Responses API', 'Framer Motion'],
        results:
          '28 пройденных контрактных тестов API; 32 синтетических теста на 4 языках с точностью 31/32 по категориям и количеству; сохранение заказов в D1 независимо от доступности почтового шлюза.',
        visualType: 'image',
        image: 'projects/muuttobotti.webp',
        imageWidth: 1200,
        imageHeight: 675,
        imageAlt: 'Интерфейс мультиязычного сервиса переездов Muuttobotti',
        links: [
          { label: 'Репозиторий GitHub', href: 'https://github.com/Gek2or/muuttobotti-finland', kind: 'repo' },
        ],
      },
      {
        id: 'arki',
        index: '04',
        category: 'product',
        featured: false,
        title: 'ARKI — Nordic 2.0 Result Hub',
        subtitle: 'Продуктовый концепт недельного планирования покупок',
        status: 'Верифицированный концепт и тестовое пространство',
        summary:
          'Связывает меню на неделю, продуктовые корзины, акции магазинов, размеры упаковок и реальную стоимость поездки в единый реактивный экран.',
        problem:
          'Планирование покупок распадается на несколько вкладок и неполных списков: изменение одного блюда ломает расчёт продуктов и итоговую сумму.',
        solution:
          'Спроектировал пошаговый онбординг и Result Hub, где замена одного блюда детерминированно пересчитывает ингредиенты, фасовки, демо-акции и затраты на поездку.',
        contribution:
          'Единственный автор: концепция продукта, правила межэкранного пересчёта, Nordic UX и публичный репозиторий верификации (12 коммитов).',
        technologies: ['Архитектура продукта', 'Детерминированный пересчёт', 'Nordic UX', 'Браузерные тесты', 'GitHub Actions'],
        results:
          'Задокументированные наборы проверок исходного проекта: 228 backend-проверок, 66/66 клиентских тестов, 9/9 build & HTTP, 109/109 браузерной регрессии и 140/140 языковых/адаптивных проверок. Честно отмечен как концепт, без претензии на продакшен-магазин.',
        visualType: 'schematic-arki',
        links: [
          { label: 'Репозиторий GitHub', href: 'https://github.com/Gek2or/ARKI', kind: 'repo' },
        ],
      },
      {
        id: 'tuuma-next',
        index: '05',
        category: 'creative',
        featured: false,
        title: 'Tuuma Next — Интерактивный 3D-концепт жилья',
        subtitle: 'Независимое финскоязычное демо (Three.js / WebGL2)',
        status: 'Живое демо онлайн',
        summary:
          'Единая миллиметровая пространственная модель (lib/architecture.ts) генерирует 2D-планы A3 1:50 (SVG/PDF), 3D-разрез и WebGL2-тур по комнатам.',
        problem:
          'Статические панорамы низкого качества не совпадают с чертежами, а постоянно активное 3D замедляет загрузку на мобильных устройствах.',
        solution:
          'Единый источник геометрии управляет меблировкой, темами материалов (Nordic/Clay/Forest) и WebGL2-рендером, который включается только рядом с экраном и ставится на паузу вне области видимости без загрузки внешних HDRI.',
        contribution:
          'Продуктовое руководство, пространственные ограничения, визуальный QA, удаление устаревших панорам и публикация (14 моих прямых коммитов + 22 коммита при помощи ИИ Codex — честно указано как ИИ-ассистированная разработка под моим контролем).',
        technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Three.js (R3F / Drei)', 'WebGL2', 'Framer Motion', 'SVG/PDF планы'],
        results:
          'Работающее онлайн-демо: 5 типов зданий и 3 детальные квартиры (C09, E15, F20), автопауза WebGL2 и чистый 2D-фолбек. Независимое демо (не официальный сайт Tuuma Kodit Oy).',
        visualType: 'image',
        image: 'projects/tuuma-3d.webp',
        imageWidth: 852,
        imageHeight: 994,
        imageAlt: 'Двухуровневый 3D-разрез квартиры F20 в концепте Tuuma Next',
        links: [
          { label: 'Открыть живое демо', href: 'https://tuuma-next-concept.stasgek.chatgpt.site/', kind: 'live' },
          { label: 'Репозиторий GitHub', href: 'https://github.com/Gek2or/tuuma-next-concept', kind: 'repo' },
        ],
      },
    ],
    experiments: {
      eyebrow: 'ТАКЖЕ: ИГРЫ, 3D И МОБИЛЬНЫЕ ПРОТОТИПЫ',
      title: 'Творческая инженерия и эксперименты',
      intro: 'Практические проекты, углубляющие работу с рендерингом в реальном времени, состояниями и мультиплатформенной сборкой.',
      items: [
        {
          id: 'ascii-rain',
          title: 'ASCII//RAIN',
          tag: 'Godot 4.7 · WebGL',
          status: 'Опубликованная веб-альфа (v0.19.1-alpha)',
          summary: 'Экшн-игра с собственным ASCII-рендерером города, 3D-персонажем, тактическим боем и пространственным звуком.',
          contribution: 'Единственный автор: игровые системы, кастомный ASCII-рендерер, уровни и веб-экспорт на GitHub Pages.',
          technologies: ['GDScript', 'GDShader', 'Python', 'Web Export'],
          image: 'projects/ascii-rain.webp',
          imageWidth: 1000,
          imageHeight: 562,
          imageAlt: 'Скриншот из игры ASCII//RAIN',
          links: [
            { label: 'Играть в браузере', href: 'https://gek2or.github.io/ascii-rain/', kind: 'live' },
            { label: 'GitHub', href: 'https://github.com/Gek2or/ascii-rain', kind: 'repo' },
          ],
        },
        {
          id: 'donetsk-2011',
          title: 'Donetsk 2011',
          tag: 'Unreal Engine 5.8 · C++ · Blender',
          status: 'Приватное 3D-исследование',
          summary: 'Документированная историческая реконструкция квартала (280×660 м) с использованием Python-ГИС инструментов, ассетов Blender и Unreal Engine 5.8.',
          contribution: 'Единственный автор (69 коммитов): ГИС-обработка, моделирование в Blender, аудит источников и сборка в UE5.',
          technologies: ['Unreal Engine 5.8', 'C++', 'Python', 'Blender'],
          links: [],
        },
        {
          id: 'cargo-kingdom',
          title: 'Cargo Kingdom',
          tag: 'Godot 4.7 · Android',
          status: 'Приватная мобильная игра (v27 · 182 коммита)',
          summary: 'Логистическая головоломка-кампания с процедурными сценами загрузки фургона, автотестами каскадов и сборкой Android arm64.',
          contribution: 'Единственный автор (182 коммита): игровая логика, мобильный UX и автоматические проверки.',
          technologies: ['GDScript', 'Python', 'JavaScript', 'Android arm64'],
          links: [],
        },
        {
          id: 'pricelayer',
          title: 'Pricelayer',
          tag: 'Kotlin · Android',
          status: 'Приватный прототип утилиты',
          summary: 'Лёгкое Android-приложение на Kotlin для диагностики доступности и автоматической публикации APK через приватные релизы GitHub.',
          contribution: 'Единственный автор (18 коммитов): код на Kotlin, настройка JVM 17 и CI-пайплайн.',
          technologies: ['Kotlin', 'Android SDK', 'GitHub Actions'],
          links: [],
        },
      ],
    },
  },
  capabilitiesSection: {
    number: '02',
    eyebrow: 'ТЕХНИЧЕСКИЕ КОМПЕТЕНЦИИ',
    title: 'Инженерия, где скорость, дизайн и поддерживаемость равны.',
    intro:
      'Каждый навык здесь опирается на реальную архитектуру, миграции, автотесты и опубликованный код.',
    pillars: [
      {
        index: '01',
        title: 'Современный Frontend и продуктовые интерфейсы',
        summary: 'React 19, Next.js 16 (App Router), TypeScript, JavaScript, HTML5 и CSS / Tailwind.',
        proof: 'Применено в SUOJA Hub, Muuttobotti и Tuuma Next с чётким разделением компонентов и мультиязычным состоянием.',
        tags: ['React 19', 'Next.js', 'TypeScript', 'CSS / Tailwind'],
      },
      {
        index: '02',
        title: 'Core Web Vitals, SEO и доступность',
        summary: 'Настройка LCP/CLS, code splitting, семантический HTML, навигация с клавиатуры, контраст и reduced-motion.',
        proof: 'WebGL2 в Tuuma Next запускается только рядом с viewport; это портфолио настроено на 95–100 баллов Lighthouse.',
        tags: ['Core Web Vitals', 'Техническое SEO', 'WCAG AA', 'LCP / CLS'],
      },
      {
        index: '03',
        title: 'Базы данных, API и клиентская безопасность',
        summary: 'PostgreSQL (Neon), SQLite, Drizzle ORM, Cloudflare D1, Zod-валидация, RBAC и Web Crypto AES-256-GCM.',
        proof: 'SUOJA Hub включает 5 SQL-миграций и ролевой доступ к API; SUOJA шифрует планы локально на устройстве.',
        tags: ['PostgreSQL', 'REST APIs', 'Zod', 'Web Crypto'],
      },
      {
        index: '04',
        title: 'Выверенное движение, GSAP и Three.js',
        summary: 'Сдержанная хореография GSAP ScrollTrigger и Three.js / WebGL2 только там, где объём приносит пользу.',
        proof: 'Десктопный 3D-блок с автопаузой через IntersectionObserver и нулевой нагрузкой на мобильную загрузку.',
        tags: ['GSAP', 'Three.js', 'WebGL2', 'Reduced Motion'],
      },
      {
        index: '05',
        title: 'Автоматизация и ответственная работа с ИИ',
        summary: 'Автоматизация бизнес-процессов, строгие JSON-схемы API и работа с ИИ-агентами (Claude Code / Codex).',
        proof: 'Модель извлекает позиции с проверкой цитат из исходника, а расчёт и контроль качества остаются в коде и у человека.',
        tags: ['Claude Code', 'OpenAI API', 'GitHub Actions', 'QA & Тесты'],
      },
    ],
    workflowTitle: 'Пять шагов от задачи к запуску',
    workflow: [
      { step: '01', title: 'Понимание реального процесса', detail: 'Разбираю, что нужно клиенту и где интерфейс или таблица начинают тормозить работу.' },
      { step: '02', title: 'Явные правила и схемы', detail: 'Фиксирую модели данных, расчётные формулы и роли доступа до визуальной полировки.' },
      { step: '03', title: 'Быстрая и чистая реализация', detail: 'Пишу модульный код, который мгновенно открывается на телефоне и понятен поисковикам.' },
      { step: '04', title: 'Автоматический и ручной QA', detail: 'Проверяю мобильные экраны 360px, консоль, клавиатуру, контрастность и граничные случаи.' },
      { step: '05', title: 'Повторяемый релиз', detail: 'Небольшие понятные коммиты, проверки сборки и аккуратная документация.' },
    ],
  },
  backgroundSection: {
    number: '03',
    eyebrow: 'ПРОФЕССИОНАЛЬНЫЙ ОПЫТ',
    title: 'Понимание реального бизнеса усиливает инженерные решения.',
    intro:
      'Практический опыт управления клиентским сервисом и логистикой в Финляндии позволяет сразу видеть, где неудобный сайт или процесс теряет заказы.',
    timeline: [
      {
        period: '2026',
        role: 'Основатель и ведущий разработчик (инкубатор)',
        org: 'SUOJA · University of Helsinki / Helsinki Incubators',
        summary: 'Создание offline-first прототипа готовности и командной платформы SUOJA Hub (Next.js + PostgreSQL) в рамках программы Resilience & Security Incubator.',
        highlight: 'Сочетание privacy-by-design, детерминированной логики и full-stack инструментов.',
      },
      {
        period: '2024 – Настоящее время',
        role: 'Предприниматель и операционное управление · разработчик',
        org: 'Autochemix Oy / Muuttobotti (компания основана в 05/2025)',
        summary: 'Планирование началось в 2024 году; Autochemix Oy официально основана в мае 2025. Ответственность за общение с клиентами на финском, коммерческие предложения, ценообразование, логистику, администрирование PRH и разработку Muuttobotti.',
        highlight: 'Прямое понимание пути финских клиентов и узких мест при заказе услуг.',
      },
      {
        period: '2020 – 2022',
        role: 'ИКТ-образование (разработка ПО и игр)',
        org: 'Taitotalo, Финляндия',
        summary: 'Обучение программированию, разработке игрового ПО, практической проектной работе и цифровому производству.',
        highlight: 'Техническая база в архитектуре ПО, отладке и интерактивной графике.',
      },
    ],
    advantageTitle: 'Что это даёт агентству и клиентским проектам',
    advantageText:
      'Я могу напрямую общаться с заказчиками, превращать размытую задачу в ясное ТЗ и создавать быстрые веб-сайты или приложения под реальные бизнес-цели.',
    languagesTitle: 'Рабочие языки',
    languagesList: [
      ['Финский', 'Общение с клиентами, коммерческие предложения и работа в команде'],
      ['Английский', 'Техническая документация, код и командные процессы'],
      ['Украинский', 'Свободное владение'],
      ['Русский', 'Родной / свободное владение для поддержки клиентов'],
    ],
  },
  contactSection: {
    number: '04',
    eyebrow: 'КОНТАКТЫ И ДОСТУПНОСТЬ',
    title: 'Обсудим ваш сайт, веб-приложение или сотрудничество.',
    intro:
      'Нахожусь в Туусуле (столичный регион Хельсинки). Работаю удалённо по всей Финляндии и выезжаю на встречи с клиентами в регионе Уусимаа.',
    availabilityTitle: 'Доступность',
    availabilityText:
      'Открыт к полной занятости, частичной работе или проектному сотрудничеству с выставлением счетов — график и старт по взаимному согласованию.',
    emailLabel: 'Эл. почта',
    copyEmail: 'Скопировать адрес',
    copiedEmail: 'Скопировано в буфер',
    phoneLabel: 'Телефон',
    githubLabel: 'GitHub',
    locationLabel: 'Локация',
    locationValue: 'Туусула / Хельсинки и удалённо (Финляндия)',
    cvTitle: 'Резюме (ATS-совместимый PDF)',
    cvFiTitle: 'Скачать CV на финском',
    cvFiMeta: 'Stanislav_Kosytskyy_CV_FI.pdf',
    cvEnTitle: 'Скачать CV на английском',
    cvEnMeta: 'Stanislav_Kosytskyy_CV_EN.pdf',
  },
  footer: {
    copyright: '© 2026 Stanislav Kosytskyy',
    note: 'Создано на React, Vite, GSAP и Three.js — с приоритетом на скорость и доступность.',
    backToTop: 'Наверх',
  },
}
