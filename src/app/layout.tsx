import type { Metadata } from "next";
import { gluten, montserrat } from "./fonts";
import { site } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Luso Estudio — Estudio creativo",
    template: "%s · Luso Estudio",
  },
  description:
    "Branding, contenido, fotografía, video y diseño para marcas que quieren contar su historia. Un aliado creativo, no un proveedor.",
  openGraph: {
    title: "Luso Estudio — Estudio creativo",
    description:
      "Branding, contenido, fotografía, video y diseño para marcas que quieren contar su historia.",
    url: site.url,
    siteName: site.name,
    locale: "es_AR",
    type: "website",
    images: [{ url: "/brand/logo-mostaza.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-AR"
      className={`${gluten.variable} ${montserrat.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
