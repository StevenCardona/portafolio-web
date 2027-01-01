# Glosario

[← Directorio](README.md)

Un concepto, un nombre. Los nombres de la columna "Código" son los únicos que se usan en archivos, tipos, componentes y claves de contenido. Una palabra nueva se agrega aquí antes de usarla en el código.

| Español (sitio y docs) | Código | Qué es |
| --- | --- | --- |
| Proyecto | `project` | Cualquier trabajo que aparece en el sitio (destacado, laboratorio) |
| Destacado | `featured` | Proyecto que tiene capítulo en la galería y página propia |
| Grupo | `group` | `product` · `client` · `lab` · `learning` ([`../content/architecture.md`](../content/architecture.md) §3.2) |
| Producto | `product` | Producto propio full stack |
| Cliente | `client` | Sitio hecho para un cliente |
| Práctica | `lab` | App de práctica propia o prueba técnica |
| Aprendizaje | `learning` | Proyecto de curso o ejercicios |
| Capítulo | `chapter` | Panel a pantalla completa de un destacado dentro de la galería |
| Galería | `projectGallery` | La sección horizontal con los capítulos |
| Demo | `demo` | Enlace principal para ver el proyecto: `live` (URL), `video` (video completo) o `none` |
| Preview | `preview` | Video corto en bucle (o imagen) que se ve dentro del capítulo |
| Póster | `poster` | Imagen fija que se muestra antes de que cargue un video |
| Captura | `screenshot` | Imagen real de la app usada en su capítulo y su página |
| Estado | `status` | `live` (en producción) · `done` (terminado) · `in-progress` (en desarrollo) · `design` (en diseño) |
| Tecnología | `technology` | Un elemento del stack (`stack.json`), con id, nombre, categoría e ícono |
| Categoría de tecnología | `technologyCategory` | `frontend` · `backend` · `data` · `ai` · `mobile` · `devops` · `tooling` |
| Stack | `stack` | Lista de ids de tecnologías de un proyecto |
| Acento | `accent` | Color propio de un proyecto, usado en su capítulo y su página |
| Estudio | `studio` | La escena de noche con los tres monitores y la cámara que la recorre |
| Fondo | `scenery` | La capa fija de imágenes detrás de toda la página |
| Sección fija | `pinnedSection` | Sección que se queda en pantalla mientras el scroll avanza su animación |
| Revelado | `reveal` | Entrada simple de un elemento al aparecer en pantalla |
| Barra lateral | `sideBar` | El único menú del sitio; en celular va abajo |
| Parada | `stop` | Cada pantalla del estudio en la que se detiene la cámara |
| Página de proyecto | `projectPage` | Página propia de un destacado: su estudio, sus pantallas y sus capturas |
| Sitio | `site` | Datos globales de Steven (`site.json`) |
| Idioma | `locale` | `es` · `en` |
| Cambio de idioma | `languageSwitch` | Botón con bandera y código del otro idioma |
| Colores del proyecto | `theme` | Acento y superficie de un proyecto |
| Trayectoria | `timeline` | La sección con la línea del tiempo (`timeline.json`) |
| Entrada de la trayectoria | `timelineEntry` | Un cargo o un estudio: tipo (`work` · `education`), organización, cargo, fechas, resumen, logros, tecnologías |
| Texto localizado | `localizedText` | Objeto `{ "es": "...", "en": "..." }` en el contenido |
