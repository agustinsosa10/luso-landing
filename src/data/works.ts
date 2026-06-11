// Galería de trabajos — placeholders fáciles de reemplazar cuando Luso entregue
// material real (imágenes en public/trabajos/, agregar campo `src`).

export type Work = {
  label: string;
  // Tinte cálido del placeholder (se reemplaza por imagen real más adelante).
  tint: string;
};

export const works: Work[] = [
  { label: "Branding", tint: "#F6EFD7" },
  { label: "Gastronomía", tint: "#F7E6CE" },
  { label: "Producto", tint: "#F7E0D2" },
  { label: "Contenido", tint: "#F1EFE8" },
];
