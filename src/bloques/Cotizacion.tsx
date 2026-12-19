import type { Bloque } from "../sdui/tipos";

type Props = Extract<Bloque, { tipo: "cotizacion" }>;

const SERVICIOS_DEFECTO = [
  "Arquitectura y desarrollo a medida",
  "Sistemas web, APIs y ERP",
  "Migración a nube / optimización",
  "Consultoría técnica / auditoría",
];

// Los nombres y valores de los campos son el contrato de `POST /api/v1/contacto` (mte-api): el formulario
// envía directo a la API sin JavaScript y la API responde 303 a la página de gracias o de error.
export function Cotizacion({ ancla, rotulo, titulo, texto, accionUrl, servicios }: Props) {
  const opciones = servicios && servicios.length > 0 ? servicios : SERVICIOS_DEFECTO;

  return (
    <section id={ancla} className="mte-cotizacion mte-contenedor">
      <div className="mte-cotizacion-cabecera">
        {rotulo && <span className="mte-rotulo">{rotulo}</span>}
        {titulo && <h2>{titulo}</h2>}
        {texto && <p>{texto}</p>}
      </div>
      <form className="mte-formulario mte-acrilico" method="post" action={accionUrl ?? "https://api.bymte.com/api/v1/contacto"}>
        <input type="hidden" name="tipo" value="cotizacion" />
        <input type="hidden" name="origen" value="landing" />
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
            <input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="nombre@empresa.com" />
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
            <select name="plazo" defaultValue="1-3m">
              <option value="urgente">Urgente (menos de 1 mes)</option>
              <option value="1-3m">1 a 3 meses</option>
              <option value="3-6m">3 a 6 meses</option>
              <option value="sin-fecha">Aún sin fecha</option>
            </select>
          </label>
          <label className="mte-campo">
            <span>Presupuesto aproximado (USD)</span>
            <select name="presupuesto" defaultValue="no-se">
              <option value="no-se">Aún no lo sé</option>
              <option value="<1k">Menos de 1 000</option>
              <option value="1k-5k">1 000 a 5 000</option>
              <option value="5k-15k">5 000 a 15 000</option>
              <option value="15k-50k">15 000 a 50 000</option>
              <option value=">50k">Más de 50 000</option>
            </select>
          </label>
        </div>
        <label className="mte-campo">
          <span>Cuéntanos qué necesitas resolver</span>
          <textarea
            name="mensaje"
            rows={4}
            required
            minLength={10}
            maxLength={5000}
            placeholder="Contexto del proyecto, objetivo principal y cualquier restricción técnica o de tiempo."
          />
        </label>
        <label className="mte-campo-casilla">
          <input type="checkbox" name="consentimiento" value="true" required />
          <span>Acepto que bymte use estos datos solo para responder a mi solicitud (Ley 29733).</span>
        </label>
        <div className="mte-acciones">
          <button type="submit" className="mte-boton">Enviar solicitud</button>
          <a className="mte-boton" data-estilo="secundario" href="mailto:contacto@bymte.com">
            Escribir directo por correo
          </a>
        </div>
      </form>
    </section>
  );
}
