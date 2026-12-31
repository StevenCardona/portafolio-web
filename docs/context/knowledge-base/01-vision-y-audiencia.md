# 01 — Visión y audiencia

[← Directorio](README.md)

## 1. Objetivo

Mostrar, en menos de dos minutos de scroll, que Steven **construye productos web completos con IA**, de la interfaz al modelo, y que lo hace con un **nivel visual y técnico alto**. El propio portafolio es la primera prueba: una página inmersiva, rápida y bien hecha demuestra la habilidad antes de leer una sola línea.

Tres metas medibles:

1. **Impacto:** el visitante recuerda el hero y la galería de proyectos (efecto "¿cómo hicieron esto?").
2. **Evidencia:** cada afirmación tiene un enlace: demo o video, caso de estudio y código en GitHub.
3. **Acción:** el visitante sabe cómo contactarlo en un clic desde cualquier punto.

## 2. Audiencia

| Quién | Qué busca | Qué debe encontrar rápido |
| --- | --- | --- |
| Reclutador técnico | Señales de seniority, stack, proyectos reales | Stack, proyectos destacados con demo, enlace a GitHub, contacto |
| Líder técnico / CTO | Cómo piensa y cómo trabaja | Casos de estudio (arquitectura, decisiones, límites), sección "Cómo trabajo con IA", calidad del código |
| Cliente potencial (sitios, productos) | Que sepa construir algo como lo suyo | Sitios de clientes en vivo, resultados visuales, contacto directo |
| Otros desarrolladores | Inspiración, código | Repos ordenados, README claros |

Idioma: el público es hispanohablante y global. El sitio abre en español y tiene inglés completo.

## 3. Qué debe sentir el visitante

- **Asombro controlado:** cinematográfico pero sobrio, como una página de producto premium. Nada de efectos de feria.
- **Confianza:** todo funciona, carga rápido, se ve perfecto en el celular, se navega con teclado.
- **Autenticidad:** no parece una plantilla ni un sitio "hecho por IA". Tiene un punto de vista propio (ver [`../../design/DESIGN.md`](../../design/DESIGN.md) §4).

## 4. Principios

1. **Pocos momentos fuertes.** Un hero memorable, una galería horizontal impecable y revelados de texto bien coreografiados. Cada efecto está en el storyboard ([`06-experiencia-inmersiva.md`](06-experiencia-inmersiva.md)) o no existe.
2. **Lo importante primero.** Los 6 proyectos destacados dominan; el laboratorio y el aprendizaje son secundarios y compactos.
3. **Evidencia, no adjetivos.** Nada de "experto apasionado". Se muestra: demo, código, decisiones, límites conocidos.
4. **Liviano.** Si un efecto rompe el presupuesto de [`08-seo-y-rendimiento.md`](08-seo-y-rendimiento.md), se simplifica o se quita.
5. **Accesible.** Todo el contenido existe en el HTML en orden de lectura; con movimiento reducido el sitio funciona completo y sin animaciones de scroll.
6. **Fácil de mantener.** Agregar un proyecto es crear una carpeta en `content/projects/` con sus archivos ([`../content/workflow.md`](../content/workflow.md)).

## 5. Qué no es

- No es un blog (backlog de fase 2).
- No tiene backend, base de datos, login ni panel de administración.
- No tiene formulario de contacto en la v1 (enlace `mailto:` y redes).
- No usa un CMS: los datos viven en archivos versionados con git.
- No usa 3D en tiempo real (WebGL) en la v1: el efecto 3D viene de la secuencia de imágenes generada con IA.
- No muestra métricas inventadas (visitas, usuarios, % de mejora) que no estén documentadas en el proyecto.
