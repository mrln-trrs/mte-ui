# mte-ui

Diseño y componentes compartidos de **bymte.com**: tokens CSS, bloques React y el renderizador SDUI
(el backend `mte-api` manda la página como JSON de bloques y el frontend solo la dibuja).

Lo usan `mte-landing` (Astro) y `mte-admin` (React 19 + Vite), instalado desde GitHub con versión fija:

```json
"@mte/ui": "github:mrln-trrs/mte-ui#v0.1.0"
```

```tsx
import "@mte/ui/tokens.css";
import { Renderizador, type Pagina } from "@mte/ui";
```

- Se publica como código TypeScript (sin compilar): lo compila Vite/Astro de cada app.
- Agregar un tipo de bloque: `src/sdui/tipos.ts` + su componente + etiqueta nueva (`v0.x.y`).
- Verificar: `npm install && npm run check`.
