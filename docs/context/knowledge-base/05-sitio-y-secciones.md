# 05 — Sitio, páginas y secciones

[← Directorio](README.md) · Cómo se mueve cada sección: [`06-experiencia-inmersiva.md`](06-experiencia-inmersiva.md) · Visual: [`../../design/DESIGN.md`](../../design/DESIGN.md)

## 1. Páginas

| # | Página | Ruta ES | Ruta EN | Contenido |
| --- | --- | --- | --- | --- |
| 1 | Inicio | `/` | `/en` | Las 7 secciones de §2, en una sola página larga |
| 2 | Proyecto | `/proyectos/[slug]` | `/en/projects/[slug]` | Un proyecto destacado en su propio estudio (§3). Son diez |
| 3 | No encontrada | cualquier ruta inválida | — | Mensaje corto + volver al inicio |

La página de laboratorio se retira: el filtro del inicio ya muestra todos los proyectos (D-36). Las rutas en español usan palabras en español (`/proyectos`) porque mejoran el SEO en español; las de inglés, en inglés. Los slugs de proyecto son iguales en ambos idiomas (`carledger`).

## 2. Secciones del inicio (en orden)

Diseño navegable: [`../../design/wireframes/home.html`](../../design/wireframes/home.html). Tercera versión, **aprobada por Steven el 2026-12-31**: es la referencia para construir.

| # | Sección | Id (ancla) | Qué muestra | Datos de |
| --- | --- | --- | --- | --- |
| 1 | **Banner** | `#inicio` | Nombre, rol, frase, botones "Ver proyectos" y "Descargar CV", cinco datos. Al bajar: quién es, cómo usa la IA y cómo trabaja con la gente (KB 02 §4) | `content/site.json`, `content/sections/hero.json` |
| 2 | **Proyectos destacados** | `#proyectos` | Los 10 destacados, cada uno con su color | `content/projects/*` con `featured: true` |
| 3 | **Qué sé hacer** | `#habilidades` | Ocho áreas con sus lenguajes, herramientas y paquetes, y dónde las ha usado. Cierra con "Lo que estoy aprendiendo" (KB 02 §4.2) | `content/sections/skills.json` |
| 4 | **Explora por tecnología** | `#tecnologias` | "Todos mis proyectos": 35, con el número de proyectos por tecnología. Un proyecto aparece bajo **cada** tecnología que usa. Se ven 18 y un botón muestra el resto | stack de cada proyecto; los números se **calculan** |
| 5 | **Trayectoria** | `#trayectoria` | Experiencia agrupada por empresa, con fechas y tiempo calculado; los cargos de una misma empresa van unidos | `content/timeline.json` (`work`) |
| 6 | **Estudios y certificados** | `#estudios` | Formación y tarjetas de certificados que abren el PDF o la imagen | `content/timeline.json` (`education`) y `content/documents.json` |
| 7 | **Contacto** | `#contacto` | "Hablemos", correo, WhatsApp, LinkedIn, GitHub y CV en los dos idiomas | `content/site.json`, `content/documents.json` |

Botones de cada proyecto, siempre con ícono: destacado → **Ver detalles del proyecto** (su página, en otra pestaña) · con demo → **Ver demo** · repo público → **Ver en GitHub** · cliente → solo demo, nunca código · repo privado sin demo → nota "Código privado", sin botón.

### 2.1 Capítulo de proyecto (dentro de la galería)

- Nombre, tipo (Producto propio · Cliente · Práctica · Prueba técnica) y estado.
- Qué es, qué problema resuelve y para quién, en lenguaje de negocio.
- Tecnologías como etiquetas de fondo semitransparente.
- Captura del producto. Si todavía es un diseño, se dice.
- Los botones de arriba.
- El fondo toma el color del proyecto.

## 3. Página de proyecto

Diseño: [`../../design/wireframes/project.html`](../../design/wireframes/project.html) (`?p=<slug>`). Una sola plantilla para los diez; reemplaza al caso de estudio y no muestra decisiones técnicas (D-36).

