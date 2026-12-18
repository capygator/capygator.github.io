import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import { execFileSync } from "node:child_process";

// Gemeinsame Bausteine: Änderungen daran gelten für jede Seite
const SHARED = [
  "src/layouts/BaseLayout.astro",
  "src/layouts/PageLayout.astro",
  "src/components/layout/Header.astro",
  "src/components/layout/Footer.astro",
  "src/styles/global.css",
];

// Quelldateien je Sitemap-Pfad
const SOURCES = {
  "/": ["src/pages/index.astro"],
  "/preise/": [
    "src/pages/preise.astro",
    "src/components/ui/PricingCard.astro",
    "src/components/ui/HeroSpline.tsx",
    "src/components/sections/CTABanner.astro",
  ],
  "/kontakt/": ["src/pages/kontakt.astro"],
};

/** Datum des letzten Commits, der eine der Dateien betrifft; undefined, wenn git nichts liefert */
function lastCommitDate(files) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], {
      encoding: "utf8",
    }).trim();
    return out ? new Date(out).toISOString() : undefined;
  } catch {
    return undefined;
  }
}

export default defineConfig({
  site: "https://capygator.com",
  // Alte Leistungsseiten (bis v1-legacy) → Abschnitte der neuen Startseite
  redirects: {
    "/fabric": "/#plattform",
    "/power-bi": "/#faehigkeiten",
    "/agentic-engineering": "/#ablauf",
  },
  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        !page.includes("/404") &&
        !page.includes("/impressum") &&
        !page.includes("/datenschutz") &&
        !page.includes("/fabric") &&
        !page.includes("/power-bi") &&
        !page.includes("/agentic-engineering"),
      changefreq: "weekly",
      priority: 0.7,
      serialize(item) {
        const path = new URL(item.url).pathname;
        const files = SOURCES[path];
        const lastmod = files ? lastCommitDate([...files, ...SHARED]) : undefined;
        if (lastmod) item = { ...item, lastmod };
        else delete item.lastmod;
        if (item.url === "https://capygator.com/") {
          return { ...item, priority: 1.0, changefreq: "weekly" };
        }
        if (item.url.includes("/preise") || item.url.includes("/kontakt")) {
          return { ...item, priority: 0.8, changefreq: "monthly" };
        }
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  output: "static",
  image: {
    // Sharp als Image-Service für optimierte Build-Zeit-Konvertierung (WebP/AVIF)
    service: {
      entrypoint: "astro/assets/services/sharp",
    },
  },
});
