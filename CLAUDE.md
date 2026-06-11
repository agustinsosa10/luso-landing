# luso-landing — Convenciones del Proyecto

## Descripción

Sitio web de **Luso Estudio**, estudio creativo argentino (2020): branding, gestión de redes, diseño web, producciones de foto/video y diseño gráfico. Es su primer sitio propio. Objetivo: presencia digital profesional que convierta visitas en consultas por **WhatsApp** (KPI principal: clicks al CTA de WhatsApp).

**Fuente de verdad:** `docs/PRD.md` — estructura, copy exacto e identidad visual. Regla dura: **no inventar copy**, usar el del PDF/PRD tal cual (corrigiendo solo tipeos evidentes). Los assets de marca (logos + tipografías) están en `LUSO ESTUDIO-*/LUSO ESTUDIO/`.

## Stack Tecnológico

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Estilos:** Tailwind v4 (`@tailwindcss/postcss`), tokens en `src/app/globals.css` vía `@theme` (no hay `tailwind.config.ts`)
- **Animaciones:** CSS propio + `IntersectionObserver` (wrapper `src/components/Reveal.tsx`). **Sin framer-motion** — el PRD pide animaciones livianas; Framer Motion solo si se justifica.
- **Fuentes:** locales vía `next/font/local` en `src/app/fonts.ts` (Gluten variable + Montserrat)
- **Deploy:** Vercel, 100% estático (sin backend, CMS ni base de datos)

## Estructura

```
luso-landing/
├── src/
│   ├── app/
│   │   ├── layout.tsx      # fuentes, metadata SEO + OpenGraph, lang="es-AR"
│   │   ├── page.tsx        # compone las secciones de la home en orden
│   │   ├── globals.css     # tokens de marca (@theme) + clases .reveal/.rise
│   │   ├── fonts.ts        # next/font/local (Gluten, Montserrat)
│   │   └── fonts/          # archivos .ttf/.otf locales
│   ├── components/         # una sección = un componente (Header, Hero, Nosotras,
│   │                       #   Servicios, Trabajos, Opiniones, Contacto, Footer)
│   │                       #   + primitivas: Reveal, Logo
│   ├── config/
│   │   └── site.ts         # ⚠️ TODO lo editable: WhatsApp, IG, email, dominio, flags
│   └── data/               # copy data-driven: services.ts, testimonials.ts, works.ts
└── public/
    ├── brand/              # logos (logo-mostaza/negro/blanco.png)
    └── trabajos/           # imágenes reales de la galería (cuando lleguen)
```

## Convenciones de Código

- **Idioma del código:** inglés (variables, funciones, componentes).
- **Idioma de la UI:** español argentino (vos, cercano, cálido, sin jerga corporativa).
- **Naming:** `camelCase` para variables/funciones, `PascalCase` para componentes y archivos `.tsx`.
- **Server Components por defecto.** `"use client"` solo donde hace falta interactividad (Header con scroll + menú, Reveal con IntersectionObserver).
- **Una sección = un componente** en `src/components/`, autónomo y legible por separado.
- **Animaciones de scroll** siempre vía `<Reveal>` (no usar observers sueltos) — un solo lugar para ajustar timing y respetar `prefers-reduced-motion`.
- **Nada de hex crudo en componentes:** usar los tokens de marca de Tailwind (`text-mostaza`, `bg-crema`, `border-linea`, etc.) definidos en `globals.css`.
- **Copy:** importado desde `src/data/`, nunca hardcodeado disperso. Texto exacto del PRD.

## ⚠️ Datos editables — `src/config/site.ts`

Todo lo que se cambia antes de publicar vive ahí (no buscar por los componentes):

- `whatsapp` — **placeholder `5490000000000`**, reemplazar por el real (formato internacional, sin `+` ni espacios). Los CTA usan `whatsappUrl` derivado.
- `whatsappMessage` — mensaje pre-armado del chat.
- `instagram`, `email` — redes/contacto.
- `url` — **placeholder `https://lusoestudio.com.ar`**, dominio real para SEO/OG.
- `showTestimonials` — flag para ocultar la sección Opiniones si al publicar no hay testimonios reales.

## Regla de conversión (no romper)

