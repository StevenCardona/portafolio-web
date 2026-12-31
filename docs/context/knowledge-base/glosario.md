# Glosario

[← Directorio](README.md)

Un concepto, un nombre. Los nombres de la columna "Código" son los únicos que se usan en archivos, tipos, componentes y claves de contenido. Una palabra nueva se agrega aquí antes de usarla en el código.

| Español (sitio y docs) | Código | Qué es |
| --- | --- | --- |
| Proyecto | `project` | Cualquier trabajo que aparece en el sitio (destacado, laboratorio) |
| Destacado | `featured` | Proyecto que tiene capítulo en la galería y caso de estudio |
| Grupo | `group` | `product` · `client` · `lab` · `learning` ([`03-proyectos.md`](03-proyectos.md) §1) |
| Producto | `product` | Producto propio full stack |
| Cliente | `client` | Sitio hecho para un cliente |
| Laboratorio / práctica | `lab` · `labProject` | App de práctica propia |
| Aprendizaje / repo de aprendizaje | `learning` · `learningRepo` | Repositorio de cursos o ejercicios agrupados por tecnología |
| Capítulo | `chapter` | Panel a pantalla completa de un destacado dentro de la galería |
| Galería | `projectGallery` | La sección horizontal con los capítulos |
| Caso de estudio | `caseStudy` | Página de detalle de un destacado |
| Demo | `demo` | Enlace principal para ver el proyecto: `live` (URL), `video` (video completo) o `none` |
| Preview | `preview` | Video corto en bucle (o imagen) que se ve dentro del capítulo |
| Póster | `poster` | Imagen fija que se muestra antes de que cargue un video |
| Captura | `screenshot` | Imagen real de la app usada en el caso de estudio |
| Estado | `status` | `live` (en producción) · `done` (terminado) · `in-progress` (en desarrollo) · `design` (en diseño) |
| Tecnología | `technology` | Un elemento del stack (`stack.json`), con id, nombre, categoría e ícono |
| Categoría de tecnología | `technologyCategory` | `frontend` · `backend` · `data` · `ai` · `mobile` · `devops` · `tooling` |
| Stack | `stack` | Lista de ids de tecnologías de un proyecto |
| Acento | `accent` | Color propio de un proyecto, usado en su capítulo y su caso |
| Secuencia | `sequence` | Serie de imágenes (frames) que se pintan en el canvas según el scroll |
| Frame | `frame` | Una imagen de la secuencia |
| Tramo | `beat` | Rango de progreso de scroll (0–1) en el que pasa algo |
| Capa | `layer` | Cada parte en la que se abre el objeto del hero: `interface` · `api` · `data` · `ai` |
| Etiqueta de capa | `layerLabel` | Texto con línea guía que nombra una capa durante el hero |
| Sección fija | `pinnedSection` | Sección que se queda en pantalla mientras el scroll avanza su animación |
| Revelado | `reveal` | Entrada simple de un elemento al aparecer en pantalla |
| Manifiesto | `manifesto` | Párrafo de presentación de Steven |
| Cifra | `stat` | Número calculado del contenido (proyectos, tecnologías, repos) |
| Parada | `stop` | Cada pantalla del estudio en la que se detiene la cámara |
| Página de proyecto | `projectPage` | Página propia de un destacado: su estudio, sus pantallas y sus capturas |
| Sitio | `site` | Datos globales de Steven (`site.json`) |
| Idioma | `locale` | `es` · `en` |
| Cambio de idioma | `languageSwitch` | Botón con bandera y código del otro idioma |
| Tema (claro / oscuro) | `colorScheme` | Apariencia del sitio: `light` · `dark`. No confundir con `theme`, que son los colores de un proyecto |
| Colores del proyecto | `theme` | Acento y superficie de un proyecto, uno por cada `colorScheme` |
| Trayectoria | `timeline` | La sección con la línea del tiempo (`timeline.json`) |
| Entrada de la trayectoria | `timelineEntry` | Un cargo o un estudio: tipo (`work` · `education`), organización, cargo, fechas, resumen, logros, tecnologías |
| Texto localizado | `localizedText` | Objeto `{ "es": "...", "en": "..." }` en el contenido |
