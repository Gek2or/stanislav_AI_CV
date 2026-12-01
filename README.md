# Stanislav Kosytskyy — Portfolio

**[Live Portfolio](https://gek2or.github.io/stanislav_AI_CV/)** · **[GitHub](https://github.com/Gek2or)**

A Nordic digital-agency style React/Vite portfolio presenting verified frontend, full-stack, offline-first product, 3D WebGL2, and business automation engineering work in **Finnish**, **English**, **Ukrainian**, and **Russian**.

## Selected Case Studies

1. **SUOJA** *(private repository — University of Helsinki / Helsinki Incubators environment)* — Offline-first civilian emergency preparedness PoC (PWA + Android WebView, deterministic local preparedness engine, AES-256-GCM Web Crypto vault).
2. **SUOJA Hub** *(private repository)* — Internal Next.js 16 + PostgreSQL (Neon) / SQLite collaboration portal with RBAC, 5 SQL migrations, invite tokens, review workflows, and audit logs.
3. **[Muuttobotti](https://github.com/Gek2or/muuttobotti-finland)** — Multilingual commercial moving platform (Next.js, TypeScript, Drizzle ORM, Cloudflare Workers/D1, deterministic pricing, bounded OpenAI Responses inventory parser, 28 passing API tests).
4. **[ARKI](https://github.com/Gek2or/ARKI)** — Nordic 2.0 Result Hub concept unifying weekly meals, smart shopping baskets, promotions, and trip cost recalculation.
5. **[Tuuma Next](https://github.com/Gek2or/tuuma-next-concept)** · **[Live Demo](https://tuuma-next-concept.stasgek.chatgpt.site/)** — Millimeter-scale Finnish-first housing showcase driving 2D A3 plans, 3D cutaways, and viewport-gated Three.js/WebGL2 interior tours.

## Engineering & Performance Choices

- **Self-hosted typography:** `@fontsource-variable/manrope`, `@fontsource-variable/inter`, and `@fontsource/ibm-plex-mono` (no third-party font blocking).
- **Performance-gated 3D:** Three.js `SpatialCanvas` dynamically imports on desktop (`>= 768px`) during browser idle time, pauses via `IntersectionObserver`, and respects `prefers-reduced-motion`.
- **GSAP ScrollTrigger:** Understated motion wrapped in `gsap.matchMedia()` for reduced-motion accessibility.
- **ATS-friendly CVs:** Downloadable Finnish and English CVs in `public/`.

## Local Development & Build

```bash
npm install
npm run dev
npm run build
npm run preview
```

Pushing to `main` builds and deploys `dist/` via `.github/workflows/deploy.yml`.
