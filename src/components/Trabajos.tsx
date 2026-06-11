import Reveal from "./Reveal";
import { works } from "@/data/works";

export default function Trabajos() {
  return (
    <section
      id="trabajos"
      className="mx-auto max-w-[1140px] border-t border-linea px-6 py-20 md:px-12 md:py-24"
    >
      <Reveal>
        <span className="mb-5 block text-[11px] font-semibold uppercase tracking-[0.32em] text-gris">
          Trabajos
        </span>
        <h2 className="mb-12 text-[26px] font-semibold tracking-[-0.5px] md:text-[30px]">
          Proyectos seleccionados
        </h2>
      </Reveal>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {works.map((w, i) => (
          <Reveal key={w.label} delay={i * 70}>
            <div
              className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-[3px]"
              style={{ backgroundColor: w.tint }}
            >
              <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105" />
              <div className="absolute inset-0 bg-negro/0 transition-colors duration-500 group-hover:bg-negro/[0.04]" />
              <span className="absolute bottom-4 left-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-gris transition-colors duration-300 group-hover:text-negro">
                {w.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
