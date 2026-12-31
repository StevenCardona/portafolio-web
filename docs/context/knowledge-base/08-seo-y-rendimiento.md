# 08 — SEO, rendimiento y accesibilidad

[← Directorio](README.md) · Implementación SEO: [`../seo.md`](../seo.md) · Implementación del movimiento: [`../frontend/motion.md`](../frontend/motion.md)

Estas metas son **criterios de aceptación**: un spec que las rompe no está terminado.

---

## 1. SEO

| Meta | Detalle |
| --- | --- |
| Indexable en dos idiomas | Cada página existe en `es` y `en` con su URL propia, `hreflang` entre ambas y `x-default` al español |
| Títulos y descripciones únicos | Inicio: ES "Steven Cardona — Ingeniero de Software Full-Stack · React y .NET" · EN "Steven Cardona — Full-Stack Software Engineer · React and .NET" (rol de la hoja de vida; redacción final `[por confirmar]`). Caso: "CarLedger — caso de estudio · Steven Cardona" |
| URL canónica | Una por página e idioma |
| Sitemap y robots | `sitemap.xml` con las dos versiones de cada página; `robots.txt` que permite todo y apunta al sitemap |
| Datos estructurados | `Person` (Steven, con `sameAs` a GitHub y LinkedIn), `WebSite`, y por caso `CreativeWork` (o `SoftwareApplication` cuando aplique) |
| Imagen al compartir | Imagen Open Graph de 1200 × 630 por página (nombre + color del proyecto) |
| Contenido en el HTML | Todo el texto está en el HTML generado (no depende de JavaScript para existir) |
| Búsquedas objetivo | `[por confirmar]` — propuesta: "ingeniero de software full stack Cali", "desarrollador React .NET Colombia", "desarrollador full stack IA", "Steven Cardona" |
| Dominio | **P-5** `[por confirmar]` (ej. `stevencardona.dev`). Hasta tenerlo, la URL de Vercel |
| Search Console | Se registra el dominio y se envía el sitemap en FE-11 |
| Lighthouse SEO | **100** en todas las páginas |

## 2. Presupuesto de rendimiento

Medido con Lighthouse en modo **móvil** (CPU lenta simulada) y en escritorio, sobre el build de producción.

| Métrica | Móvil | Escritorio |
| --- | --- | --- |
| Lighthouse Performance | **≥ 90** | **≥ 95** |
| LCP (primer contenido grande) | < 2,5 s | < 1,5 s |
| CLS (saltos de diseño) | < 0,05 | < 0,05 |
| INP (respuesta a la interacción) | < 200 ms | < 200 ms |
| JavaScript inicial (comprimido) | < 150 KB | < 150 KB |
| Peso antes de la primera interacción (HTML + CSS + JS + póster + fuentes) | < 600 KB | < 800 KB |

| Recurso | Límite |
| --- | --- |
| Secuencia del hero escritorio | ≤ 150 frames, ≤ 5 MB en total, cargados en segundo plano después del primer pintado |
| Secuencia del hero móvil | ≤ 75 frames, ≤ 2 MB en total |
| Póster del hero | ≤ 80 KB (AVIF) |
| Preview de un proyecto | ≤ 1,5 MB (MP4 H.264 + WebM), se descarga solo cuando el capítulo se acerca a la pantalla |
| Captura de caso | ≤ 150 KB (AVIF/WebP), con tamaños responsive |
| Fuentes | ≤ 3 familias, subconjunto latino, auto-alojadas (`next/font`), `display: swap` |

Reglas:

- Nada pesado bloquea el primer pintado: frames, videos y librerías de animación se cargan después.
- Las animaciones mueven solo `transform` y `opacity` (y `clip-path` donde se indica). Nunca `top`, `left`, `width` o `height`.
- El script `npm run assets:check` falla si un asset supera su límite (AS-01).
- Cada spec de frontend anota en su close-out el resultado de Lighthouse móvil.

## 3. Accesibilidad

| Meta | Detalle |
| --- | --- |
| Lighthouse Accessibility | **100** |
| WCAG | AA: contraste ≥ 4,5:1 en texto normal, ≥ 3:1 en texto grande, **en los dos temas** (claro y oscuro) y sobre cada color de proyecto |
| Teclado | Todo se usa con teclado, foco visible siempre, enlace "Saltar al contenido", las secciones fijas no atrapan el foco |
| Movimiento | `prefers-reduced-motion` respetado por completo ([`06-experiencia-inmersiva.md`](06-experiencia-inmersiva.md) §4) |
| Orden de lectura | El HTML sigue el orden visual; la galería horizontal es una lista en el HTML |
| Medios | Cada imagen con `alt` desde el contenido; los videos sin sonido, con póster y controles accesibles en el video completo |
| Idioma | `lang` correcto en `<html>` por página |
| Color | El color nunca es la única señal (estado del proyecto con texto) |
