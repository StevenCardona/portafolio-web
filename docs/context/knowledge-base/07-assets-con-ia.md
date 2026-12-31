# 07 — Assets con IA y grabaciones

[← Directorio](README.md) · Formatos, tamaños y scripts: [`../assets/pipeline.md`](../assets/pipeline.md) · Dónde se usa cada asset: [`06-experiencia-inmersiva.md`](06-experiencia-inmersiva.md)

Steven no tiene cuentas de pago en herramientas de IA. Todo se hace con **planes gratuitos**, combinando varias herramientas para sumar créditos.

---

## 1. Herramientas recomendadas (revisado de nuevo el 2026-12-22, al iniciar AS-01)

Los límites gratuitos cambian seguido. Esta revisión se hizo con varias fuentes secundarias que coinciden entre sí; Google y Adobe no publican todas las cifras. El contador real lo ve Steven dentro de cada herramienta, y manda sobre esta tabla.

| Rol | Herramienta | Por qué | Límite gratis (2026-12-22) |
| --- | --- | --- | --- |
| **Imágenes clave** (principal) | **Gemini app** (Nano Banana) — gemini.google.com | Gratis con cuenta de Google, muy buena consistencia al editar una imagen con otra como referencia | Sin cifra publicada desde mayo de 2026: el límite es por cómputo, se renueva cada ~5 horas y tiene un tope semanal. Las imágenes gastan más que el chat. La última cifra publicada era ~20 imágenes al día |
| **Video entre dos frames** (principal) | **Google Flow** (Veo 3.1 Lite) — labs.google/fx/tools/flow | Modo **Frames to Video** con frame inicial y final, clips de 4, 6 u 8 s; misma cuenta de Google | **50 créditos diarios**, que no se acumulan. Un clip de Veo 3.1 Lite cuesta 10 créditos, así que salen **~5 clips por día**. Fast y Quality pueden no estar en el plan gratis. En horas pico (~14:00–17:00 UTC, **9:00–12:00 en Colombia**) el video gratis puede no estar disponible |
| **Video de respaldo** (sin marca de agua) | **Adobe Firefly** (image-to-video) — firefly.adobe.com | Frame inicial y final opcionales, clips de ~5 s, MP4 sin marca de agua | Créditos "limitados", sin cifra publicada. Un clip de 5 s gasta muchos créditos (250–500 según la resolución), así que alcanza para **pocos clips**: se usa solo si Flow falla |
| **Tercera opción** | **Kling** — klingai.com | Muy buena calidad de movimiento, soporta frame inicial y final | ~66 créditos diarios, pero **con marca de agua y 720p** en el plan gratis: solo sirve si la marca queda fuera del recorte |
| **Usada para la escena del estudio** | **Higgsfield** (CLI, modelos `muse_image_2_0` y Wan 2.7) | Acepta frame inicial y final; permite ver el costo antes de generar | Revisado el 2026-12-31: la cuenta gratis llegó con **10 créditos** (quedan 0,74). Wan 2.7 de 5 s a 720p cuesta 7,5. Kling 3.0 y Seedance (2.0 Mini y 2.6 Flash) piden plan de pago |

**Kling, revisado el 2026-12-31:** la cuenta conectada por MCP es gratuita y tiene **0 créditos**.

**Recomendación:** usar **las tres primeras**. Gemini para las imágenes, Flow para el video principal y Firefly como respaldo (o para comparar). Kling solo si las otras no dan un buen resultado y la marca de agua se puede recortar. Abrir las cuentas con el mismo correo de Google donde se pueda.

Herramientas locales (gratis): **ffmpeg** (extraer y optimizar frames y videos), **OBS Studio** o **Playwright** (grabar las apps reales), **Squoosh** o el script del repo (optimizar imágenes). Se instalan en GH-01 / AS-01.

## 2. Qué assets necesita el sitio

| # | Asset | Cómo se hace | Quién | Spec |
| --- | --- | --- | --- | --- |
| 1 | **Escena del estudio** (noche, sin persona y amanecer) | IA: tres imágenes fijas → recorte por planos (§3) | Agente | AS-01 |
| 2 | **Fondos de sección** (ciudad, costa, biblioteca) | Recortes de la misma escena | Agente | AS-01 |
| 4 | **Preview de cada destacado** (video de 6–10 s en bucle) | **Grabación real de la app** (nunca IA): OBS o Playwright con un guion de clics | Agente (con las apps corriendo) + Steven revisa | AS-02 |
| 5 | **Póster de cada preview** | Primer frame del preview | Agente | AS-02 |
| 6 | **Capturas para el caso de estudio** (3–6 por proyecto) | Capturas reales | Agente | AS-02 |
| 7 | **Video completo del demo** (1–3 min, para proyectos con `demo: video`) | Grabación real con narración opcional, subida a YouTube (no listado) o como archivo | Steven graba; agente prepara guion | AS-02 |
| 8 | **Imagen de ambiente por proyecto** (opcional) | IA (Gemini) con el tema del proyecto, o fotos reales del cliente | Steven | AS-02 |
| 9 | **Imágenes para compartir (Open Graph)** | Se generan por código con el nombre y color de cada página | Agente | FE-09 |
| 10 | **Íconos de tecnologías** | Simple Icons (SVG) + SVG propios para los que no existan (LM-Kit, Neon si falta) | Agente | FE-02 |

