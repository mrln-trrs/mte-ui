/** Monograma MTE (kit de marca del portafolio). SVG en línea: cero descargas, toma el color del texto. */
const TRAZOS = {
  editorial:
    "M 80 80 H 920 V 240 H 880 C 880 195, 845 145, 755 145 H 560 V 470 H 745 C 775 470, 795 435, 805 385 H 845 V 615 H 805 C 795 565, 775 530, 745 530 H 560 V 855 H 755 C 845 855, 880 805, 880 760 H 920 V 920 H 80 V 855 L 440 500 L 80 145 Z M 190 145 H 440 V 395 Z M 190 855 L 440 605 V 855 Z",
  geometrico:
    "M 80 80 H 920 V 240 H 855 V 145 H 560 V 465 H 760 V 390 H 825 V 610 H 760 V 535 H 560 V 855 H 855 V 760 H 920 V 920 H 80 V 855 L 440 500 L 80 145 Z M 195 145 H 440 V 390 Z M 195 855 L 440 610 V 855 Z",
} as const;

export interface LogoProps {
  variante?: keyof typeof TRAZOS;
  tamano?: number | string;
  /** Texto accesible; sin él el logo es decorativo (aria-hidden). */
  titulo?: string;
  className?: string;
}

export function Logo({ variante = "editorial", tamano = 28, titulo, className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 1000 1000"
      width={tamano}
      height={tamano}
      fill="currentColor"
      fillRule="evenodd"
      className={className}
      role={titulo ? "img" : undefined}
      aria-hidden={titulo ? undefined : true}
      aria-label={titulo}
    >
      <path d={TRAZOS[variante]} />
    </svg>
  );
}
