type LogoProps = {
  className?: string;
  light?: boolean;
};

/** Wordmark tipográfico "luso ESTUDIO" (Gluten + Montserrat). */
export default function Logo({ className = "", light = false }: LogoProps) {
  return (
    <a href="#top" className={`inline-flex items-baseline gap-1.5 ${className}`}>
      <span
        className={`font-display text-2xl font-semibold leading-none ${
          light ? "text-white" : "text-negro"
        }`}
      >
        luso
      </span>
      <span
        className={`text-[11px] font-normal tracking-[0.25em] ${
          light ? "text-white/60" : "text-gris"
        }`}
      >
        ESTUDIO
      </span>
    </a>
  );
}