| # | Momento | Contenido |
| --- | --- | --- |
| 1 | Entrada | El estudio de noche con el proyecto en las pantallas. Nombre y frase; abajo a la izquierda, demo y GitHub; abajo a la derecha, para quién es, estado, tipo y tecnologías |
| 2 | Pantalla izquierda | El proyecto: problema, solución, qué hace, para quién y objetivo |
| 3 | Pantalla derecha | Cómo está hecho: diagrama sencillo y tecnologías por área |
| 4 | Pantalla central | El producto a pantalla completa y, si lo tiene, su versión de celular |
| 5 | Míralo por dentro | Más capturas, cada una con una frase |
| 6 | Cómo funciona | El recorrido de la persona que lo usa, paso a paso |
| 7 | Arquitectura | Las partes conectadas, de la pantalla a los datos, y qué hace cada una |
| 8 | Tecnologías | Para qué se usa cada una |
| 9 | La IA | Solo si el proyecto la tiene: qué hace y con qué |
| 10 | Calidad y seguridad | Pruebas, permisos y validaciones |
| 11 | Siguiente proyecto | El que sigue en el orden de la galería |

Los momentos 5 a 10 llevan un **índice lateral fijo** que marca la sección que se está leyendo; en celular es una fila deslizable arriba (D-40). El estado del proyecto es solo una etiqueta: no hay sección de pendientes. Cada dato técnico sale del código o de la documentación del repositorio. En los de clientes se explica cómo están hechos, sin enlazar ni mostrar código.

Si un proyecto aún no tiene capturas, "Míralo por dentro" muestra su imagen principal y avisa que es el diseño.

Los textos de cada proyecto son campos cortos en `project.json`; agregar un proyecto es sumar datos, no crear otra página.

## 4. Navegación

- **Sin cabecera** (D-35). El único menú es la barra lateral derecha, siempre visible: Proyectos, Contacto, GitHub, LinkedIn, WhatsApp, correo e idioma. En celular es la barra inferior.
- **Hoja de vida:** botón en el banner y en Contacto, con las opciones español e inglés.
- **Cambio de idioma con bandera:** un botón muestra la bandera y el código del **otro** idioma (en español: bandera de Estados Unidos + "EN"; en inglés: bandera de Colombia + "ES"). Lleva a la misma página en el otro idioma. La bandera es decorativa: el texto del código y la etiqueta accesible ("Ver en inglés" / "View in Spanish") son los que nombran el idioma.
- **Tema:** solo oscuro (D-41). No hay versión clara ni botón para cambiar.
- **Índice de proyectos** abajo durante la galería, clicable para saltar.
- **Pie de página:** nombre y la nota "La escena del estudio se generó con IA. Los proyectos son reales."
- **Saltar al contenido** (enlace oculto, visible con teclado) en todas las páginas.
- El cambio de idioma lleva a la misma página en el otro idioma.

## 5. Idiomas y textos

- Español por defecto en `/`; inglés en `/en/...`. El primer idioma no se adivina ni se redirige: la URL manda (mejor para SEO). No hay aviso para cambiar: la bandera de la barra siempre está a la vista.
- Textos de la interfaz (botones, etiquetas, menús): `messages/es.json` y `messages/en.json`.
- Textos de proyectos: `content/` (campos `{ "es": "...", "en": "..." }`).
- Tono: el de [`02-perfil-profesional.md`](02-perfil-profesional.md) §7. Frases cortas; en inglés natural, no traducción literal.

### 5.1 Etiquetas fijas de la interfaz (base para `messages/`)

| Clave | ES | EN |
| --- | --- | --- |
| `nav.projects` | Proyectos | Projects |
| `nav.contact` | Contacto | Contact |
| `nav.switchLanguage` | Ver en inglés | View in Spanish |
| `timeline.title` | Trayectoria | Career |
| `timeline.intro` | De las pruebas automatizadas a construir productos completos. | From automated testing to building complete products. |
| `timeline.present` | Actualidad | Present |
| `timeline.kind.work` | Experiencia | Experience |
| `timeline.kind.education` | Formación | Education |
| `project.viewDetails` | Ver detalles del proyecto | View project details |
| `project.viewDemo` | Ver demo | Live demo |
| `project.viewVideo` | Ver video | Watch video |
| `project.viewCode` | Ver en GitHub | View on GitHub |
| `project.privateCode` | Código privado | Private code |
| `project.group.product` | Producto propio | Own product |
| `project.group.client` | Cliente | Client |
| `project.status.live` | En producción | Live |
| `project.status.done` | Terminado | Completed |
| `project.status.inProgress` | En desarrollo | In progress |
| `project.status.design` | En diseño | In design |
| `project.next` | Siguiente proyecto | Next project |
| `contact.title` | Hablemos | Let's talk |
| `common.skipToContent` | Saltar al contenido | Skip to content |
| `notFound.title` | Esta página no existe | This page doesn't exist |

La lista completa son `messages/es.json` y `messages/en.json`, y crece con cada sección (FE-03 a FE-07).
