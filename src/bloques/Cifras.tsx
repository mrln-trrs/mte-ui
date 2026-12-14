import type { Bloque } from "../sdui/tipos";

type Props = Extract<Bloque, { tipo: "cifras" }>;

export function Cifras({ ancla, rotulo, titulo, items }: Props) {
  return (
    <section id={ancla} className="mte-cifras mte-contenedor">
      {rotulo && <span className="mte-rotulo">{rotulo}</span>}
      {titulo && <h2>{titulo}</h2>}
      <dl className="mte-cifras-lista">
        {items.slice(0, 6).map((item, i) => (
          <div key={`${item.etiqueta}-${i}`} className="mte-cifra">
            <dt>{item.etiqueta}</dt>
            <dd>{item.valor}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
