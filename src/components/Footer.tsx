import Logo from "./Logo";
import { site } from "@/config/site";

const links = [
  { href: "#nosotras", label: "Nosotras" },
  { href: "#servicios", label: "Servicios" },
  { href: "#contacto", label: "Contacto" },
];

export default function Footer() {
  return (
    <footer className="border-t border-linea">
      <div className="mx-auto flex max-w-[1140px] flex-col items-start gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-12">
        <Logo />
        <nav className="flex gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] font-medium text-negro transition-colors hover:text-naranja"
            >
              {l.label}
            </a>
          ))}
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] font-medium text-negro transition-colors hover:text-naranja"
          >
            Instagram
          </a>
        </nav>
        <small className="text-[12px] text-gris">© 2026 Luso Estudio</small>
      </div>
    </footer>
  );
}
