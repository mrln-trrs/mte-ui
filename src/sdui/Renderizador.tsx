import type { Bloque } from "./tipos";
import { Cifras } from "../bloques/Cifras";
import { Cotizacion } from "../bloques/Cotizacion";
import { Imagen } from "../bloques/Imagen";
import { Portada } from "../bloques/Portada";
import { Preguntas } from "../bloques/Preguntas";
import { Proceso } from "../bloques/Proceso";
import { Tarjetas } from "../bloques/Tarjetas";
import { Zonas } from "../bloques/Zonas";

export function Renderizador({ bloques }: { bloques: Bloque[] }) {
  return (
    <>
      {bloques.map((b, i) => (
        <BloqueItem key={b.id ?? `${b.tipo}-${i}`} bloque={b} />
      ))}
    </>
  );
}

function BloqueItem({ bloque }: { bloque: Bloque }) {
  switch (bloque.tipo) {
    case "portada":
      return <Portada {...bloque} />;
    case "tarjetas":
      return <Tarjetas {...bloque} />;
    case "cifras":
      return <Cifras {...bloque} />;
    case "proceso":
      return <Proceso {...bloque} />;
    case "preguntas":
      return <Preguntas {...bloque} />;
    case "zonas":
      return <Zonas {...bloque} />;
    case "cotizacion":
      return <Cotizacion {...bloque} />;
    case "imagen":
      return <Imagen {...bloque} />;
    case "texto": {
      const parrafos = bloque.parrafos ?? (bloque.texto ? bloque.texto.split(/\n{2,}/) : []);
      return (
        <div id={bloque.ancla} className="mte-texto mte-contenedor" data-variante={bloque.variante ?? "normal"}>
          {parrafos.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      );
    }
    case "seccion":
      return (
        <section
          id={bloque.ancla}
          className="mte-seccion mte-contenedor"
          data-fondo={bloque.fondo}
          data-ancho={bloque.ancho}
        >
          {bloque.rotulo && <span className="mte-rotulo">{bloque.rotulo}</span>}
          {bloque.titulo && <h2>{bloque.titulo}</h2>}
          {bloque.texto && <p>{bloque.texto}</p>}
          {bloque.bloques && <Renderizador bloques={bloque.bloques} />}
        </section>
      );
    case "llamado": {
      const botones = bloque.acciones && bloque.acciones.length > 0
        ? bloque.acciones.slice(0, 2)
        : bloque.accion
          ? [bloque.accion]
          : [];
      return (
        <aside id={bloque.ancla} className="mte-llamado mte-contenedor" data-variante={bloque.variante ?? "banda"}>
          <div className="mte-llamado-cuerpo">
            {bloque.titulo && <h2>{bloque.titulo}</h2>}
            {bloque.texto && <p>{bloque.texto}</p>}
          </div>
          {botones.length > 0 && (
            <div className="mte-acciones">
              {botones.map((a, idx) => (
                <a
                  key={`${a.url}-${idx}`}
                  className="mte-boton"
                  data-estilo={a.estilo === "secundario" || idx > 0 ? "secundario" : undefined}
                  href={a.url}
                >
                  {a.texto}
                </a>
              ))}
            </div>
          )}
        </aside>
      );
    }
    default:
      return null;
  }
}
