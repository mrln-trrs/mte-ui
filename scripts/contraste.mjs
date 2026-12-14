// Verifica los pares de contraste WCAG 2.2 de ambos temas. Sale con 1 si alguno baja del umbral.
import { readFileSync } from "node:fs";

const doc = JSON.parse(readFileSync(new URL("../tokens/mte.tokens.json", import.meta.url), "utf8"));

const obtener = (ruta) => ruta.split(".").reduce((n, k) => n[k], doc).$value;
const resolver = (v) => (typeof v === "string" && v.startsWith("{") ? resolver(obtener(v.slice(1, -1))) : v);

function luminancia(oklch) {
  const [, L, C, h] = oklch.match(/oklch\(([\d.]+)%\s+([\d.]+)\s+([\d.]+)\)/).map(Number);
  const a = (C * Math.cos((h * Math.PI) / 180)), b = (C * Math.sin((h * Math.PI) / 180)), l0 = L / 100;
  const l = (l0 + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (l0 - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (l0 - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const lim = (x) => Math.min(1, Math.max(0, x));
  const r = lim(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s);
  const g = lim(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s);
  const bl = lim(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s);
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
}
const contraste = (x, y) => { const [a, b] = [luminancia(x), luminancia(y)].sort((p, q) => q - p); return (a + 0.05) / (b + 0.05); };

// [primer plano, fondo, mínimo, uso]
const PARES = [
  ["texto", "fondo", 7, "cuerpo (AAA)"], ["texto", "superficie", 7, "cuerpo en tarjeta (AAA)"],
  ["texto-suave", "fondo", 4.5, "texto secundario"], ["texto-suave", "superficie", 4.5, "secundario en tarjeta"],
  ["texto-suave", "superficie-hundida", 4.5, "secundario en zona hundida"],
  ["acento", "fondo", 4.5, "enlace"], ["acento", "superficie", 4.5, "enlace en tarjeta"],
  ["sobre-acento", "acento", 4.5, "texto sobre acento"],
  ["sobre-relleno", "relleno", 4.5, "texto de botón principal"], ["sobre-relleno", "relleno-hover", 4.5, "botón principal al pasar"],
  ["relleno", "fondo", 3, "botón principal contra el fondo (1.4.11)"],
  ["borde-control", "fondo", 3, "borde de control (1.4.11)"], ["borde-control", "superficie", 3, "borde de control en tarjeta"],
  ["estado-ok", "superficie", 4.5, "estado ok"], ["estado-aviso", "superficie", 4.5, "estado aviso"],
  ["estado-info", "superficie", 4.5, "estado info"], ["estado-error", "superficie", 4.5, "estado error"],
];

let fallos = 0;
for (const t of ["claro", "oscuro"]) {
  console.log(`\nTema ${t}`);
  for (const [pp, fo, min, uso] of PARES) {
    const r = contraste(resolver(doc.tema[t][pp].$value), resolver(doc.tema[t][fo].$value));
    const ok = r >= min;
    if (!ok) fallos++;
    console.log(`${ok ? "✔" : "✖"} ${r.toFixed(2).padStart(5)} ≥ ${min}  ${pp} / ${fo} · ${uso}`);
  }
}
console.log(fallos ? `\n${fallos} par(es) bajo el umbral` : "\nTodos los pares cumplen");
process.exit(fallos ? 1 : 0);
