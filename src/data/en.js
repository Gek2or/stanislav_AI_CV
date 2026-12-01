export default {
  meta: {
    title: 'Stanislav Kosytskyy — Product-minded Web Developer | React, Next.js & Automation',
    description:
      'Finland-based web developer specializing in React, Next.js, TypeScript, PostgreSQL, technical SEO, accessibility, Three.js, and practical business automation.',
    ogLocale: 'en_US',
  },
  skipLink: 'Skip to main content',
  nav: {
    projects: 'Projects',
    capabilities: 'Capabilities',
    background: 'Background',
    contact: 'Contact',
  },
  header: {
    subtitle: 'Web developer & product builder',
    location: 'Tuusula / Helsinki · Finland',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    langLabel: 'Language selector',
  },
  hero: {
    availability: 'Available for employment or project-based work in Finland (subject to confirmation)',
    eyebrow: 'PRODUCT-MINDED WEB DEVELOPER · FINLAND',
    greeting: 'Stanislav Kosytskyy',
    headline: 'I build fast websites and digital products from real customer workflows.',
    lead:
      'I combine modern frontend and full-stack engineering (React, Next.js, TypeScript, HTML/CSS, PostgreSQL) with hands-on Finnish business operations, pricing, and client service. Clear structure, search visibility, and mobile speed first — intentional motion and 3D second.',
    ctaPrimary: 'Explore selected work',
    ctaSecondary: 'Get in touch',
    cvFiLabel: 'Download CV (FI)',
    cvEnLabel: 'Download CV (EN)',
    panelLabel: 'ARCHITECTURAL VIEW · THREE.JS',
    panelTitle: 'Performance first, spatial depth with purpose',
    panelTogglePause: 'Pause 3D',
    panelTogglePlay: 'Resume 3D',
    panelFallbackHint: 'Lightweight vector grid (interactive 3D loads on desktop)',
    highlights: [
      ['INCUBATOR 2026', 'Helsinki Incubators', 'SUOJA & SUOJA Hub: offline-first PWA, encrypted vault, and Next.js + PostgreSQL team hub'],
      ['COMMERCIAL PRODUCT', 'Muuttobotti / Autochemix', '289 commits, deterministic price calculator, Cloudflare D1, and bounded AI inventory'],
      ['3D & PERFORMANCE', 'Tuuma Next & Three.js', 'Millimeter-scale 3D cutaways and WebGL2 interior tour gated to viewport proximity'],
    ],
  },
  projectsSection: {
    number: '01',
    eyebrow: 'SELECTED CASE STUDIES',
    title: 'Verified execution: from customer friction to shipped systems.',
    intro:
      'Each case study clearly distinguishes my personal contribution, collaborative or AI-assisted engineering, and current verified boundaries. Private incubator projects show sanitized architectural descriptions only.',
    filters: {
      all: 'All (5)',
      fullstack: 'Web & Full-Stack',
      product: 'Product & Offline',
      creative: '3D & Creative Code',
    },
    labels: {
      problem: 'Problem',
      solution: 'Solution',
      contribution: 'My Contribution',
      tech: 'Technologies',
      results: 'Verified Results',
      status: 'Project Status',
      confidentiality: 'Confidentiality Boundary',
      inspect: 'Inspect case study',
      close: 'Close',
      privateRepo: 'Private repository — architecture walkthrough on request',
      schematicBadge: 'Sanitized architectural schematic',
    },
    caseStudies: [
      {
        id: 'suoja',
        index: '01',
        category: 'product',
        featured: true,
        title: 'SUOJA — Offline-First Preparedness App',
        subtitle: 'University of Helsinki / Helsinki Incubators environment',
        status: 'Active PoC (v0.3.12 · TRL 3)',
        summary:
          'A privacy-first, account-free household 72-hour emergency preparedness application for Finland that operates completely offline (PWA + Android WebView).',
        problem:
          'Household preparedness plans — family composition, child details, voluntary medication notes, and emergency contacts — are sensitive, and cloud connectivity cannot be relied upon during power or network outages.',
        solution:
          'Built an offline-first PWA and Android WebView package pairing a deterministic local rules engine (suoja-fi-preparedness-core) with client-side Web Crypto AES-256-GCM storage encryption (PBKDF2-SHA-256).',
        contribution:
          'Founder and primary developer: designed the product flow, PWA shell, deterministic preparedness engine, encrypted local vault, 7-language UI, Android WebView wrapper, and regression tests. Collaboration workflow configured for co-founder review in the incubator track.',
        technologies: ['JavaScript', 'HTML / CSS', 'PWA & Service Worker', 'Web Crypto (AES-256-GCM)', 'Android WebView (Java)', 'Node.js Tests'],
        results:
          'Dependency-free regression suite (tests/poc-flow.test.mjs) verifying deterministic recommendations, zero plaintext household data in storage, Service Worker offline fallback, and zero geolocation or background network requests. Explicitly not claimed as a live alert or E2E-sync product.',
        confidentialityNote:
          'Source code and internal incubator documentation remain private. Only sanitized architectural information is presented publicly.',
        visualType: 'schematic-suoja',
        links: [],
      },
      {
        id: 'suoja-hub',
        index: '02',
        category: 'fullstack',
        featured: false,
        title: 'SUOJA Hub — Next.js Collaboration Platform',
        subtitle: 'Internal project, mentor & milestone coordination portal',
        status: 'Active internal prototype (v0.1.0)',
        summary:
          'A full-stack Next.js and PostgreSQL portal supporting SUOJA’s team, co-founder, and incubator mentor workflows.',
        problem:
          'Incubator updates, mentor review assignments, milestone branches, meeting schedules, and team files quickly fragment across ad-hoc chats without clear role-scoped visibility.',
        solution:
          'Engineered a Next.js App Router portal featuring role-based access control (founder, cofounder, mentor, viewer), invite tokens, database migrations, meeting calendar, founder chat, mentor kit, and audit logging.',
        contribution:
          'Sole developer and architect: authored 5 SQL migrations (0001–0005), session & RBAC authentication, Zod-validated API routes, Neon PostgreSQL / local SQLite adapter, UI components, and workflow tests.',
        technologies: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL (Neon)', 'SQLite', 'Tailwind CSS v4', 'Zod', 'SQL Migrations'],
        results:
          'Working typed full-stack platform supporting dual DB backends (PostgreSQL in cloud, SQLite locally), automated test:workflow checks, TypeScript verification, and ESLint.',
        confidentialityNote:
          'Private repository. Architecture and RBAC scope are summarized at a high level without exposing sensitive data.',
        visualType: 'schematic-hub',
        links: [],
      },
      {
        id: 'muuttobotti',
        index: '03',
        category: 'fullstack',
        featured: false,
        title: 'Muuttobotti — Commercial Booking & Pricing Platform',
        subtitle: 'Autochemix Oy · Finnish / English / Ukrainian / Russian',
        status: 'Public codebase (289 commits · custom domain offline at audit)',
        summary:
          'A multilingual moving-service platform turning operational realities into deterministic pricing, capacity guidance, D1 booking persistence, and bounded AI inventory parsing.',
        problem:
          'Generic "contact us" forms create friction in moving services: customers want realistic pricing, vehicle sizing, and team recommendations upfront.',
        solution:
          'Separated deterministic business logic from AI extraction: TypeScript code computes prices and team/van capacity, while POST /api/inventory uses the OpenAI Responses API with strict JSON schema output, exact-quote validation, and explicit uncertainty review.',
        contribution:
          'Sole author (289 commits): translated live Autochemix Oy customer operations into requirements, built the Next.js / React UI, Cloudflare D1 / Drizzle ORM database, transactional emails, SEO/FAQ metadata, and test/eval suites.',
        technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Drizzle ORM', 'Cloudflare Workers & D1', 'OpenAI Responses API', 'Framer Motion'],
        results:
          '28 passing contract/handler tests; 32 synthetic 4-language eval cases achieving 31/32 exact category-and-quantity matches on pinned-model evaluation; bookings persist in D1 independently of email provider state.',
        visualType: 'image',
        image: 'projects/muuttobotti.webp',
        imageWidth: 1200,
        imageHeight: 675,
        imageAlt: 'Muuttobotti multilingual moving service interface',
        links: [
          { label: 'GitHub Repository', href: 'https://github.com/Gek2or/muuttobotti-finland', kind: 'repo' },
        ],
      },
      {
        id: 'arki',
        index: '04',
        category: 'product',
        featured: false,
        title: 'ARKI — Nordic 2.0 Result Hub',
        subtitle: 'Household weekly-planning & cost-clarity concept',
        status: 'Verified product concept & workspace',
        summary:
          'Unifies weekly meals, shopping baskets, store promotions, package sizes, and real trip travel costs into a single reactive Result Hub.',
        problem:
          'Everyday meal planning scatters across recipes, half-filled baskets, and promo tabs; changing one meal breaks manual grocery lists and obscures true trip cost.',
        solution:
          'Designed guided onboarding and a reactive hub where swapping one dish deterministically recalculates dependent ingredients, package sizes, demo promotions, and travel cost across stores.',
        contribution:
          'Sole creator: defined the product model, cross-screen recalculation rules, Nordic UX direction, and public verification workspace (12 commits).',
        technologies: ['Product Architecture', 'Deterministic Recalculation', 'Responsive Nordic UX', 'Browser Regression Suites', 'GitHub Actions'],
        results:
          'Documented verification suites in the source project: 228 backend/project checks, 66/66 client core, 9/9 build & HTTP checks, 109/109 browser regression, and 140/140 Nordic responsive & language checks. Explicitly scoped as a concept, not a live retailer deployment.',
        visualType: 'schematic-arki',
        links: [
          { label: 'GitHub Repository', href: 'https://github.com/Gek2or/ARKI', kind: 'repo' },
        ],
      },
      {
        id: 'tuuma-next',
        index: '05',
        category: 'creative',
        featured: false,
        title: 'Tuuma Next — Digital Living 3D Concept',
        subtitle: 'Independent Finnish-first housing showcase (Three.js / WebGL2)',
        status: 'Live interactive demo',
        summary:
          'A millimeter-scale shared spatial source (lib/architecture.ts) generating synchronized A3 1:50 SVG/PDF floor plans, 3D dollhouse cutaways, and real-time WebGL2 interior tours.',
        problem:
          'Static low-resolution panoramas drift out of sync with floor plans, while always-on 3D embeds hurt mobile load times and fail on non-WebGL devices.',
        solution:
          'Built a single architectural data model driving furnished/unfurnished states, Nordic/Clay/Forest palettes, and viewport-gated WebGL2 rendering that starts only near view and pauses offscreen without external HDRI fetches.',
        contribution:
          'Product direction, spatial constraints, visual QA, pruning obsolete panoramas, and deployment (14 direct commits by me + 22 AI-assisted Codex commits — transparently credited as AI-assisted engineering under human direction and QA).',
        technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Three.js (R3F / Drei)', 'WebGL2', 'Framer Motion', 'SVG/PDF Plans'],
        results:
          'Live deployed demo covering 5 building types and 3 flagship apartments (C09, E15, F20), automatic offscreen WebGL pause, and clean 2D fallback. Independent concept demo (not an official Tuuma Kodit Oy site).',
        visualType: 'image',
        image: 'projects/tuuma-3d.webp',
        imageWidth: 852,
        imageHeight: 994,
        imageAlt: 'Tuuma Next F20 two-level furnished 3D architectural cutaway',
        links: [
          { label: 'Open Live Demo', href: 'https://tuuma-next-concept.stasgek.chatgpt.site/', kind: 'live' },
          { label: 'GitHub Repository', href: 'https://github.com/Gek2or/tuuma-next-concept', kind: 'repo' },
        ],
      },
    ],
    experiments: {
      eyebrow: 'MORE: GAMES, 3D & MOBILE PROTOTYPES',
      title: 'Creative engineering & systems experiments',
      intro: 'Hands-on projects exploring real-time rendering, state machines, spatial audio, and mobile build pipelines.',
      items: [
        {
          id: 'ascii-rain',
          title: 'ASCII//RAIN',
          tag: 'Godot 4.7 · WebGL',
          status: 'Published browser alpha (v0.19.1-alpha)',
          summary: 'Action game pairing a custom ASCII city renderer with a 3D player character, tactical combat, and spatial audio.',
          contribution: 'Sole developer: gameplay systems, custom ASCII shader/renderer, level layout, and GitHub Pages Web export.',
          technologies: ['GDScript', 'GDShader', 'Python', 'Web Export'],
          image: 'projects/ascii-rain.webp',
          imageWidth: 1000,
          imageHeight: 562,
          imageAlt: 'ASCII//RAIN in-game arrival district capture',
          links: [
            { label: 'Play in Browser', href: 'https://gek2or.github.io/ascii-rain/', kind: 'live' },
            { label: 'GitHub', href: 'https://github.com/Gek2or/ascii-rain', kind: 'repo' },
          ],
        },
        {
          id: 'donetsk-2011',
          title: 'Donetsk 2011',
          tag: 'Unreal Engine 5.8 · C++ · Blender',
          status: 'Private 3D reconstruction study',
          summary: 'Evidence-marked historical quarter reconstruction (280×660 m) combining Python GIS pipelines, editable Blender assets, and Unreal Engine 5.8.',
          contribution: 'Sole author (69 commits): GIS alignment scripts, Blender modeling, source documentation, and UE5 walkthrough.',
          technologies: ['Unreal Engine 5.8', 'C++', 'Python', 'Blender'],
          links: [],
        },
        {
          id: 'cargo-kingdom',
          title: 'Cargo Kingdom',
          tag: 'Godot 4.7 · Android',
          status: 'Private mobile game (v27 · 182 commits)',
          summary: 'Logistics-themed mobile puzzle campaign featuring procedural van-packing scenes, automated cascade tests, and Android arm64 packaging.',
          contribution: 'Sole author (182 commits): core gameplay loop, responsive portrait UX, and automated verification checks.',
          technologies: ['GDScript', 'Python', 'JavaScript', 'Android arm64'],
          links: [],
        },
        {
          id: 'pricelayer',
          title: 'Pricelayer',
          tag: 'Kotlin · Android',
          status: 'Private utility prototype',
          summary: 'Lightweight Kotlin Android utility exploring accessibility diagnostics and private GitHub Releases APK build automation.',
          contribution: 'Sole author (18 commits): Kotlin implementation, JVM 17 target alignment, and CI release pipeline.',
          technologies: ['Kotlin', 'Android SDK', 'GitHub Actions'],
          links: [],
        },
      ],
    },
  },
  capabilitiesSection: {
    number: '02',
    eyebrow: 'ENGINEERING CAPABILITIES',
    title: 'Built for speed, clarity, and long-term maintainability.',
    intro:
      'Every capability listed here corresponds directly to verified project architectures, tests, and live deliveries rather than buzzwords.',
    pillars: [
      {
        index: '01',
        title: 'Modern Frontend & Product Interfaces',
        summary: 'React 19, Next.js 16 (App Router), TypeScript, JavaScript, HTML5, and modern CSS / Tailwind.',
        proof: 'Applied across SUOJA Hub, Muuttobotti, and Tuuma Next with clean component boundaries and multi-language state.',
        tags: ['React 19', 'Next.js', 'TypeScript', 'CSS / Tailwind'],
      },
      {
        index: '02',
        title: 'Core Web Vitals, SEO & Accessibility',
        summary: 'LCP/CLS tuning, code splitting, semantic markup, keyboard navigation, WCAG contrast, and reduced-motion support.',
        proof: 'Viewport-gated WebGL2 in Tuuma Next; self-hosted variable fonts and lazy 3D chunking in this portfolio targeting 95–100 Lighthouse scores.',
        tags: ['Core Web Vitals', 'Technical SEO', 'WCAG AA', 'LCP / CLS'],
      },
      {
        index: '03',
        title: 'Databases, APIs & Client-Side Security',
        summary: 'PostgreSQL (Neon), SQLite, Drizzle ORM, Cloudflare D1, Zod validation, RBAC auth, and Web Crypto AES-256-GCM.',
        proof: 'SUOJA Hub ships 5 SQL migrations and role-scoped REST routes; SUOJA encrypts sensitive plans completely on-device.',
        tags: ['PostgreSQL', 'REST APIs', 'Zod', 'Web Crypto'],
      },
      {
        index: '04',
        title: 'Purposeful Motion, GSAP & Three.js',
        summary: 'Restrained GSAP ScrollTrigger choreography and WebGL2 / Three.js visuals only where spatial clarity adds value.',
        proof: 'Desktop/idle-gated Three.js geometry with IntersectionObserver pausing and zero mobile payload tax.',
        tags: ['GSAP', 'Three.js', 'WebGL2', 'Reduced Motion'],
      },
      {
        index: '05',
        title: 'Automation & Disciplined AI Engineering',
        summary: 'Operational workflow automation, strict-schema AI APIs, and responsible AI coding-agent workflows (Claude Code / Codex).',
        proof: 'AI extracts structured inventory with quote verification while deterministic code owns pricing, validation, and testing.',
        tags: ['Claude Code', 'OpenAI API', 'GitHub Actions', 'QA & Evals'],
      },
    ],
    workflowTitle: 'Five-stage delivery process',
    workflow: [
      { step: '01', title: 'Map the real workflow', detail: 'Understand what the customer or team is trying to solve and where clarity breaks down.' },
      { step: '02', title: 'Lock rules & schemas', detail: 'Define data models, pricing rules, and permissions before polishing components.' },
      { step: '03', title: 'Build fast & lean', detail: 'Write modular code that loads quickly on mobile networks and stays clear to search engines.' },
      { step: '04', title: 'Automated & manual QA', detail: 'Check edge cases, 360px mobile viewports, zero console errors, keyboard access, and contrast.' },
      { step: '05', title: 'Repeatable release', detail: 'Small verifiable commits, automated checks, and transparent documentation for handover.' },
    ],
  },
  backgroundSection: {
    number: '03',
    eyebrow: 'PROFESSIONAL BACKGROUND',
    title: 'Business reality sharpens software decisions.',
    intro:
      'Running real customer operations in Finland taught me what happens when pricing is confusing, forms stall, or internal workflows break — experience I bring straight into client-facing web development.',
    timeline: [
      {
        period: '2026',
        role: 'Founder & Lead Developer (Incubator Track)',
        org: 'SUOJA · University of Helsinki / Helsinki Incubators',
        summary: 'Architected the offline-first emergency preparedness PoC and built SUOJA Hub (Next.js + PostgreSQL) to support incubator collaboration and mentor reviews.',
        highlight: 'Combines privacy-by-design, deterministic logic, and full-stack tooling.',
      },
      {
        period: '2024 – Present',
        role: 'Entrepreneur & Operations · Product Developer',
        org: 'Autochemix Oy / Muuttobotti (company founded May 2025)',
        summary: 'Business planning began in 2024; Autochemix Oy was officially founded in May 2025. Direct ownership of Finnish customer communication, offers, pricing, logistics scheduling, PRH administration, and building Muuttobotti.',
        highlight: 'Firsthand understanding of Finnish SME customer journeys and conversion blockers.',
      },
      {
        period: '2020 – 2022',
        role: 'ICT Studies (Software & Game Development)',
        org: 'Taitotalo, Finland',
        summary: 'Vocational ICT studies focused on software development, game software, practical team projects, and digital production.',
        highlight: 'Technical foundation in structured programming, debugging, and interactive media.',
      },
    ],
    advantageTitle: 'Why this matters for client-facing agency & product teams',
    advantageText:
      'I can speak directly with customers, translate operational needs into clear scopes, and build fast websites or custom applications that solve actual business bottlenecks.',
    languagesTitle: 'Working Languages',
    languagesList: [
      ['Finnish', 'Client communication, commercial offers & collaboration'],
      ['English', 'Technical specs, codebase & team workflows'],
      ['Ukrainian', 'Fluent native-level support'],
      ['Russian', 'Fluent customer & internal communication support'],
    ],
  },
  contactSection: {
    number: '04',
    eyebrow: 'CONTACT & AVAILABILITY',
    title: 'Let’s discuss your next website, app, or engineering role.',
    intro:
      'Based in Tuusula (Helsinki metropolitan area). Available for remote collaboration across Finland and on-site client visits in the capital region.',
    availabilityTitle: 'Availability',
    availabilityText:
      'Open to full-time employment, part-time collaboration, or project-based invoicing — start timing and workload arranged transparently upon confirmation.',
    emailLabel: 'Email',
    copyEmail: 'Copy email',
    copiedEmail: 'Copied to clipboard',
    phoneLabel: 'Phone',
    githubLabel: 'GitHub',
    locationLabel: 'Location',
    locationValue: 'Tuusula / Helsinki & Remote (Finland)',
    cvTitle: 'Curriculum Vitae (ATS-friendly PDF)',
    cvFiTitle: 'Download Finnish CV',
    cvFiMeta: 'Stanislav_Kosytskyy_CV_FI.pdf',
    cvEnTitle: 'Download English CV',
    cvEnMeta: 'Stanislav_Kosytskyy_CV_EN.pdf',
  },
  footer: {
    copyright: '© 2026 Stanislav Kosytskyy',
    note: 'Built with React, Vite, GSAP & Three.js — tuned for speed and accessibility.',
    backToTop: 'Back to top',
  },
}
