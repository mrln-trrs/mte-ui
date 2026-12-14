import type { Bloque } from "../sdui/tipos";

type Props = Extract<Bloque, { tipo: "tarjetas" }>;

export function Tarjetas({ ancla, variante, rotulo, titulo, columnas, items, vacio }: Props) {
  return (
    <section
      id={ancla}
      className="mte-tarjetas mte-contenedor"
      data-variante={variante}
      data-columnas={columnas ? String(columnas) : undefined}
    >
      {rotulo && <span className="mte-rotulo">{rotulo}</span>}
      {titulo && <h2>{titulo}</h2>}
      {items.length === 0 ? (
        <p className="mte-vacio">{vacio ?? "Aún no hay elementos publicados en esta sección."}</p>
      ) : (
        <ul>
          {items.map((t, i) => (
            <li key={`${t.titulo}-${i}`}>
              <span className="mte-indice" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              {t.imagen && <img src={t.imagen} alt={t.titulo} loading="lazy" decoding="async" />}
              {t.etiqueta && <span className="mte-rotulo">{t.etiqueta}</span>}
              <h3>{t.url ? <a href={t.url}>{t.titulo}</a> : t.titulo}</h3>
              {t.texto && <p>{t.texto}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
