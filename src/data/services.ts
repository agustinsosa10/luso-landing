// Copy exacto del PRD §6.2–6.6. No inventar texto.

export type Service = {
  num: string;
  slug: string;
  title: string;
  bajada: string;
};

export const services: Service[] = [
  {
    num: "01",
    slug: "branding",
    title: "Branding e identidad visual",
    bajada: "Creamos marcas humanas, auténticas y memorables.",
  },
  {
    num: "02",
    slug: "redes-sociales",
    title: "Gestión de redes sociales",
    bajada:
      "Coherencia, personalidad y fuerza para tu marca en el mundo digital.",
  },
  {
    num: "03",
    slug: "diseno-web",
    title: "Diseño web",
    bajada:
      "Sitios profesionales que reflejan tu identidad y potencian tu presencia digital.",
  },
  {
    num: "04",
    slug: "foto-video",
    title: "Producciones fotográficas y video",
    bajada: "Imágenes y videos que cuentan historias y transmiten emociones.",
  },
  {
    num: "05",
    slug: "diseno-grafico",
    title: "Diseño gráfico",
    bajada: "Todo tipo de materiales visuales para potenciar tu comunicación.",
  },
];
