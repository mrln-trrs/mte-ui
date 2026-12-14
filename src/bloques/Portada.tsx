import type { Bloque } from "../sdui/tipos";

type Props = Extract<Bloque, { tipo: "portada" }>;

export function Portada({ ancla, variante, rotulo, titulo, subtitulo, bajada, accion, acciones, imagen }: Props) {
  const texto = bajada ?? subtitulo;
  const botones = acciones && acciones.length > 0 ? acciones.slice(0, 2) : accion ? [accion] : [];

  return (
    <header id={ancla} className="mte-portada mte-contenedor" data-variante={variante ?? "display"}>
      <div className="mte-portada-cuerpo">
        {rotulo && <span className="mte-rotulo">{rotulo}</span>}
        <h1>{titulo}</h1>
        {texto && <p>{texto}</p>}
        {botones.length > 0 && (
          <div className="mte-acciones">
            {botones.map((b, i) => (
              <a
                key={`${b.url}-${i}`}
                className="mte-boton"
                data-estilo={b.estilo === "secundario" || i > 0 ? "secundario" : undefined}
                href={b.url}
              >
                {b.texto}
              </a>
            ))}
          </div>
        )}
      </div>
      {imagen && (
        <figure className="mte-portada-media">
          <img
            src={imagen.url}
            alt={imagen.alt}
            width={imagen.ancho}
            height={imagen.alto}
            fetchPriority="high"
            decoding="async"
          />
        </figure>
      )}
    </header>
  );
}
