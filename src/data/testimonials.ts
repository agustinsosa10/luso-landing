// Testimonios placeholder (del mockup). Reemplazar por opiniones reales antes
// de publicar; si no hay, apagar con site.showTestimonials.

export type Testimonial = {
  quote: string;
  author: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Entendieron la esencia de nuestra marca desde la primera reunión. El proceso fue claro y el resultado superó lo que imaginábamos.",
    author: "Cliente de branding (ejemplo)",
  },
  {
    quote:
      "Nuestras redes cambiaron por completo: contenido con identidad, constancia y resultados que se notan.",
    author: "Cliente de redes (ejemplo)",
  },
];
