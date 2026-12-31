# Portafolio web — Base de conocimiento (directorio)

Fuente única de verdad del portafolio: qué es, para quién, qué proyectos muestra, cómo se agrupan, cómo se ve y se siente, qué assets se necesitan y cómo queda organizado GitHub. **No inventar datos de Steven, proyectos, cifras, clientes ni resultados fuera de estos documentos.** Si falta un dato: marcarlo `[por confirmar]` y preguntar.

Estado: definición cerrada para la v1 (2026-12-22). El sitio se construye por etapas ([`../../specs/README.md`](../../specs/README.md)).

---

## 1. Qué es, en 30 segundos

Un **portafolio inmersivo** en el que el scroll cuenta una historia, como las páginas de producto de Apple:

1. Al entrar se ve **el estudio de Steven, de noche y frente al mar**. Al bajar, la cámara se acerca a cada pantalla: quién es, cómo usa la IA y cómo trabaja con la gente. Termina dentro del monitor central, en sus proyectos.
2. Los **diez proyectos destacados** pasan en **horizontal**, cada uno con su color, su problema, su solución y sus tecnologías.
3. Cada destacado abre **su propia página**, en otra pestaña: el mismo estudio, con las pantallas dedicadas a ese proyecto.
4. **Qué sé hacer** detalla lenguajes, herramientas y paquetes por área, y lo que está aprendiendo.
5. El **filtro por tecnología** reúne todos sus proyectos (35), con demo o GitHub.
6. La **trayectoria** agrupa los cargos por empresa, con el tiempo en cada una.
7. **Estudios y certificados**, con el PDF o la imagen de cada uno.
8. **Contacto**, la misma ventana al amanecer.

Todo es **liviano** (presupuesto de rendimiento estricto), **bilingüe** (es/en, con un botón de bandera para cambiar), con **tema oscuro**, **con SEO** y **fácil de mantener**: los proyectos, enlaces y textos viven en archivos de datos, no en el código.

## 2. Mapa de documentos

| # | Documento | Qué responde |
| --- | --- | --- |
| 01 | [`01-vision-y-audiencia.md`](01-vision-y-audiencia.md) | Objetivo, a quién le habla, qué debe sentir el visitante, qué no es |
| 02 | [`02-perfil-profesional.md`](02-perfil-profesional.md) | Quién es Steven, rol, datos de contacto, tono de su voz |
| 03 | `03-proyectos.md` | Inventario interno de proyectos y repositorios. **Solo en el computador de Steven, fuera de git** (D-45). Lo público está en `content/projects/` |
| 04 | `04-github-y-repositorios.md` | Cómo se organiza GitHub, con sus pendientes. **Solo en el computador de Steven, fuera de git** (D-45) |
| 05 | [`05-sitio-y-secciones.md`](05-sitio-y-secciones.md) | Páginas, secciones, navegación, idiomas, textos y tono |
| 06 | [`06-experiencia-inmersiva.md`](06-experiencia-inmersiva.md) | El storyboard: qué pasa en cada tramo del scroll, en escritorio y móvil |
| 07 | [`07-assets-con-ia.md`](07-assets-con-ia.md) | Herramientas de IA gratuitas, prompts, qué genera Steven y qué se graba |
| 08 | [`08-seo-y-rendimiento.md`](08-seo-y-rendimiento.md) | Metas de SEO, presupuesto de peso y velocidad, accesibilidad |
| — | [`glosario.md`](glosario.md) | Un concepto, un nombre (español ↔ código) |

Documentos técnicos (en inglés, fuera de esta carpeta):

| Documento | Qué tiene |
| --- | --- |
| [`../architecture.md`](../architecture.md) | Vista general: app estática, capa de contenido, motor de animación |
| [`../coding-guidelines.md`](../coding-guidelines.md) | Cómo se escribe el código |
| [`../frontend/`](../frontend/architecture.md) | Rutas, módulos, componentes, flujo de datos, pruebas |
| [`../frontend/motion.md`](../frontend/motion.md) | GSAP, Lenis, cámara del estudio, galería horizontal, fondo continuo, movimiento reducido |
| [`../content/`](../content/architecture.md) | La "API" del frontend: esquemas, carpetas, validaciones, cómo editar |
| [`../assets/pipeline.md`](../assets/pipeline.md) | Formatos, tamaños, scripts de frames y optimización |
| [`../seo.md`](../seo.md) | Metadatos, hreflang, sitemap, datos estructurados, imágenes OG |
| [`../delivery/`](../delivery/version-control.md) | Git, pull requests, CI, despliegue |
| [`../tooling.md`](../tooling.md) | Skills, servidores MCP, herramientas locales |
| [`../decisions.md`](../decisions.md) | Cada decisión con su porqué (D-xx) |
| [`../../specs/README.md`](../../specs/README.md) | Qué se construye, en qué orden, y el backlog de fase 2 |
| [`../../design/DESIGN.md`](../../design/DESIGN.md) | Sistema visual |

