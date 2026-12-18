# Capygator Website

Solopreneur-Website für **Capygator** — Power BI, Microsoft Fabric und Agentic Engineering für den DACH-Mittelstand.

Tagline: **calm on complexity**.

Live: [capygator.com](https://capygator.com)

## Stack

- **Astro 5.x** — Static Site Generation, file-based Routing
- **React 19** — nur Islands (Interaktivität)
- **TailwindCSS 4.x** — via Vite-Plugin, Design-System in `src/styles/global.css`
- **@splinetool/react-spline** — 3D-Roboter auf `/preise`
- **@fontsource** — Schriften selbst gehostet (kein Abruf bei Google)
- **TypeScript** — durchgängig

## Befehle

```bash
npm install        # Deps installieren
npm run dev        # Dev-Server → http://localhost:4321
npm run build      # Production-Build → dist/
npm run preview    # Build lokal testen
npm run lint       # ESLint
npm run format     # Prettier
npm run test       # Vitest
```

## Seiten

| Pfad                         | Datei           | Inhalt                                                  |
| ---------------------------- | --------------- | ------------------------------------------------------- |
| `/`                          | `index.astro`   | Landingpage „Full-Stack-Agent für Fabric“               |
| `/preise`                    | `preise.astro`  | Pakete Sprint / Projekt / Partnerschaft, Spline-Roboter |
| `/kontakt`                   | `kontakt.astro` | Formular (Formspree)                                    |
| `/impressum`, `/datenschutz` |                 | Rechtliches, nicht in der Sitemap                       |
| `404`                        | `404.astro`     | Fehlerseite, `noindex`                                  |

Alte Leistungsseiten leiten auf Abschnitte der Startseite um (`astro.config.mjs`):
`/fabric` → `/#plattform`, `/power-bi` → `/#faehigkeiten`, `/agentic-engineering` → `/#ablauf`.

## Struktur

```
src/
├── pages/           # Astro file-based routing (deutsche URLs)
├── layouts/         # BaseLayout, PageLayout
├── components/
│   ├── layout/      # Header, Footer
│   ├── sections/    # CTABanner
│   └── ui/          # PricingCard, HeroSpline, ...
├── styles/global.css   # Design-Tokens (@theme)
└── lib/utils.ts     # cn(), formatEuro()

public/images/       # statische Assets
```

## Design-System

- **Farben**: dunkles Petrol (`#081315`), Teal-Akzent (`#1fc7a8`), Orange für primäre Buttons (`#ff7a59`)
- **Fonts**: Space Grotesk (Display), Inter (Body) — selbst gehostet
- **Breakpoints**: sm/md/lg/xl (Mobile-first)

Details in `CLAUDE.md`.

## Deployment

GitHub Pages via Actions bei Push auf `main`. Custom Domain via `public/CNAME`.

- Änderungen nur per Pull Request, kein direkter Push auf `main`.
- CI führt `lint`, `test` und `build` aus; lokal vorher dasselbe.
- Sitemap: `lastmod` je Seite aus `git log`, deshalb checkt der Workflow die volle Historie aus (`fetch-depth: 0`).
- Rollback: Tag `v1-legacy` / Branch `legacy-site` (Stand vor dem Relaunch Dezember 2026).

## Konventionen

- **`.astro`** bevorzugt, **`.tsx`** nur für Client-Interaktivität
- **Deutsch** überall (Content + Alt-Texte)
- **"Ich"** statt "Wir" — Solopreneur, keine Fake-Agentur
- Kein Berater-Bullshit, keine Buzzwords
- Lighthouse Score > 90, WCAG 2.1 AA, < 2s auf 3G

## Lizenz

Proprietär — © Capygator.
