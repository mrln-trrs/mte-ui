/**
 * Contrato SDUI v1 (server-driven UI): el backend (mte-api) manda bloques y el frontend solo los dibuja.
 * Mantiene compatibilidad hacia atrás con el formato mínimo de F0 (`subtitulo`, `accion`).
 */

export interface Accion {
  texto: string;
  url: string;
  estilo?: "principal" | "secundario";
}

export interface ImagenBloque {
  url: string;
  alt: string;
  ancho?: number;
  alto?: number;
}

export interface Tarjeta {
  titulo: string;
  texto?: string;
  etiqueta?: string;
  imagen?: string;
  url?: string;
}

export interface CifraItem {
  valor: string;
  etiqueta: string;
}

export interface PreguntaItem {
  pregunta: string;
  respuesta: string;
}

export interface PasoProceso {
  titulo: string;
  texto: string;
}

export interface ZonaResumen {
  slug: string;
  nombre: string;
  descripcion?: string;
  etiqueta?: string;
  url?: string;
}

export interface GrupoZonas {
  ambito: "consultora" | "autor";
  titulo: string;
  descripcion?: string;
  zonas: ZonaResumen[];
}

export type Bloque =
  | {
      tipo: "portada";
      id?: string;
      ancla?: string;
      variante?: "dividida" | "display" | "centrada" | "reticula";
      rotulo?: string;
      titulo: string;
      subtitulo?: string;
      bajada?: string;
      accion?: Accion;
      acciones?: Accion[];
      imagen?: ImagenBloque;
    }
  | {
      tipo: "seccion";
      id?: string;
      ancla?: string;
      rotulo?: string;
      titulo?: string;
      texto?: string;
      fondo?: "normal" | "suave";
      ancho?: "hub" | "lectura";
      bloques?: Bloque[];
    }
  | {
      tipo: "imagen";
      id?: string;
      ancla?: string;
      /** UUID del archivo en la biblioteca de medios. */
      medio: string;
      alt?: string;
      leyenda?: string;
      /** Al editar, el ancho visual; en la API pública, los píxeles del original (el visual pasa a `disposicion`). */
      ancho?: "lectura" | "hub" | "completo" | number;
      disposicion?: "lectura" | "hub" | "completo";
      src?: string;
      srcset?: string;
      alto?: number;
    }
  | {
      tipo: "texto";
      id?: string;
      ancla?: string;
      variante?: "normal" | "destacado";
      texto?: string;
      parrafos?: string[];
    }
  | {
      tipo: "tarjetas";
      id?: string;
      ancla?: string;
      variante?: "proyecto" | "articulo" | "servicio" | "demo";
      rotulo?: string;
      titulo?: string;
      columnas?: 2 | 3;
      items: Tarjeta[];
      vacio?: string;
    }
  | {
      tipo: "cifras";
      id?: string;
      ancla?: string;
      rotulo?: string;
      titulo?: string;
      items: CifraItem[];
    }
  | {
      tipo: "llamado";
      id?: string;
      ancla?: string;
      variante?: "banda" | "tarjeta";
      titulo?: string;
      texto?: string;
      accion?: Accion;
      acciones?: Accion[];
    }
  | {
      tipo: "preguntas";
      id?: string;
      ancla?: string;
      rotulo?: string;
      titulo?: string;
      items: PreguntaItem[];
    }
  | {
      tipo: "zonas";
      id?: string;
      ancla?: string;
      variante?: "reticula" | "lista";
      rotulo?: string;
      titulo?: string;
      descripcion?: string;
      grupos: GrupoZonas[];
    }
  | {
      tipo: "proceso";
      id?: string;
      ancla?: string;
      rotulo?: string;
      titulo?: string;
      pasos: PasoProceso[];
    }
  | {
      tipo: "cotizacion";
      id?: string;
      ancla?: string;
      rotulo?: string;
      titulo?: string;
      texto?: string;
      accionUrl?: string;
      servicios?: string[];
    };

export interface Miga {
  texto: string;
  url?: string;
}

export interface SeoPagina {
  canonica?: string;
  alternos?: { es?: string; en?: string };
  imagen_og?: string;
  noindex?: boolean;
}

export interface Pagina {
  esquema?: number;
  slug: string;
  idioma?: "es" | "en";
  arquetipo?: "landing" | "articulo" | "vitrina" | "demo" | "legal";
  ambito?: "consultora" | "autor";
  titulo: string;
  descripcion?: string;
  seo?: SeoPagina;
  migas?: Miga[];
  actualizado?: string;
  bloques: Bloque[];
}
