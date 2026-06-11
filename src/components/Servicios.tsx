import Reveal from "./Reveal";
import { services } from "@/data/services";

export default function Servicios() {
  return (
    <section
      id="servicios"
      className="mx-auto max-w-[1140px] border-t border-linea px-6 py-20 md:px-12 md:py-24"
    >
      <Reveal>
        <span className="mb-5 block text-[11px] font-semibold uppercase tracking-[0.32em] text-gris">
          Nuestros servicios
        </span>
        <h2 className="mb-12 text-[26px] font-semibold tracking-[-0.5px] md:text-[30px]">
          Lo que hacemos
        </h2>
      </Reveal>

      <div>
        {services.map((s, i) => (
          <Reveal key={s.slug} delay={i * 60}>
            <a
              href={`/servicios/${s.slug}`}
              className="group grid grid-cols-[36px_1fr] items-baseline gap-x-4 gap-y-1 border-b border-linea py-6 transition-colors md:grid-cols-[64px_1.1fr_1.4fr_auto] md:items-center md:gap-6 md:py-7"
            >
              <span className="font-display text-[14px] font-semibold text-gris transition-colors group-hover:text-mostaza">
                {s.num}
              </span>
              <h3 className="text-[18px] font-semibold tracking-[-0.3px] transition-colors group-hover:text-naranja md:text-[19px]">
                {s.title}
              </h3>
              <p className="col-start-2 text-[14.5px] text-gris md:col-start-3">
                {s.bajada}
              </p>
              <span className="col-start-2 mt-1 inline-flex items-center gap-1 whitespace-nowrap text-[13.5px] font-semibold text-naranja md:col-start-4 md:mt-0 md:justify-self-end">
                Conocer más
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
