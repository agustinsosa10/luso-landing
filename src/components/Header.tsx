"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { whatsappUrl } from "@/config/site";

const links = [
  { href: "#nosotras", label: "Nosotras" },
  { href: "#servicios", label: "Servicios" },
  { href: "#trabajos", label: "Trabajos" },
  { href: "#opiniones", label: "Opiniones" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur-sm transition-shadow duration-300 ${
        scrolled ? "shadow-[0_1px_0_var(--color-linea),0_8px_24px_-18px_rgba(0,0,0,0.25)]" : "border-b border-linea"
      }`}
    >
      <div className="mx-auto flex max-w-[1140px] items-center justify-between px-6 py-5 md:px-12">
        <Logo />

        {/* Nav desktop */}
        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13.5px] font-medium text-negro transition-colors hover:text-naranja"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contacto"
            className="rounded-sm border-[1.5px] border-negro px-6 py-[11px] text-[13.5px] font-semibold text-negro transition-colors hover:bg-negro hover:text-white"
          >
            Contacto
          </a>
        </nav>

        {/* Botón hamburguesa mobile */}
        <button
          type="button"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden"
        >
          <span
            className={`block h-[2px] w-6 bg-negro transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span
            className={`block h-[2px] w-6 bg-negro transition-opacity duration-300 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-[2px] w-6 bg-negro transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Panel mobile */}
      <div
        className={`overflow-hidden border-t border-linea bg-white transition-[max-height] duration-300 ease-out md:hidden ${
          open ? "max-h-80" : "max-h-0 border-t-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-6 py-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-2 text-[15px] font-medium text-negro"
            >
              {l.label}
            </a>
          ))}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 rounded-sm bg-negro px-6 py-3 text-center text-[14px] font-semibold text-white"
          >
            Escribinos por WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
