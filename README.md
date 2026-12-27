# mte-ui

> **Papel:** única identidad visual de bymte. Un color, una fuente o un bloque compartido se cambia aquí, no en cada app.

Diseño y componentes compartidos de **bymte.com**: tokens CSS, bloques React y el renderizador SDUI
(el backend `mte-api` manda la página como JSON de bloques y el frontend solo la dibuja).

Lo usan `mte-landing` (Astro) y `mte-admin` (React 19 + Vite), instalado desde GitHub con versión fija:

```json
"@mte/ui": "github:mrln-trrs/mte-ui#v0.7.0"
```

```tsx
import "@mte/ui/estilos.css"; // tokens, fuentes, base, acrílico y bloques
import { Renderizador, type Pagina } from "@mte/ui";
```

- Se publica como código TypeScript (sin compilar): lo compila Vite/Astro de cada app.
- Agregar un tipo de bloque: `src/sdui/tipos.ts` + su componente + etiqueta nueva (`v0.x.y`).
- Verificar: `npm install && npm run check` (tipos + contraste WCAG; sale con 1 si algo falla).

## Tokens

- Fuente de verdad: `tokens/mte.tokens.json` (W3C DTCG). `npm run tokens` genera `src/tokens.css`
  (no se edita a mano) en tres niveles: primitivos (`--mte-granate-600`), semánticos (`--mte-acento`) y
  de componente (`--mte-boton-alto`).
- Tema: claro por defecto, oscuro por preferencia del sistema o forzado con `data-tema="oscuro|claro"`.
- `npm run contraste` comprueba cada par texto/fondo en ambos temas: cuerpo ≥ 7:1 (AAA), resto ≥ 4.5:1,
  bordes de control ≥ 3:1.

## Identidad

Granate con estilo acrílico sobrio: fondo con dos resplandores tenues y grano fino; `.mte-acrilico`
(desenfoque, saturación, grano y filo de luz) solo para cabecera, menús, diálogos y tarjetas del hub,
nunca para el cuerpo de lectura. Con `prefers-reduced-transparency` o sin `backdrop-filter`, superficie
opaca. Tipografía: Newsreader (títulos y lectura), fuente del sistema (interfaz), Geist Mono (rótulos y
código), autoalojadas.
