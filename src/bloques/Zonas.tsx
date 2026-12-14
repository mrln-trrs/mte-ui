import type { Bloque } from "../sdui/tipos";

type Props = Extract<Bloque, { tipo: "zonas" }>;

export function Zonas({ ancla, variante, rotulo, titulo, descripcion, grupos }: Props) {
  return (
    <section id={ancla} className="mte-zonas mte-contenedor" data-variante={variante ?? "reticula"}>
      {rotulo && <span className="mte-rotulo">{rotulo}</span>}
      {titulo && <h2>{titulo}</h2>}
      {descripcion && <p className="mte-zonas-intro">{descripcion}</p>}
      <div className="mte-zonas-grupos">
        {grupos.map((grupo) => (
          <div key={grupo.ambito} className="mte-zonas-grupo">
            <div className="mte-zonas-cabecera">
              <span className="mte-rotulo">{grupo.ambito === "consultora" ? "BYMTE" : "MARLON TORRES"}</span>
              <h3>{grupo.titulo}</h3>
              {grupo.descripcion && <p>{grupo.descripcion}</p>}
            </div>
            <ul className="mte-zonas-lista">
              {grupo.zonas.map((z) => (
                <li key={z.slug} className="mte-zona-tarjeta mte-acrilico">
                  {z.etiqueta && <span className="mte-rotulo">{z.etiqueta}</span>}
                  <h4>
                    <a href={z.url ?? `/${z.slug}`}>{z.nombre}</a>
                  </h4>
                  {z.descripcion && <p>{z.descripcion}</p>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
