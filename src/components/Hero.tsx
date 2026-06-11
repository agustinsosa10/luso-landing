import { whatsappUrl } from "@/config/site";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Marca de agua: wordmark espejado (recurso decorativo de marca) */}
      <img
        src="/brand/logo-mostaza.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-24 hidden w-[460px] rotate-180 opacity-[0.07] select-none md:block"
      />

      <div className="relative mx-auto max-w-[1140px] px-6 pb-28 pt-24 md:px-12 md:pb-36 md:pt-32">
        <span
          className="rise mb-5 block text-[11px] font-semibold uppercase tracking-[0.32em] text-gris"
          style={{ "--rise-delay": "0ms" } as React.CSSProperties}
        >
          Estudio creativo — desde 2020
        </span>

        <h1
          className="rise max-w-[860px] text-[34px] font-semibold leading-[1.18] tracking-[-0.5px] sm:text-[44px] md:text-[54px] md:leading-[1.22] md:tracking-[-1.2px]"
          style={{ "--rise-delay": "90ms" } as React.CSSProperties}
        >
          Una buena idea puede cambiarlo todo cuando encuentra la forma correcta
          de{" "}
          <em className="font-display not-italic text-mostaza">expresarse</em>.
        </h1>

        <p
          className="rise mb-11 mt-8 max-w-[480px] text-[16px] text-gris md:text-[17px]"
          style={{ "--rise-delay": "180ms" } as React.CSSProperties}
        >
          Branding, contenido, fotografía, video y diseño para marcas que quieren
          contar su historia.
        </p>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rise group inline-flex items-center gap-2 rounded-sm bg-negro px-7 py-[13px] text-[13.5px] font-semibold text-white transition-colors hover:bg-naranja"
          style={{ "--rise-delay": "270ms" } as React.CSSProperties}
        >
          ¿Charlamos?
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </section>
  );
}