**Regla:** las pantallas de las apps siempre son reales. La IA solo genera la habitación del banner y sus fondos. Nunca una captura falsa de una app.

## 3. La escena del estudio (D-30)

Reemplaza la secuencia del objeto en capas, descartada por Steven el 2026-12-31. Son **tres imágenes fijas** generadas en Higgsfield con `muse_image_2_0` a 2K (0,25 créditos cada una). Quedan 0,74 créditos.

| Imagen | Para qué | Prompt |
| --- | --- | --- |
| `night-muse.png` | Escena con la persona de espaldas | Photorealistic cinematic wide photograph, 16:9, eye-level camera perfectly straight-on and symmetrical. A software engineer seen from behind, seated in a black ergonomic chair at a long dark walnut desk, inside a dark luxury high-rise penthouse at night. Only the back of the head, headphones and shoulders are visible, as a dark silhouette in the lower centre of the frame. In front of the person, one very large flat monitor stands exactly in the centre, facing the camera squarely as a clean horizontal rectangle, its upper two thirds fully unobstructed above the head. One vertical monitor stands to its left and one medium horizontal monitor to its right, both also facing the camera squarely, clearly separated from each other. All three screens show only a flat, uniform, plain pale blue light, completely blank. Behind the desk, a floor-to-ceiling panoramic window wall with thin black frames: an anonymous modern coastal city at night, elegant illuminated residential towers along a curved beach, the dark ocean with reflections of warm lights, deep blue sky. Warm amber accent light from a small desk lamp and a hidden shelf light on the right, faint cool glow from the screens on the desk. Mechanical keyboard, a notebook, a coffee mug, a small plant. Dark, calm, focused, expensive mood; rich blacks, amber and deep navy palette, shallow haze, 35mm lens, ultra detailed. No text, no logos, no recognisable landmarks. |
| `clean-muse.png` | La misma habitación sin la persona | Edit the reference photo: remove the person, the headphones and the office chair completely. Rebuild what was behind them: the full uninterrupted pale blue central monitor, its stand, the full keyboard, the desk mat, the walnut desk edge and the dark rug. Keep everything else exactly identical: same camera, framing, monitors, window, city, sea, plants, shelves, lamp, lighting and colours, pixel-aligned with the reference. |
| `dawn-muse.png` | La misma habitación al amanecer, para Contacto | Edit the reference photo: the same penthouse studio, same camera and framing, now at dawn after a night of work. Nobody is in the room and the office chair is gone. The three monitors are switched off, dark glass. Through the window the same coastal city and sea at first light: a soft amber and rose glow on the horizon fading up into deep blue, a few building lights still on, calm sea reflecting the warm sky. The room stays dark, with gentle warm light touching the desk. Photorealistic, cinematic, calm. No text, no logos. |

Los originales (2736 × 1536) están en `assets-src/studio/`, fuera de git: son la única copia sin comprimir y no se pueden volver a generar iguales. Las pantallas se pidieron de un azul plano para recortarlas; la persona se recortó de la primera imagen. Resultado en `docs/design/wireframes/assets/studio/`: estudio 0,31 MB, persona 0,05 MB, amanecer 0,30 MB. En FE-01 el recorte pasa a un script del repo.

**Criterios:** ciudad que no se reconozca · persona genérica, sin rostro · sin texto ni logos · mismas posiciones en las tres imágenes.

## 4. Previews de los proyectos (grabaciones reales)

| Proyecto | Cómo se corre | Qué se graba (6–10 s) |
| --- | --- | --- |
| CarLedger | API .NET + web Next.js en local, datos de prueba | Foto de tarjeta → datos leídos → vehículo con sus vencimientos |
| AskAI | API .NET con GPU + web Vite en local | Pregunta → pasos visibles → respuesta escribiéndose |
| PrepWise | API .NET + web Next.js en local | Pegar oferta → parámetros detectados → pregunta → feedback |
| Asdeoccidente | Sitio en producción | Scroll por el inicio y una página interna |
| Ecuestriando | Sitio en producción | Scroll por el inicio en vista móvil |
| Unblock | — | Sin preview: diagrama de arquitectura animado |

Reglas de grabación: ventana de 1440 × 900 (o 390 × 844 para móvil), sin datos personales reales, sin notificaciones ni barras del sistema, cursor visible solo si ayuda a entender, 30 fps.

## 5. Checklist de lo que Steven entrega

- [ ] Cuentas creadas: Google (Gemini + Flow), Adobe (Firefly); Kling opcional
- [ ] Hojas de vida en PDF (español e inglés) y certificados
- [ ] Videos completos de demo (proyectos con `demo: video`), si quiere narrarlos
- [ ] Imágenes de ambiente o fotos reales de clientes (opcional)
- [ ] Confirmación de que las capturas no muestran datos personales
