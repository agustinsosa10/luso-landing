# PRD — Sitio web de Luso Estudio

**Versión:** 1.0 · **Fecha:** 2026-06-11 · **Estado:** Borrador para revisión

---

## 1. Resumen

Luso Estudio es un estudio creativo argentino fundado en 2020, dedicado a branding, gestión de redes sociales, diseño web, producciones de foto/video y diseño gráfico. Necesita su primer sitio web propio.

- **Objetivo del sitio:** presencia digital profesional que comunique la identidad de Luso y convierta visitas en consultas por WhatsApp.
- **Audiencia:** pymes, emprendedores y marcas hispanohablantes que buscan servicios creativos.
- **KPI principal:** clicks en el CTA de WhatsApp.
- **Referencia aprobada por la clienta:** [WOW Estudio Creativo](https://www.wowestudiocreativo.com.ar/) — se toma como inspiración de estructura (header sticky, grid de servicios con "Conocer más →", testimonios en carrusel, footer con redes) y de tono, **no** para copiar su estética.

### Fuentes de este documento
- `web.pdf` — copy y estructura provistos por Luso (volcado completo en §6).
- `LUSO ESTUDIO-20260611T042309Z-3-001/LUSO ESTUDIO/` — logos y tipografías oficiales.

---

## 2. Identidad visual

### Paleta (extraída de los archivos de logo)

| Rol | Color | Hex |
|---|---|---|
| Principal | Mostaza | `#DCB319` |
| Acento 1 | Naranja quemado | `#DD6312` |
| Acento 2 | Rojo ladrillo | `#B82816` |
| Neutro | Gris cálido | `#7B7673` |
| Oscuro | Negro suave | `#191919` |
| Fondo | Blanco | `#FFFFFF` |

### Tipografías (archivos locales en `TIPOGRAFIAS/`, cargar con `next/font/local`)

| Uso | Familia | Archivo |
|---|---|---|
| Display / títulos | Gluten (variable) | `Gluten-VariableFont_slnt,wght.ttf` |
| Display alternativa | LC Mogi (variable) | `LCMogi-VF.ttf` |
| Texto y UI | Montserrat (Thin→Black) | `Montserrat-*.otf` |
| Detalles / subtítulos | Montserrat Alternates | `MontserratAlternates-*.otf` |

### Logos (en `LOGO/`)
- Wordmark "LUSO / osnı / estudio": el "osnı" es el wordmark rotado 180°, usable como recurso gráfico decorativo (patrones, separadores, fondos).
- Variantes PNG sobre transparente en: mostaza (`1-04`), naranja (`1-06`), rojo (`1-03`), gris (`1-02`), negro (`1-05`), blanco (`1-01`). JPGs equivalentes sobre fondo blanco.

### Tono
Cálido, cercano y juguetón pero profesional. La **empatía** es el valor central de la marca: el sitio debe sentirse humano, no corporativo. Estética terrosa/cálida, mucho aire, formas redondeadas (coherentes con la tipografía del logo).

---

## 3. Arquitectura de información

```
/                           Home (one-page con anclas)
/servicios/branding         Branding e identidad visual
/servicios/redes-sociales   Gestión de redes sociales
/servicios/diseno-web       Diseño web
/servicios/foto-video       Producciones fotográficas y video
/servicios/diseno-grafico   Diseño gráfico
```

Estructura **híbrida**: la home concentra la narrativa y la conversión; cada servicio tiene su página de detalle con el proceso completo (01→04) del copy provisto.

---

## 4. Home — secciones en orden

1. **Header sticky**
   - Logo Luso + anclas: Nosotras · Servicios · Trabajos · Opiniones · Contacto.
   - CTA permanente de WhatsApp.
   - Menú hamburguesa en mobile.
2. **Hero**
   - Frase de entrada (copy exacto): *"Una buena idea puede cambiarlo todo cuando encuentra la forma correcta de expresarse."*
   - CTA primario hacia contacto/WhatsApp.
   - Composición con recursos de marca (wordmark espejado, paleta), inspirada en el hero ilustrado de WOW.
3. **Sobre nosotras** — texto de §6.1 (puede resumirse visualmente, manteniendo "empatía" y "aliado creativo" como ideas fuerza).
4. **Servicios** — grid de 5 cards: título + bajada (primera línea del copy de cada servicio) + "Conocer más →" hacia la página de detalle.
5. **Trabajos** — galería estática (grid o carrusel) con imágenes placeholder fáciles de reemplazar cuando Luso entregue material real.
6. **Opiniones** — carrusel de testimonios con 3-4 placeholders; sección controlada por flag `showTestimonials` (se oculta si al publicar no hay opiniones reales).
7. **¿Charlamos?** (contacto) — copy exacto: *"Si te gustaría trabajar con nosotras o conocer más sobre nuestros servicios, escribinos y coordinamos una entrevista"* + botón WhatsApp + redes.
8. **Footer** — logo, navegación secundaria, redes sociales, copyright.

---

## 5. Páginas de servicio — template común

Las 5 páginas comparten un template renderizado desde `src/data/services.ts`:

- **Hero compacto:** nombre del servicio + bajada.
- **Intro:** párrafos descriptivos del servicio.
- **Proceso numerado:** steps 01→0N (diseño tipo timeline) con el copy completo de §6 — branding, redes y web tienen 4 pasos; foto/video tiene 3. Diseño gráfico no tiene proceso numerado; su página es más corta (intro + listado de piezas).
- **"Lo que te entregamos":** bloque destacado (existe en Branding y Diseño Web).
- **CTA final** de WhatsApp.
- **Navegación prev/next** entre servicios.

---

## 6. Contenido (copy completo de `web.pdf`)

> Regla: usar este copy tal cual, corrigiendo solo tipografía evidente ("Whsatsapp" → "WhatsApp", "Opiniónes" → "Opiniones"). No inventar contenido nuevo sin aprobación de Luso.

### 6.1 Sobre nosotras

> Luso nació en 2020 con una idea clara: ayudar a las marcas a comunicar su esencia de una manera auténtica, estratégica y memorable.
>
> Somos un estudio creativo que reúne distintas disciplinas para acompañar a las marcas en su crecimiento. Nos dedicamos al diseño gráfico, la creación de contenido, la fotografía, el video, la gestión de redes sociales y todo aquello que contribuya a construir una comunicación sólida y coherente.
>
> Creemos que las mejores ideas nacen del trabajo en equipo y de entender verdaderamente a las personas detrás de cada proyecto. Por eso, **uno de nuestros valores más importantes es la empatía**: escuchar, comprender y acompañar a cada cliente desde cerca, generando vínculos genuinos y procesos claros que nos permitan construir juntos.
>
> En Luso no buscamos ser simplemente un proveedor de servicios. Queremos convertirnos en ese aliado creativo que entiende tu visión, potencia tu identidad y transforma la esencia de tu marca en historias que conectan con las personas y construyen marcas que realmente valen la pena compartir. Porque detrás de cada marca hay una historia, y nosotros estamos para ayudar a contarla.

### 6.2 Branding e identidad visual (`/servicios/branding`)

**Bajada:** Creamos marcas humanas, auténticas y memorables.

**Intro:** Entendemos al diseño como mucho más que una cuestión estética: es la forma en que tu marca se presenta, comunica y conecta con las personas. Por eso construimos identidades visuales con estrategia, personalidad y coherencia, pensadas para reflejar quién sos y lo que hace única a tu marca.

**Lo que te entregamos:** Una identidad visual estratégica, coherente y lista para implementarse en todos los puntos de contacto de tu marca.

1. **Investigación** — Todo comienza con escuchar y comprender. Realizamos entrevistas, analizamos tu audiencia y desarrollamos moodboards que nos ayudan a definir una dirección creativa clara. Antes de diseñar, buscamos entender qué hace diferente a tu marca, cuáles son sus valores y cómo conectar de manera genuina con las personas a las que quiere llegar.
2. **Identidad Visual Completa** — Construimos un sistema visual sólido que represente la esencia de tu marca. Incluye diseño de logo y sus variantes, selección de paleta cromática, tipografías, estilos gráficos y recursos visuales que aporten coherencia.
3. **Sistema de Aplicaciones** — Llevamos la identidad a los diferentes espacios donde tu marca se comunica. Diseñamos aplicaciones para redes sociales, papelería institucional, vía pública, packaging, presentaciones y cualquier otro soporte que tu marca necesite para expresarse de forma consistente.
4. **Manual de Marca** — Te entregamos una guía clara y detallada para garantizar el uso correcto de la identidad visual. Incluye normas de aplicación, usos permitidos y restringidos, paleta de colores, tipografías, estilos gráficos y ejemplos prácticos para mantener la coherencia de la marca en el tiempo.

### 6.3 Gestión de redes sociales (`/servicios/redes-sociales`)

**Bajada:** Diseñamos estrategias creativas para darle coherencia, personalidad y fuerza al mensaje de tu marca en el mundo digital.

**Intro:** Nos especializamos en la gestión de Instagram, TikTok y Facebook, combinando estrategia, creatividad y análisis para construir una presencia sólida y auténtica. Creamos contenido que conecta con las personas, fortalece tu identidad y acompaña el crecimiento de tu negocio.

1. **Planificación y Estrategia** — Antes de crear, pensamos. Analizamos tu marca, definimos objetivos claros, identificamos oportunidades y desarrollamos una planificación estratégica alineada a tu comunicación. Organizamos el contenido mediante calendarios para asegurar coherencia y constancia en cada publicación.
2. **Contenido Creativo** — Creamos contenido pensado para captar la atención y generar conexión. Desarrollamos textos, piezas gráficas, carruseles, reels y stories adaptados a la identidad de tu marca. Cuidamos cada detalle visual y comunicacional para que cada publicación aporte valor y tenga un propósito.
3. **Producción de Contenido** — Generamos material audiovisual auténtico para mostrar la esencia de tu marca. Realizamos sesiones de fotografía y producción de video orientadas a redes sociales, creando contenido original que refleje tu identidad y conecte con tu audiencia.
4. **Reportes y Optimización** — Analizamos resultados para seguir creciendo. Monitoreamos métricas clave, evaluamos el rendimiento del contenido y realizamos ajustes estratégicos para optimizar la comunicación y alcanzar los objetivos definidos.

### 6.4 Diseño web (`/servicios/diseno-web`)

**Bajada:** Diseñamos y desarrollamos sitios web profesionales que reflejan la identidad de tu marca y potencian su presencia digital.

**Intro:** Creamos experiencias web funcionales, atractivas y pensadas para acompañar los objetivos de tu negocio. Desarrollamos páginas institucionales, portfolios, landing pages, tiendas online (e-commerce) y sitios corporativos, adaptados a cada proyecto y necesidad.

**Lo que te entregamos:** Un sitio web profesional, responsive, optimizado y alineado con la identidad de tu marca, listo para comunicar, posicionar y hacer crecer tu negocio en el entorno digital.

1. **Estrategia y Estructura** — Antes de diseñar, planificamos. Analizamos tu marca, tus objetivos y las necesidades de tus usuarios para definir una estructura clara, intuitiva y enfocada en la experiencia de navegación.
2. **Diseño y Desarrollo** — Creamos sitios web que combinan diseño, funcionalidad y rendimiento. Diseñamos interfaces personalizadas, alineadas con la identidad visual de tu marca, y desarrollamos sitios optimizados para verse y funcionar correctamente en computadoras, tablets y dispositivos móviles.
3. **Dominio y Puesta en Marcha** — Te acompañamos en todo el proceso. Si todavía no contás con un dominio propio, te asesoramos y gestionamos su contratación para que tu marca tenga una presencia profesional desde el primer día. También nos ocupamos de la configuración y publicación del sitio para que quede listo para funcionar.
4. **Capacitación y Soporte** — Queremos que puedas gestionar tu sitio con tranquilidad. Te brindamos acompañamiento, soporte y las herramientas necesarias para que puedas actualizar contenidos y mantener tu web siempre vigente.

### 6.5 Producciones fotográficas y video (`/servicios/foto-video`)

**Bajada:** Creamos imágenes y videos que cuentan historias, transmiten emociones y potencian la identidad de tu marca.

**Intro:** Realizamos producciones fotográficas y audiovisuales de producto, gastronomía y contenido comercial, desarrolladas estratégicamente para comunicar de manera auténtica y generar una conexión real con tu audiencia.

1. **Concepto y Dirección Creativa** — Cada producción comienza con una idea. Definimos el concepto, la estética y los objetivos de la sesión para que cada imagen y cada video estén alineados con la identidad y el mensaje de tu marca.
2. **Producción Fotográfica** — Capturamos la esencia de tu marca a través de imágenes de calidad profesional. Realizamos sesiones de producto, gastronomía, institucionales y de contenido para redes sociales, cuidando cada detalle de la composición, iluminación y dirección visual.
3. **Edición y Entrega Final** — Transformamos el material en contenido listo para comunicar. Realizamos la selección, edición y optimización de fotografías y videos para que puedas utilizarlos en redes sociales, sitios web, campañas y todos los canales donde tu marca tenga presencia.

### 6.6 Diseño gráfico (`/servicios/diseno-grafico`)

**Bajada:** Desarrollamos todo tipo de materiales visuales para potenciar tu comunicación.

**Intro:** Diseñamos tarjetas personales, flyers, folletos, cartelería, banners, presentaciones comerciales, material institucional, piezas para eventos, packaging, etiquetas, menús, señalética y cualquier soporte gráfico que tu marca necesite.

*(Sin proceso numerado: página más corta — intro + listado visual de piezas + CTA.)*

### 6.7 Contacto — "¿Charlamos?"

> Si te gustaría trabajar con nosotras o conocer más sobre nuestros servicios, escribinos y coordinamos una entrevista.

CTA: botón de WhatsApp.

---

## 7. Requerimientos técnicos

- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS. Sitio 100% estático — sin backend, sin CMS, sin base de datos.
- **Deploy:** Vercel.
- **Configuración centralizada** en `src/config/site.ts`: número de WhatsApp, Instagram, email, URL del sitio y flag `showTestimonials`. Es el único archivo a tocar para reemplazar placeholders antes de publicar.
- **Contenido data-driven:** todo el copy de servicios en `src/data/services.ts`; testimonios placeholder en `src/data/testimonials.ts`; imágenes de la galería en `public/trabajos/` referenciadas desde `src/data/works.ts`.
- **Tipografías:** `next/font/local` con los archivos de `TIPOGRAFIAS/` (subsetear: Gluten variable, Montserrat Regular/Medium/SemiBold/Bold, Montserrat Alternates donde haga falta).
- **SEO:** metadata por página (title, description), Open Graph con imagen de marca, `sitemap.xml`, `robots.txt`, favicon desde el logo, `lang="es-AR"`.
- **Responsive:** mobile-first; breakpoints estándar de Tailwind.
- **Animaciones:** sutiles, de scroll-reveal y hover; sin librerías pesadas (CSS / Intersection Observer; Framer Motion solo si se justifica).
- **Accesibilidad:** contraste AA (ojo con mostaza sobre blanco en textos — reservarlo para display grande o usar el negro/rojo en texto chico), alt en imágenes, navegación por teclado, HTML semántico.
- **Performance:** Lighthouse ≥ 90 en mobile; imágenes con `next/image`.

---

## 8. Fuera de alcance (v1)

Blog, cursos, e-commerce, multiidioma, CMS, formulario de contacto con backend (la conversión es vía WhatsApp), portfolio con páginas de caso.

---

## 9. Pendientes del cliente

Bloquean la **publicación**, no el desarrollo (se avanza con placeholders):

| Pendiente | Dónde impacta |
|---|---|
| Número de WhatsApp | CTAs de todo el sitio (`site.ts`) |
| Usuario de Instagram (y otras redes) | Header/footer/contacto (`site.ts`) |
| Email de contacto | Footer/contacto (`site.ts`) |
| Dominio | Deploy + SEO |
| Fotos reales de trabajos | Galería de la home (`public/trabajos/`) |
| Testimonios reales | Sección Opiniones (`testimonials.ts`) |

---

## 10. Criterios de aceptación

1. Las 6 páginas renderizan con todo el copy de §6 sin texto inventado.
2. Todos los CTAs de WhatsApp apuntan al valor de `site.ts`.
3. `showTestimonials = false` oculta la sección Opiniones sin romper la home.
4. El sitio es usable y se ve correcto en 360px, 768px y 1280px de ancho.
5. Lighthouse mobile ≥ 90 en Performance, Accessibility, Best Practices y SEO.
6. Identidad visual consistente con la paleta y tipografías de §2.
