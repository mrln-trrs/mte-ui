import type { Bloque } from "../sdui/tipos";

type Props = Extract<Bloque, { tipo: "proceso" }>;

export function Proceso({ ancla, rotulo, titulo, pasos }: Props) {
  return (
    <section id={ancla} className="mte-proceso mte-contenedor">
      {rotulo && <span className="mte-rotulo">{rotulo}</span>}
      {titulo && <h2>{titulo}</h2>}
      <ol className="mte-proceso-lista">
        {pasos.map((paso, i) => (
          <li key={`${paso.titulo}-${i}`}>
            <span className="mte-rotulo mte-proceso-num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{paso.titulo}</h3>
            <p>{paso.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