- **Un solo CTA de conversión: WhatsApp.** Todos los botones de acción abren `wa.me/...` vía `whatsappUrl`. No agregar formularios de contacto con backend, registro, ni links que compitan con el CTA (fuera de alcance v1).
- **Navegación = anclas internas** a las secciones de la home + las páginas de servicio. No sumar links externos que se lleven el tráfico.

## ⚠️ Decisiones de diseño

**No tomar decisiones de diseño por cuenta propia.** Ante cualquier elección visual, de layout o de UX que no esté ya definida (en el PRD o por el usuario), **preguntar primero** presentando opciones concretas. Esto aplica también a detalles "menores" (colores de un elemento, espaciados notorios, tratamiento de placeholders).

## Dirección visual — Variante C (Minimal) pulida

Base **minimal/editorial** (limpia, mucho aire, líneas finas, Montserrat) con **calidez terrosa** sutil encima. NO volverla recargada. Patrones firma:

- **Paleta** (tokens en `globals.css`): mostaza `#DCB319` (principal), naranja `#DD6312`, rojo `#B82816`, gris `#7B7673`, negro `#191919`, línea `#E7E4DC`, crema `#FAF8F3` (fondos cálidos).
- **Tipografías:** **Gluten** (display, la del logo — redondeada/juguetona) + **Montserrat** (texto/UI). Gluten con mesura, como acento.
- **Accesibilidad:** mostaza nunca en texto chico (reservarla para display grande o usar negro/rojo); contraste AA.
- **Recursos de marca:** wordmark espejado "osnı" (logo rotado 180°) como marca de agua tenue en hero/contacto; "empatía" como idea fuerza; placeholders de galería con tintes cálidos.
- **Movimiento sutil:** scroll-reveal (fade + translateY) vía `Reveal`, hovers (flechas que avanzan, título a naranja, zoom suave en galería), header con sombra al scrollear. Todo respeta `prefers-reduced-motion`.

Referencia del diseño elegido: `~/.gstack/projects/LOGO/designs/luso-home-20260611/variant-C.html` (+ `full-C.png`).

### Cult UI (cult-ui.com)

**Toolbox opcional, NO base.** La personalidad sale de los assets de Luso (Gluten, wordmark espejado, paleta terrosa), no de una librería. Hoy **no está instalado** (el movimiento se resolvió con CSS liviano). Sumar un componente puntual (ej: marquee de testimonios) solo si se justifica, vía registry shadcn.

## Comandos

```bash
npm install        # dependencias
npm run dev        # desarrollo (localhost:3000)
npm run build      # build de producción — correr siempre antes de terminar
npm run lint       # eslint
```

No hay tests en este proyecto.

## Assets pendientes (placeholders a reemplazar)

Bloquean la **publicación**, no el desarrollo (se avanza con placeholders):

- Número de WhatsApp, Instagram, email y dominio reales en `src/config/site.ts`.
- Imágenes reales de la galería en `public/trabajos/` (hoy bloques de color en `src/data/works.ts`).
- Testimonios reales en `src/data/testimonials.ts` (o apagar con `showTestimonials`).
- `og-image` y favicon definitivos desde el logo.

## Pendiente de desarrollo

- Páginas de servicio `/servicios/*` — template común del PRD §5 (hero compacto + intro + proceso numerado + CTA + nav prev/next), data-driven desde `src/data/services.ts`.
- SEO: `sitemap.xml`, `robots.txt`, metadata por página.

## Flujo de Git

- Rama principal: `main`.
- Trabajar en feature branches para cambios siguientes; PR a `main`.

## Skill routing

When the user's request matches an available skill, invoke it via the Skill tool. When in doubt, invoke the skill.

Key routing rules:
- Product ideas/brainstorming → invoke /office-hours
- Strategy/scope → invoke /plan-ceo-review
- Architecture → invoke /plan-eng-review
- Design system/plan review → invoke /design-consultation or /plan-design-review
- Full review pipeline → invoke /autoplan
- Bugs/errors → invoke /investigate
- QA/testing site behavior → invoke /qa or /qa-only
- Code review/diff check → invoke /review
- Visual polish → invoke /design-review
- Ship/deploy/PR → invoke /ship or /land-and-deploy
- Save progress → invoke /context-save
- Resume context → invoke /context-restore
- Author a backlog-ready spec/issue → invoke /spec
