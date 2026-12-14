import type { Bloque } from "../sdui/tipos";

type Props = Extract<Bloque, { tipo: "portada" }>;

export function Portada({ titulo, subtitulo, accion }: Props) {
  return (
    <header className="mte-portada">
      <h1>{titulo}</h1>
      {subtitulo && <p>{subtitulo}</p>}
      {accion && (
        <a className="mte-boton" href={accion.url}>
          {accion.texto}
        </a>
      )}
    </header>
  );
}
