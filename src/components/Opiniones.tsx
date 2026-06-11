import Reveal from "./Reveal";
import { site } from "@/config/site";
import { testimonials } from "@/data/testimonials";

export default function Opiniones() {
  if (!site.showTestimonials) return null;

  return (
    <section
      id="opiniones"
      className="border-t border-linea bg-crema"
    >
      <div className="mx-auto max-w-[1140px] px-6 py-20 md:px-12 md:py-24">
        <Reveal>
          <span className="mb-5 block text-[11px] font-semibold uppercase tracking-[0.32em] text-gris">
            Opiniones
          </span>
          <h2 className="mb-12 text-[26px] font-semibold tracking-[-0.5px] md:text-[30px]">
            Lo que dicen nuestros clientes
          </h2>
        </Reveal>

        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 80} as="figure">
              <span
                className="mb-3 block tracking-[3px] text-mostaza"
                aria-hidden="true"
              >
                ★★★★★
              </span>
              <blockquote className="mb-4 text-[18px] leading-[1.6] text-[#3a3835]">
                “{t.quote}”
              </blockquote>
              <figcaption className="text-[13px] text-gris">
                — {t.author}
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
