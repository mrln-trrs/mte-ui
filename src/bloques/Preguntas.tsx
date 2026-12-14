import type { Bloque } from "../sdui/tipos";

type Props = Extract<Bloque, { tipo: "preguntas" }>;

export function Preguntas({ ancla, rotulo, titulo, items }: Props) {
  return (
    <section id={ancla} className="mte-preguntas mte-contenedor">
      {rotulo && <span className="mte-rotulo">{rotulo}</span>}
      {titulo && <h2>{titulo}</h2>}
      <div className="mte-preguntas-lista">
        {items.map((item, i) => (
          <details key={`${item.pregunta}-${i}`} className="mte-pregunta">
            <summary>{item.pregunta}</summary>
            <p>{item.respuesta}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
