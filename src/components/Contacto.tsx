import { whatsappUrl } from "@/config/site";
import Reveal from "./Reveal";

export default function Contacto() {
  return (
    <section
      id="contacto"
      className="relative overflow-hidden border-t border-linea"
    >
      {/* Marca de agua: wordmark espejado */}
      <img
        src="/brand/logo-mostaza.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 hidden w-[520px] -translate-x-1/2 -translate-y-1/2 rotate-180 opacity-[0.05] select-none md:block"
      />

      <Reveal className="relative mx-auto max-w-[1140px] px-6 py-28 text-center md:px-12 md:py-32">
        <h2 className="font-display text-[40px] font-semibold md:text-[48px]">
          ¿Charlamos?
        </h2>
        <p className="mx-auto mb-10 mt-5 max-w-[520px] text-[16px] text-gris md:text-[17px]">
          Si te gustaría trabajar con nosotras o conocer más sobre nuestros
          servicios, escribinos y coordinamos una entrevista.
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-sm bg-negro px-7 py-[14px] text-[14px] font-semibold text-white transition-colors hover:bg-naranja"
        >
          Escribinos por WhatsApp
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>
      </Reveal>
    </section>
  );
}
