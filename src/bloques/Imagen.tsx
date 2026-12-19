import type { Bloque } from "../sdui/tipos";

type Props = Extract<Bloque, { tipo: "imagen" }>;

const TAMANOS = {
  lectura: "(max-width: 48rem) 100vw, 44rem",
  hub: "(max-width: 80rem) 100vw, 76rem",
  completo: "100vw",
};

/** La API pública resuelve `medio` a `src`, `srcset` y dimensiones; sin `src` (medio privado o borrado) no se dibuja nada. */
export function Imagen({ id, ancla, src, srcset, alt, leyenda, ancho, alto, disposicion }: Props) {
  if (!src) return null;
  const visual = disposicion ?? (typeof ancho === "string" ? ancho : "hub");
  return (
    <figure id={ancla ?? id} className={visual === "completo" ? "mte-imagen" : "mte-imagen mte-contenedor"} data-ancho={visual}>
      <img
        src={src}
        srcSet={srcset || undefined}
        sizes={srcset ? TAMANOS[visual] : undefined}
        alt={alt ?? ""}
        width={typeof ancho === "number" ? ancho : undefined}
        height={alto}
        loading="lazy"
        decoding="async"
      />
      {leyenda && <figcaption>{leyenda}</figcaption>}
    </figure>
  );
}
