import type { Bloque } from "../sdui/tipos";

type Props = Extract<Bloque, { tipo: "cotizacion" }>;

const SERVICIOS_DEFECTO = [
  "Arquitectura y desarrollo a medida",
  "Sistemas web, APIs y ERP",
  "Migración a nube / optimización",
  "Consultoría técnica / auditoría",
];

export function Cotizacion({ ancla, rotulo, titulo, texto, accionUrl, servicios }: Props) {
  const opciones = servicios && servicios.length > 0 ? servicios : SERVICIOS_DEFECTO;

  return (
    <section id={ancla} className="mte-cotizacion mte-contenedor">
      <div className="mte-cotizacion-cabecera">
        {rotulo && <span className="mte-rotulo">{rotulo}</span>}
        {titulo && <h2>{titulo}</h2>}
        {texto && <p>{texto}</p>}
      </div>
      <form className="mte-formulario mte-acrilico" method="post" action={accionUrl ?? "/cotizar"}>
        <div className="mte-campo-trampa" aria-hidden="true">
          <label>
            Sitio web
            <input name="sitio_web" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div className="mte-formulario-rejilla">
          <label className="mte-campo">
            <span>Nombre o empresa</span>
            <input name="nombre" type="text" required maxLength={120} autoComplete="name" placeholder="Tu nombre o razón social" />
          </label>
          <label className="mte-campo">
            <span>Correo electrónico</span>
            <input name="correo" type="email" required maxLength={160} autoComplete="email" placeholder="nombre@empresa.com" />
          </label>
          <label className="mte-campo">
            <span>Servicio</span>
            <select name="servicio" defaultValue={opciones[0]}>
              {opciones.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="mte-campo">
            <span>Plazo estimado</span>
            <select name="plazo" defaultValue="1-3 meses">
              <option value="Inmediato (< 1 mes)">Inmediato (&lt; 1 mes)</option>
              <option value="1-3 meses">1 a 3 meses</option>
              <option value="3-6 meses">3 a 6 meses</option>
              <option value="Aún evaluando">Aún evaluando</option>
            </select>
          </label>
        </div>
        <label className="mte-campo">
          <span>Cuéntanos qué necesitas resolver</span>
          <textarea
            name="mensaje"
            rows={4}
            required
            maxLength={2000}
            placeholder="Contexto del proyecto, objetivo principal y cualquier restricción técnica o de tiempo."
          />
        </label>
        <div className="mte-acciones">
          <button type="submit" className="mte-boton">Enviar solicitud</button>
          <a className="mte-boton" data-estilo="secundario" href="mailto:marlon.torres@bymte.com">
            Escribir directo por correo
          </a>
        </div>
      </form>
    </section>
  );
}
