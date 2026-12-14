import type { Bloque } from "../sdui/tipos";

type Props = Extract<Bloque, { tipo: "tarjetas" }>;

export function Tarjetas({ titulo, items }: Props) {
  return (
    <section className="mte-tarjetas mte-contenedor">
      {titulo && <h2>{titulo}</h2>}
      <ul>
        {items.map((t) => (
          <li key={t.titulo}>
            {t.imagen && <img src={t.imagen} alt="" loading="lazy" decoding="async" />}
            <h3>{t.url ? <a href={t.url}>{t.titulo}</a> : t.titulo}</h3>
            {t.texto && <p>{t.texto}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
