import Reveal from "./Reveal";

export default function Nosotras() {
  return (
    <section id="nosotras" className="border-t border-linea bg-crema">
      <Reveal className="mx-auto grid max-w-[1140px] gap-10 px-6 py-20 md:grid-cols-[1fr_2fr] md:gap-16 md:px-12 md:py-24">
        <div>
          <span className="mb-5 block text-[11px] font-semibold uppercase tracking-[0.32em] text-gris">
            Sobre nosotras
          </span>
          <h2 className="text-[26px] font-semibold tracking-[-0.5px] md:text-[30px]">
            Un aliado creativo, no un proveedor.
          </h2>
        </div>
        <div className="text-[16px] text-[#3a3835]">
          <p className="mb-[18px]">
            Luso nació en 2020 con una idea clara: ayudar a las marcas a comunicar
            su esencia de una manera auténtica, estratégica y memorable.
          </p>
          <p>
            Somos un estudio creativo que reúne distintas disciplinas para
            acompañar a las marcas en su crecimiento.{" "}
            <strong className="font-semibold text-negro [box-shadow:inset_0_-2px_0_var(--color-mostaza)]">
              Nuestro valor más importante es la empatía
            </strong>
            : escuchar, comprender y acompañar a cada cliente desde cerca.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
