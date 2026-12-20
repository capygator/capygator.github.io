# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Befehle

```bash
npm run dev        # Dev-Server starten → localhost:4321
npm run build      # Production Build → dist/
npm run preview    # Build lokal testen
```

Deployment erfolgt automatisch via GitHub Actions bei Push auf `main` (GitHub Pages).

## Architektur

Astro 5.x Static Site mit React 19 Islands für Interaktivität. TailwindCSS 4.x via Vite-Plugin (nicht Astro-Integration).

### Projektstruktur

- `src/pages/` — Routing (Astro file-based routing, deutsche URLs)
- `src/layouts/` — BaseLayout (HTML-Shell, SEO, Fonts) + PageLayout
- `src/components/layout/` — Header, Footer
- `src/components/sections/` — Seitenabschnitte (CTABanner)
- `src/components/ui/` — UI-Komponenten (HeroSpline = Spline-Roboter auf /preise, card.tsx)
- `src/styles/global.css` — Design-System mit TailwindCSS @theme (Custom Properties für Farben, Typografie, Spacing)
- `src/lib/utils.ts` — `cn()` (clsx + twMerge) und `formatEuro()`
- `src/lib/icons.ts` — eigenes Linien-Icon-Set (24er-Raster, Strich 1,5, `currentColor`), `iconAttrs`/`strokeAttrs` für `<svg>`/`<g>`
- `public/` — Statische Assets (Logo, CNAME, favicon, robots.txt)

### Path-Aliases (tsconfig.json)

- `@/*` → `src/*`, `@components/*`, `@layouts/*`, `@styles/*`, `@lib/*`

### Schlüssel-Abhängigkeiten

- `@splinetool/react-spline` — 3D-Spline-Szenen im Hero
- `clsx` + `tailwind-merge` — Bedingte CSS-Klassen via `cn()`

### Konventionen

- Astro-Komponenten (.astro) bevorzugen, React (.tsx) NUR für Client-Interaktivität
- PascalCase für Komponenten-Dateien
- Props mit TypeScript-Interface definieren
- Keine inline-Styles — Tailwind oder global.css
- Sprache der Website: Deutsch

---

## Projektkontext

Capygator ist ein Solopreneur-Business — Company of One.
Positionierung: DER Power BI & Microsoft Fabric Experte in DACH.
Tagline: **"calm on complexity"**
Einzigartige Kombination: Fabric End-to-End + Power BI Semantic Models + Agentic AI Engineering mit Anthropic.

Das Logo zeigt ein Capybara das meditierend auf einem Alligator sitzt — die perfekte Metapher: Ruhe und Souveränität inmitten komplexer Datenlandschaften. Diese Haltung zieht sich durch die gesamte Seite.

## Tonalität

- "Ich" statt "Wir" — authentisch, keine Fake-Agentur
- Selbstbewusst und klar, nicht arrogant
- "Calm on complexity" = souverän, ruhig, kompetent
- Technisch tief aber immer mit Business-Kontext
- Der Name "Capygator" hat Charakter — die Seite darf das auch zeigen
- KEIN Berater-Bullshit: keine Buzzwords, keine Phrasen wie "innovativ", "ganzheitlich", "leidenschaftlich"

## Zielgruppe

Mittelstand DACH (50-500 MA): Entscheider (GF, CFO, Bereichsleiter) und IT-Leitung als Gatekeeper.

- Sprache für Entscheider = Business-Outcomes ("Von 3 Tagen Reporting auf 3 Stunden")
- Sprache für IT = Tech-Kompetenz und Tiefe (Semantic Models, Lakehouse, DAX)
- Region: Deutschland, Österreich, Schweiz. Seite auf Deutsch.

## Seiten & Routing

Relaunch Dezember 2026 auf Basis des Fabric-Agent-Designs. Alter Stand gesichert als Tag `v1-legacy` und Branch `legacy-site` (Rollback: Merge-Commit reverten oder `v1-legacy` deployen).

