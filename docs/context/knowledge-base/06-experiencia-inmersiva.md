# 06 — Experiencia inmersiva (storyboard)

[← Directorio](README.md) · Implementación: [`../frontend/motion.md`](../frontend/motion.md) · Assets: [`07-assets-con-ia.md`](07-assets-con-ia.md) · Presupuesto: [`08-seo-y-rendimiento.md`](08-seo-y-rendimiento.md)

Este documento es el **contrato de la experiencia**: cada efecto que existe en el sitio está aquí, con su tramo de scroll. Un efecto que no está aquí no se construye (regla de oro). Los porcentajes son de la sección (0 % = la sección entra fija, 100 % = la sección se suelta). FE-00 convierte este documento en storyboard visual y wireframes. Los números se afinan en cada spec, midiendo.

---

## 1. Ideas que guían todo

Tercera versión del 2026-12-31 (D-30, D-35, D-36, D-38 a D-40), **aprobada por Steven**. Se ve funcionando en [`../../design/wireframes/home.html`](../../design/wireframes/home.html) y en [`project.html`](../../design/wireframes/project.html).

1. **De la noche al amanecer.** La página empieza en el estudio de Steven, de noche, frente al mar. Un solo fondo fijo se funde de una escena a la siguiente (noche, ciudad, costa) y termina en la misma ventana al amanecer, en Contacto. Ninguna sección empieza ni termina con una línea de corte (D-39).
2. **El scroll es la cámara.** Bajar avanza; subir devuelve. Nada se reproduce solo, salvo los videos de los proyectos.
3. **Un efecto fuerte por sección.** El resto se queda quieto para que se lea.
4. **Lo que se ve es de Steven.** Las pantallas cuentan su perfil y sus proyectos; lo que aún es un diseño se dice. La conversación del equipo es un ejemplo. La IA solo generó la habitación.
5. **Movimiento con peso:** entradas con `expo.out` y `power3.out`; nada rebota ni parpadea.

## 2. Escritorio (≥ 861 px)

### 2.1 Banner — "La cámara entra en la pantalla" (fijo, ~500 vh)

| Parada | Cámara | Texto |
| --- | --- | --- |
| Entrada | Escena completa: persona de espaldas, tres monitores, ciudad y mar | Nombre, rol, frase, botones y datos |
| 1 | Se acerca al monitor vertical: un editor de código con su perfil en `steven.ts` | "Quién soy" |
| 2 | Pasa a las seis IA que usa, cada una con su logo | "Cómo uso la IA" |
| 3 | Cruza hasta el chat del equipo: una duda de un cliente, de la pregunta a la entrega | "Con clientes y equipos" |
| 4 | Entra en el monitor central; la persona sale del cuadro y el monitor ya es la página | "Proyectos": los diez destacados |

El texto (título, subtítulo y lista) ocupa su propia columna a la izquierda, y las pantallas que no son protagonistas se atenúan en cada parada. La primera parada se lee completa antes de los 600 px de scroll: uno o dos gestos. Los tramos exactos están en `docs/design/wireframes/assets/home.js`.

La escena son dos planos (estudio con pantallas transparentes y persona). El contenido de los monitores es HTML, por eso se lee nítido con cualquier zoom. El chat de equipo es un ejemplo, con nombres inventados y sin el logo de ninguna aplicación.

### 2.2 Secciones

| Sección | Efecto protagonista |
| --- | --- |
| Proyectos destacados | Recorrido horizontal fijo. El fondo toma el color de cada proyecto; la captura entra más lento que el texto. Índice abajo para saltar |
| Qué sé hacer | Los títulos suben desde detrás de un borde y las herramientas llegan una tras otra, sobre las luces de la ciudad desenfocadas |
| Explora por tecnología | Las tarjetas se mueven a su nuevo lugar al filtrar |
| Trayectoria | La línea se dibuja con el scroll y enciende cada cargo; la de una misma empresa no se corta |
| Estudios y certificados | Las tarjetas entran escalonadas |
| Contacto | La ventana del banner al amanecer, con un acercamiento inverso |

### 2.9 Página de proyecto

Usa la misma cámara y la misma escena del banner, con el contenido de cada pantalla cambiado (KB 05 §3).

| Momento | Qué pasa |
| --- | --- |
| Llegada | Se abre en otra pestaña con el estudio completo y el proyecto en las pantallas |
| Recorrido | Pantalla izquierda (el proyecto) → pantalla derecha (cómo está hecho) → monitor central, que se vuelve la página |
| Capturas y detalle técnico | Revelado simple al entrar; el índice lateral queda fijo y marca la sección |
| Siguiente proyecto | Bloque con el color del siguiente |

### 2.10 Detalles globales

- **Scroll suave** (Lenis) en escritorio. En dispositivos táctiles, scroll nativo.
- **Grano** sutil sobre el fondo (textura fija, no animada, opacidad ~4 %).
- **Barra lateral** fija (abajo en celular); no hay cabecera.
- **Sin cursor personalizado** en la v1 (afecta la accesibilidad y suele verse a plantilla).
- **Solo tema oscuro** (D-41).
- **Cambio de idioma:** navega a la misma página en el otro idioma y conserva la sección en la que estaba la persona (el ancla).

## 3. Celular y tablet vertical (≤ 860 px)

| Sección | Cambio |
| --- | --- |
| Banner | Mismo recorrido, centrado en cada pantalla y con el texto abajo (~400 vh) |
| Proyectos | Sin scroll horizontal: capítulos apilados, cada uno con su color |
| Filtro | Cada fila de tecnologías se desliza con el dedo |
| Página de proyecto | Mismo recorrido, centrado en cada pantalla (~400 vh) |
| Menú | Barra inferior con los mismos siete accesos |

## 4. Movimiento reducido (`prefers-reduced-motion: reduce`)

- No se fija ninguna sección ni hay scroll horizontal o suave.
- El banner muestra la escena completa y, debajo, los tres textos del recorrido. En la página de proyecto, el contenido de las pantallas se lee debajo como texto normal.
- Todo el contenido aparece visible desde el inicio, en el mismo orden.
- Los videos muestran su póster con un botón de reproducir.

## 5. Qué NO se hace

- Pantalla de carga que bloquee el contenido.
- Scroll secuestrado que impida bajar o subir a la velocidad del usuario (se usa scrub, nunca saltos forzados entre secciones).
- Animaciones que se repiten en bucle sin que el usuario haga nada (salvo los previews de video).
- Sonido.
- Efectos de "glitch", partículas, texto con degradado arcoíris, tarjetas de vidrio por todas partes.
- Más de un efecto protagonista por sección.