## 3. Decisiones clave (resumen)

| Tema | Decisión |
| --- | --- |
| Tipo de sitio | Estático, generado en build. **Sin backend**: los datos viven en archivos del repo |
| Stack | Next.js + TypeScript + Tailwind 4 + GSAP + Lenis + next-intl |
| Experiencia | Inmersiva con scroll: una cámara que recorre el estudio (imagen fija con pantallas reales), galería horizontal de proyectos, revelados de texto |
| Peso | El primer contenido aparece en menos de 2,5 s en móvil; el hero carga sus frames en segundo plano |
| Idiomas | Español (por defecto, en `/`) e inglés (en `/en`). Se cambia con un botón con bandera (Colombia / Estados Unidos) y el código del idioma |
| Tema | Solo oscuro (D-41) |
| Trayectoria | Agrupada por empresa, con el tiempo calculado, en `content/timeline.json` (D-37) |
| Proyectos | 10 destacados con página propia (4 productos, 2 sitios de clientes, 4 de práctica) y 35 en el filtro (D-36) |
| Demos | Cada proyecto declara su demo como `live` (URL), `video` o `none`; cambiarlo es editar un archivo |
| GitHub | **Todo** el código va a GitHub, ordenado y documentado, incluidos prácticas y ejercicios. Todo público salvo los trabajos para clientes (privados; el sitio muestra solo su demo o video) |
| Assets con IA | Imágenes con Gemini (Nano Banana); video con Google Flow (Veo); respaldo Adobe Firefly; todo en planes gratuitos |
| Hosting | Se decide en FE-09 (propuesta: Vercel gratis); hasta entonces todo corre en local |
| Mantenimiento | Steven agrega proyectos y cambia enlaces editando `content/`, sin tocar componentes |

## 4. Pendientes de confirmar

| # | Tema | Estado | Dónde |
| --- | --- | --- | --- |
| P-1 | Bio, años de experiencia, ubicación, correo y redes | **Resuelto 2026-12-22** con la hoja de vida y LinkedIn. Frase del hero, disponibilidad, manifiesto y textos de la trayectoria escritos por el agente a pedido de Steven (editables en `content/`) | [`02-perfil-profesional.md`](02-perfil-profesional.md) |
| P-5 | Dominio propio (¿cuál?) | Abierto | [`08-seo-y-rendimiento.md`](08-seo-y-rendimiento.md) §1 |
| P-6 | Concepto final del hero (se cierra en AS-01 / FE-00) | **Resuelto 2026-12-31**: estudio de noche frente al mar (D-30); a Steven le gustó en los wireframes | [`07-assets-con-ia.md`](07-assets-con-ia.md) §3 |
| P-8 | ¿El sitio muestra una sección corta de trayectoria (experiencia y formación) o solo el enlace a la hoja de vida? | **Resuelto 2026-12-22**: sí, como línea del tiempo (sección 6 del inicio) | [`05-sitio-y-secciones.md`](05-sitio-y-secciones.md) §2, [`06-experiencia-inmersiva.md`](06-experiencia-inmersiva.md) §2.6 |
| P-9 | Hoja de vida publicable en español y en inglés, sin documento de identidad ni dirección | **Resuelto 2026-12-31**: entregados los dos PDF. Incluyen su foto; el sitio no muestra fotos personales | [`02-perfil-profesional.md`](02-perfil-profesional.md) §2 |
| P-12 | Uso de cada IA y archivos de los certificados | Abierto. La presentación ya sale de la hoja de vida y los seis certificados están confirmados; falta que Steven revise para qué usa cada IA y entregue los archivos | [`02-perfil-profesional.md`](02-perfil-profesional.md) §4 y §5.5 |
