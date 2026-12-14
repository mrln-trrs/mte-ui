/**
 * Fondo ambiental del portafolio: orbes de color que se desplazan muy lento.
 * Rendimiento: solo `transform` (compositor), capa con `contain: strict`, sin `filter: blur`;
 * se detiene con «reducir movimiento». Va una sola vez por página, detrás de todo.
 */
export function FondoAmbiente({ variante = "portada" }: { variante?: "portada" | "lectura" | "panel" }) {
  return (
    <div className="mte-ambiente" data-variante={variante} aria-hidden="true">
      <div className="mte-orbe mte-orbe-1" />
      <div className="mte-orbe mte-orbe-2" />
      {variante === "portada" && <div className="mte-orbe mte-orbe-3" />}
    </div>
  );
}
