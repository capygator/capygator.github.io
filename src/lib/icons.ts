/**
 * Linien-Icons von capygator.com: Raster 24 × 24, Strich 1,5, runde Enden.
 * Farbe kommt über currentColor; Flächen nur als leichte Tönung.
 */
const tint = 'fill="currentColor" fill-opacity=".14"';

export const strokeAttrs = {
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 1.5,
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
} as const;

export const iconAttrs = {
  viewBox: "0 0 24 24",
  "aria-hidden": "true",
  ...strokeAttrs,
} as const;

export const icons: Record<string, string> = {
  pipe: `<path d="M2.5 12H10M7.5 9.5 10 12l-2.5 2.5"/><ellipse cx="17" cy="6.5" rx="4.5" ry="1.75" ${tint}/><path d="M12.5 6.5v11c0 .97 2 1.75 4.5 1.75s4.5-.78 4.5-1.75v-11"/><path d="M12.5 12c0 .97 2 1.75 4.5 1.75s4.5-.78 4.5-1.75"/>`,
  lake: `<path d="M12 3 3 7.5l9 4.5 9-4.5z" ${tint}/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>`,
  model: `<rect x="9" y="9" width="6" height="6" rx="1.5" ${tint}/><rect x="2.5" y="2.5" width="5" height="4" rx="1"/><rect x="16.5" y="2.5" width="5" height="4" rx="1"/><rect x="2.5" y="17.5" width="5" height="4" rx="1"/><rect x="16.5" y="17.5" width="5" height="4" rx="1"/><path d="M7.5 6.5 9 9M16.5 6.5 15 9M7.5 17.5 9 15M16.5 17.5 15 15"/>`,
  report: `<rect x="3" y="3.5" width="18" height="17" rx="2.5" ${tint}/><path d="M7.5 17v-2.5M11 17v-4.5M14.5 17v-3.5"/><path d="m7 10 3.5-2.5 3 1.5L18 6"/>`,
  test: `<circle cx="12" cy="12" r="8.5" ${tint}/><path d="m8.5 12.2 2.4 2.4 4.6-5.1"/>`,
  ops: `<rect x="2.5" y="4" width="19" height="13" rx="2" ${tint}/><path d="M9 21h6M12 17v4"/><path d="M5.5 11h3l1.5-3 3 6 1.5-3h4"/>`,
  guard: `<path d="M12 3 5 5.8v5.4c0 4.3 2.9 7.9 7 9.3 4.1-1.4 7-5 7-9.3V5.8z" ${tint}/><path d="m9 12 2 2 4-4.3"/>`,
  db: `<ellipse cx="12" cy="5.5" rx="7" ry="2.5" ${tint}/><path d="M5 5.5v13c0 1.38 3.13 2.5 7 2.5s7-1.12 7-2.5v-13"/><path d="M5 12c0 1.38 3.13 2.5 7 2.5s7-1.12 7-2.5"/>`,
  contract: `<path d="M14 2.5H6.5A1.5 1.5 0 0 0 5 4v16a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 20V7.5z" ${tint}/><path d="M14 2.5v5h5M8.5 11h7M8.5 14h4"/><circle cx="15.5" cy="17.5" r="1.75"/>`,
  config: `<path d="M9 4.5c-1.7 0-2.5.8-2.5 2.3v2.4c0 1.3-.7 2.3-2 2.8 1.3.5 2 1.5 2 2.8v2.4c0 1.5.8 2.3 2.5 2.3M15 4.5c1.7 0 2.5.8 2.5 2.3v2.4c0 1.3.7 2.3 2 2.8-1.3.5-2 1.5-2 2.8v2.4c0 1.5-.8 2.3-2.5 2.3"/>`,
};
