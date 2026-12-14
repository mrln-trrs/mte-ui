/**
 * Contrato SDUI (server-driven UI): el backend (mte-api) manda bloques y el frontend solo los dibuja.
 * Agregar un tipo de bloque nuevo = cambiar este archivo + su componente + publicar una versión de @mte/ui.
 */
export type Bloque =
  | { tipo: "portada"; id?: string; titulo: string; subtitulo?: string; accion?: Accion }
  | { tipo: "seccion"; id?: string; titulo?: string; texto?: string; bloques?: Bloque[] }
  | { tipo: "tarjetas"; id?: string; titulo?: string; items: Tarjeta[] }
  | { tipo: "llamado"; id?: string; texto: string; accion: Accion };

export interface Accion {
  texto: string;
  url: string;
}

export interface Tarjeta {
  titulo: string;
  texto?: string;
  imagen?: string;
  url?: string;
}

export interface Pagina {
  slug: string;
  titulo: string;
  descripcion?: string;
  bloques: Bloque[];
}
