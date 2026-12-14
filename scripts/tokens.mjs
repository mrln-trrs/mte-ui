// Genera src/tokens.css desde tokens/mte.tokens.json (W3C DTCG). Sin dependencias.
import { readFileSync, writeFileSync } from "node:fs";

const raiz = new URL("../", import.meta.url);
const doc = JSON.parse(readFileSync(new URL("tokens/mte.tokens.json", raiz), "utf8"));

const nombre = (ruta) => "--mte-" + ruta.replace(/^color\./, "").replace(/^tema\.(claro|oscuro)\./, "").replace(/^componente\./, "").replaceAll(".", "-");
const ref = (v) => typeof v === "string" ? v.replace(/\{([^}]+)\}/g, (_, r) => `var(${nombre(r)})`) : String(v);

function hojas(nodo, ruta = []) {
  if (nodo && typeof nodo === "object" && "$value" in nodo) return [[ruta.join("."), nodo.$value]];
  return Object.entries(nodo).filter(([k]) => !k.startsWith("$")).flatMap(([k, v]) => hojas(v, [...ruta, k]));
}
const decl = (pares) => pares.map(([r, v]) => `  ${nombre(r)}: ${ref(v)};`).join("\n");

const { tema, componente, ...primitivos } = doc;
const claro = hojas(tema.claro, ["tema", "claro"]);
const oscuro = hojas(tema.oscuro, ["tema", "oscuro"]);

const css = `/* Generado por scripts/tokens.mjs desde tokens/mte.tokens.json: no editar a mano. */
/* Nivel 1 · primitivos */
:root {
${decl(hojas(primitivos))}
}
/* Nivel 2 · semánticos (claro por defecto; oscuro por preferencia del sistema o data-tema) */
:root, [data-tema="claro"] {
  color-scheme: light;
${decl(claro)}
}
[data-tema="oscuro"] {
  color-scheme: dark;
${decl(oscuro)}
}
@media (prefers-color-scheme: dark) {
  :root:not([data-tema="claro"]) {
    color-scheme: dark;
${decl(oscuro).replaceAll("\n  ", "\n    ").replace(/^  /, "    ")}
  }
}
/* Nivel 3 · componentes */
:root {
${decl(hojas(componente, ["componente"]))}
}
`;
writeFileSync(new URL("src/tokens.css", raiz), css);
console.log("src/tokens.css generado");
