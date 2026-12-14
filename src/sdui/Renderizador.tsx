import type { Bloque } from "./tipos";
import { Portada } from "../bloques/Portada";
import { Tarjetas } from "../bloques/Tarjetas";

/** Dibuja la lista de bloques que manda el backend. Un tipo desconocido se omite (no rompe la página). */
export function Renderizador({ bloques }: { bloques: Bloque[] }) {
  return <>{bloques.map((b, i) => <BloqueUnico key={b.id ?? i} bloque={b} />)}</>;
}

function BloqueUnico({ bloque }: { bloque: Bloque }) {
  switch (bloque.tipo) {
    case "portada":
      return <Portada {...bloque} />;
    case "tarjetas":
      return <Tarjetas {...bloque} />;
    case "seccion":
      return (
        <section className="mte-seccion mte-contenedor">
          {bloque.titulo && <h2>{bloque.titulo}</h2>}
          {bloque.texto && <p>{bloque.texto}</p>}
          {bloque.bloques && <Renderizador bloques={bloque.bloques} />}
        </section>
      );
    case "llamado":
      return (
        <aside className="mte-llamado mte-contenedor">
          <p>{bloque.texto}</p>
          <a className="mte-boton" href={bloque.accion.url}>
            {bloque.accion.texto}
          </a>
        </aside>
      );
    default:
      return null;
  }
}