```
/ (Home, Fabric Agent)       → index.astro
/preise                      → preise.astro   (Festpreis-Produkte, Hero mit Spline-Roboter)
/kontakt                     → kontakt.astro  (Formspree-Formular)
/impressum                   → impressum.astro
/datenschutz                 → datenschutz.astro
```

Redirects (astro.config.mjs): `/fabric` → `/#plattform`, `/power-bi` → `/#faehigkeiten`, `/agentic-engineering` → `/#ablauf`.

## Startseite (index.astro)

Landingpage „Ihr Full-Stack-Agent für Fabric“. Abschnitte mit Anker-IDs (von der Navigation verlinkt): Hero mit Architektur-SVG, `#faehigkeiten`, `#ablauf` (13-Schritte-Arbeitszyklus), `#vergleich`, `#plattform` (DEV/TEST/PROD), `#datenfluss` (Medallion), `#marketplace` (Karussell), `#governance` (Leitplanken), Kontakt-Band.

Inhalte stehen als Arrays im Frontmatter und werden serverseitig gerendert. Einziges Client-JS: das Marketplace-Karussell.

## Preise

Festpreise für Analyseprodukte auf D365 F&O + Fabric (seit Dezember 2026, vorher Stundensätze). Inhalte als Arrays in `preise.astro`:

- Fit-Check 1.900 € (1–1,5 Tage, wird angerechnet) · Plattform-Starter 9.900 €
- Produkte: Sales 9.900 € · Production Volume 8.900 € · Picking Performance, Outbound Volume Performance, Order Quality je 9.900 € · Logistik-Paket 22.900 €
- Data Agent für Teams 2.900 € je Produkt · Betrieb 490 €/Monat + 690 € je Produkt · Zusatzaufwand 170 €/h
- Produkttexte nur mit Kennzahlen, die gebaut sind; allgemein formuliert, kein Kundenname
- Alle Preise netto. Schema.org `Service` mit `OfferCatalog`.

## Design-System

Tokens in `src/styles/global.css` (`@theme`). Unterseiten nutzen nur diese Variablen.

| Token                                 | Wert              | Zweck                           |
| ------------------------------------- | ----------------- | ------------------------------- |
| `--color-bg-primary`                  | #081315           | Hintergrund                     |
| `--color-bg-secondary`                | #0d1d1f           | abgesetzte Bänder (`.band.alt`) |
| `--color-bg-card`                     | #122729           | Karten                          |
| `--color-border`                      | #24413f           | Linien                          |
| `--color-text-primary` / `-secondary` | #e8f1ef / #9db3af | Text                            |
| `--color-accent`                      | #1fc7a8           | Teal-Akzent                     |
| `--color-accent-deep`                 | #0f7f6e           | dunkles Teal                    |
| `--color-cta`                         | #ff7a59           | Orange, primäre Buttons         |

- Fonts: Space Grotesk (Headlines), Inter (Text)
- Globale Klassen: `.band`, `.wrap`, `.container`, `.sec-head`, `.lead`, `.eyebrow`, `.page-hero`, `.btn`, `.btn.ghost`, `.cta`, `.grid`, `.card`
- Primärer CTA: „Gespräch vereinbaren“ → /kontakt (orange `.btn`)

## Logo

- Navigation + Footer: `public/images/web_logo-transparent.png` (freigestellt aus `web_logo.png`)
- Favicon: `public/favicon.svg`
- Schema.org-Logo: `public/images/capygator-logo.png`

## Wichtige Regeln

- ❌ KEIN Lorem Ipsum, KEINE Stockfotos
- ❌ KEIN Microsoft-Blau als Hauptfarbe
- ✅ WCAG 2.1 AA (Kontraste, Focus-States, Alt-Texte)
- ✅ Responsive geprüft auf 390px / 768px / 1440px
- ✅ Vor Push: `npm run lint && npm test && npm run build` (CI macht dasselbe)
