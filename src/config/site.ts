// Configuración centralizada — único archivo a tocar para reemplazar
// placeholders antes de publicar.

export const site = {
  name: "Luso Estudio",
  url: "https://lusoestudio.com.ar",
  // WhatsApp en formato internacional sin signos (para wa.me). Placeholder.
  whatsapp: "5490000000000",
  whatsappMessage: "¡Hola Luso! Me gustaría coordinar una entrevista.",
  instagram: "https://instagram.com/lusoestudio",
  email: "hola@lusoestudio.com.ar",
  // Oculta la sección de opiniones si al publicar no hay testimonios reales.
  showTestimonials: true,
} as const;

export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  site.whatsappMessage,
)}`;
