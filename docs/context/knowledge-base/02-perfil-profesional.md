# 02 — Perfil profesional

[← Directorio](README.md)

Datos de Steven que el sitio puede mostrar. Fuentes: su hoja de vida (`Steven-Cardona-HV-ES.pdf`, entregada el 2026-12-22) y su perfil de LinkedIn. Lo que esté `[por confirmar]` no se publica hasta que Steven lo confirme. Estos datos pasan a `content/site.json` en FE-02.

**Nunca se publica:** documento de identidad, dirección, fotos personales, carta laboral ni certificados de afiliación. El número de WhatsApp sí se publica (decisión de Steven, 2026-12-31, D-31).

## 1. Identidad

| Campo | Valor |
| --- | --- |
| Nombre público | Steven Cardona (nombre completo: Steven Cardona Betancur) |
| Rol (titular del sitio) | ES: Ingeniero de Software Full-Stack · EN: Full-Stack Software Engineer |
| Especialidad | React y .NET Core (C#); versátil en Angular y Node |
| Frase del hero | ES: "Diseño y construyo aplicaciones web completas con React y .NET, y uso IA para resolver problemas reales." · EN: se escribe al aprobar el diseño |
| Datos del hero | +4 años desarrollando software, desde 2022 · +5 portales de clientes a su cargo en Platec · React, Next.js, Angular y .NET · IA dentro del producto (asistentes, lectura de documentos y voz) · Español nativo, inglés B2 avanzado |
| Ubicación pública | Cali, Colombia. Solo aparece en Trayectoria y Estudios, no en el banner (Steven, 2026-12-31) |
| Años de experiencia | +4 años (desarrollo de software desde junio de 2022) |
| Disponibilidad | ES: "Abierto a nuevos proyectos y oportunidades full stack." · EN: "Open to new projects and full-stack roles." |
| Idiomas | Español nativo · Inglés B2 avanzado |

## 2. Contacto y enlaces

| Canal | Valor |
| --- | --- |
| GitHub | <https://github.com/StevenCardona> |
| LinkedIn | <https://www.linkedin.com/in/stevencardona/> |
| Correo público | <stevencardona.2021@gmail.com> (es el de la hoja de vida; se publica en el sitio) |
| WhatsApp | **Se publica** con enlace directo al chat y un mensaje ya escrito (D-31). Número: +57 311 848 9480 |
| Hoja de vida (PDF) | Español e inglés, en `public/documents/cv/` (D-32), sin documento de identidad ni dirección. Los entregó Steven el 2026-12-31 (copias en `docs/design/wireframes/assets/documents/cv/`); incluyen su foto, teléfono y correo. Se descarga desde el banner y desde Contacto |
| Certificados de estudio | PDF o imagen, en `public/documents/certificates/`. Lista en §5.5; archivos `[por confirmar]` |
| Otras redes | Ninguna por ahora |

## 3. Resumen profesional (de la hoja de vida)

> Ingeniero de Software Full-Stack con +4 años de experiencia creando portales empresariales, desde el requerimiento hasta producción. Especialista en React y .NET Core (C#), versátil en Angular y Node. Mi paso por soporte de TI, QA y customer success me da una visión integral: entiendo al usuario y al negocio. Destaco por mi comunicación con el cliente y el uso estratégico de IA (Cursor, Claude) para entregar rápido y con calidad.

Es la fuente para la presentación (§4), la descripción SEO del inicio y la bio del perfil de GitHub. No se copia tal cual en el sitio: se adapta al tono de §7.

## 4. Presentación

Los tres textos que acompañan el recorrido del banner (KB 06 §2.1). Cada uno tiene título, subtítulo y lista, y sale de la hoja de vida: dicen quién es, sin frases de venta (D-38).

| Parada | Título y subtítulo | Lista |
| --- | --- | --- |
| Quién soy | **Quién soy.** Ingeniero de Software Full-Stack con más de 4 años creando portales empresariales. | Especialidad: React y .NET Core (C#), también Angular y Node.js · Qué hago: llevo cada proyecto del requerimiento a producción · De dónde vengo: soporte de TI, pruebas y customer success |
| Cómo uso la IA | **Cómo uso la IA.** Para entregar más rápido sin perder calidad. | En mi trabajo: planear, programar, revisar y diseñar mockups web y móviles · En los productos: documentos en AskAI, imágenes en CarLedger, calificación en PrepWise |
| Con clientes y equipos | **Con clientes y equipos.** Convierto necesidades del negocio en funcionalidades bien acotadas. | Clientes: requerimientos e ideas validadas temprano · Equipo: Product Owner, soporte, implementación y UI/UX · Liderazgo: operación y acompañamiento de estudiantes en un programa de mentoría · Documentación: técnica, notas de versión y manuales |

**Datos del banner:** +4 años de experiencia · +5 portales de clientes a su cargo · React y .NET (también Angular y Node.js) · IA en productos (documentos, voz y chat) · Inglés B2 profesional. El español nativo no se muestra (Steven, 2026-12-31).

### 4.1 IA que usa

Las herramientas las confirmó Steven (2026-12-31). El uso de cada una está `[por confirmar]`.

| Herramienta | Para qué |
| --- | --- |
| Claude Code | Planear, construir y probar |
| Cursor | Programar en el día a día |
| ChatGPT (Codex) | Revisar y pedir otra opinión |
| Gemini | Investigar y comparar |
| Antigravity | Prototipos y pantallas |
| Modelos locales | Datos que no deben salir |

### 4.2 Lo que está aprendiendo

Confirmado por Steven (2026-12-31): IA generativa, DevOps (CI/CD), gestión de proyectos y análisis de requerimientos.

## 5. Trayectoria (de la hoja de vida)

Fuente de la sección **Trayectoria** del inicio: una línea del tiempo (KB 05 §2, KB 06 §2.6). Los textos del sitio están en §5.4 y pasan a `content/timeline.json` en FE-02.

### 5.1 Experiencia

| Empresa | Cargo | Fechas | Modalidad | Lo principal |
| --- | --- | --- | --- | --- |
| Plataforma Tecnológica (Platec) | Ingeniero de Software Full-Stack | abr. 2026 – actualidad | Híbrido · Cali | Mantiene +5 portales para clientes (React, Angular, Node.js, C# .NET Core, SQL); corrige errores en producción; levanta requerimientos con clientes; mockups web y móviles con IA; documentación técnica y funcional |
| Plataforma Tecnológica (Platec) | Ingeniero de Software | jun. 2022 – mar. 2026 | Híbrido · Cali | Lideró la migración de un producto insignia (experiencia de usuario, rendimiento, mantenibilidad); APIs REST públicas y privadas con C# .NET Core, Entity Framework y SQL Server; trabajo con Product Owner, soporte, implementación y UI/UX; notas de versión y manuales |
| AntoEcom LLC | Appointment Setter & Closer | ago. 2025 – ene. 2026 | Remoto | Prospección y llamadas de venta de un programa de mentoría; +USD 8.000 en membresías nuevas y cerca de USD 6.000 en renovaciones |
| AntoEcom LLC | Customer Success & Program Manager | dic. 2024 – ene. 2026 | Remoto | Operación y experiencia de estudiantes de una mentoría (onboarding a offboarding); automatizaciones con Zapier, n8n, Airtable, Slack, Gmail y bot de WhatsApp; eventos presenciales |
| Globant | Test Automation Engineer (QA) | mar. 2022 – may. 2022 | Remoto · contrato temporal | Automatización de pruebas de UI y API para aplicaciones de Disney y ESPN (Selenium, Cypress, Rest Assured, Appium); Jenkins y GitHub Actions |

### 5.2 Formación

| Título | Institución | Fechas |
| --- | --- | --- |
| Tecnólogo en Análisis y Desarrollo de Software | Universidad del Valle, Cali | jun. 2021 – jul. 2024 |
| Técnico en Sistemas | SENA, Cali | jun. 2018 – dic. 2020 |
| Curso de Desarrollo de Software | Universidad Pontificia Bolivariana (virtual) | jun. 2021 – dic. 2021 |

### 5.3 Habilidades técnicas (hoja de vida)

| Área | Tecnologías |
| --- | --- |
| Frontend | React, TypeScript, JavaScript, React Native, Next.js, Angular, HTML, CSS, Tailwind, Bootstrap, shadcn |
| Backend | Node.js, Express, ASP.NET Core, C#, Entity Framework, APIs REST, WebSockets, Prisma ORM |
| Bases de datos | SQL Server, PostgreSQL, MongoDB, Supabase |
| Arquitectura y DevOps | Microservicios, SOLID, Git, Docker, Azure, GitHub Actions |
| Testing | Selenium, Cypress, Appium, Rest Assured, Page Object Model, Postman |
| Metodologías | Scrum, Kanban, desarrollo asistido por IA (Cursor, Antigravity, Claude), prompt engineering |

La sección **Qué sé hacer** muestra estas habilidades en ocho áreas, cada una con sus herramientas y el lugar donde Steven las ha usado. El **filtro por tecnología** solo muestra tecnologías de los proyectos del sitio. Las que solo se usaron en un empleo (por ejemplo Selenium, Appium o Azure) aparecen en Qué sé hacer y en Trayectoria, no en el filtro.

### 5.4 Textos de la línea del tiempo (es / en)

Escritos por el agente a partir de la hoja de vida (2026-12-22); cada dato sale de §5.1–§5.2. Orden del sitio: agrupada por empresa, como en LinkedIn, de la más reciente a la más antigua. Los cargos de una misma empresa van unidos por la línea y el tiempo total se **calcula** (D-37). AntoEcom se separa en sus dos cargos de §5.1. La formación va en Estudios. Textos en español vigentes: `docs/design/wireframes/assets/profile.js`.

| # | Tipo | Organización | Cargo ES · EN | Fechas | Lugar ES · EN |
| --- | --- | --- | --- | --- | --- |
| 1 | work | Plataforma Tecnológica (Platec) | Ingeniero de Software Full-Stack · Full-Stack Software Engineer | 2026-04 → actualidad | Cali · híbrido · Cali · hybrid |
| 2 | work | Plataforma Tecnológica (Platec) | Ingeniero de Software · Software Engineer | 2022-06 → 2026-03 | Cali · híbrido · Cali · hybrid |
| 3 | work | AntoEcom LLC | Customer Success, Program Manager y Closer · Customer Success, Program Manager and Closer | 2024-12 → 2026-01 | Remoto · Remote |
| 4 | work | Globant | Test Automation Engineer (QA) · Test Automation Engineer (QA) | 2022-03 → 2022-05 | Remoto · Remote |
| 5 | education | Universidad del Valle | Tecnólogo en Análisis y Desarrollo de Software · Software Analysis and Development Technologist | 2021-06 → 2024-07 | Cali |
| 6 | education | Universidad Pontificia Bolivariana | Curso de Desarrollo de Software · Software Development Course | 2021-06 → 2021-12 | Virtual · Online |
| 7 | education | SENA | Técnico en Sistemas · Systems Technician | 2018-06 → 2020-12 | Cali |

Con fechas iguales de inicio (2022-06 y 2021-06), el orden es el de la tabla.

**Resumen y logros por entrada:**

1. **Platec, Full-Stack**
   - Resumen. ES: "Mantengo más de cinco portales para clientes y llevo cada requerimiento de la conversación a producción." · EN: "I maintain five-plus client portals and take each requirement from the first conversation to production."
   - Logros:
     - ES: "Nuevas funcionalidades con React, Angular, Node.js y .NET" · EN: "New features with React, Angular, Node.js and .NET"
     - ES: "Diagnóstico y corrección de errores en producción" · EN: "Diagnosing and fixing production bugs"
     - ES: "Mockups web y móviles con IA para validar ideas temprano" · EN: "AI-made web and mobile mockups to validate ideas early"
   - Tecnologías: `react`, `angular`, `nodejs`, `dotnet`, `sql-server`.
2. **Platec, Ingeniero de Software**
   - Resumen. ES: "Lideré la migración de un producto insignia de la empresa y diseñé APIs REST para clientes y equipos internos." · EN: "I led the migration of the company's flagship product and designed REST APIs for clients and internal teams."
   - Logros:
     - ES: "Mejor experiencia, rendimiento y mantenibilidad tras la migración" · EN: "Better experience, performance and maintainability after the migration"
     - ES: "APIs públicas y privadas con .NET, Entity Framework y SQL Server" · EN: "Public and private APIs with .NET, Entity Framework and SQL Server"
     - ES: "Arquitectura definida junto a producto, soporte y UI/UX" · EN: "Architecture defined with product, support and UI/UX"
   - Tecnologías: `dotnet`, `aspnet-core`, `entity-framework`, `sql-server`.
3. **AntoEcom**
   - Resumen. ES: "En paralelo a la ingeniería, lideré la experiencia de los estudiantes de una mentoría y automaticé su operación." · EN: "Alongside engineering, I ran the student experience of a mentoring program and automated its operations."
   - Logros:
     - ES: "Acompañamiento de estudiantes de la inscripción a la salida" · EN: "Student support from enrolment to offboarding"
     - ES: "Automatizaciones con Zapier, n8n, Airtable, Slack y WhatsApp" · EN: "Automations with Zapier, n8n, Airtable, Slack and WhatsApp"
     - ES: "Más de USD 8.000 en membresías nuevas y cerca de USD 6.000 en renovaciones" · EN: "Over USD 8,000 in new memberships and about USD 6,000 in renewals"
   - Tecnologías: `n8n`, `zapier`, `airtable`.
4. **Globant**
   - Resumen. ES: "Automaticé pruebas de interfaz, API y móvil para aplicaciones de Disney y ESPN." · EN: "I automated UI, API and mobile tests for Disney and ESPN applications."
   - Logros:
     - ES: "Selenium, Cypress, Rest Assured y Appium" · EN: "Selenium, Cypress, Rest Assured and Appium"
     - ES: "Integración continua con Jenkins y GitHub Actions en equipos ágiles distribuidos" · EN: "Continuous integration with Jenkins and GitHub Actions in distributed agile teams"
   - Tecnologías: `selenium`, `cypress`, `appium`, `github-actions`.
5. **Universidad del Valle**
   - Resumen. ES: "Formación en análisis, diseño y desarrollo de software." · EN: "Training in software analysis, design and development."
6. **UPB**
   - Resumen. ES: "Curso virtual de desarrollo de software." · EN: "Online software development course."
7. **SENA**
   - Resumen. ES: "Mi primer paso en la tecnología." · EN: "My first step into tech."

### 5.5 Certificados

Leídos de la parte pública de su perfil de LinkedIn el 2026-12-31. Steven confirmó ese día que su LinkedIn está actualizado. Falta el PDF o la imagen de cada uno, y los que no aparezcan en la parte pública.

| Certificado | Emisor | Fecha |
| --- | --- | --- |
| React | HackerRank | Marzo de 2022 |
| JavaScript | HackerRank | Marzo de 2022 |
| SQL | HackerRank | Marzo de 2022 |
| Fundamentos de la seguridad informática | LinkedIn | Noviembre de 2020 |
| Redes y seguridad | SENA | Septiembre de 2020 |
| Controles y seguridad informática | SENA | Septiembre de 2020 |

## 6. Fortalezas que el sitio demuestra (con evidencia)

Cada fortaleza apunta a un proyecto real o a una experiencia de la hoja de vida (§5). No se agregan fortalezas sin evidencia.

| Fortaleza | Evidencia |
| --- | --- |
| Backend .NET en capas (WebApi → Application → Database/Infrastructure) | CarLedger, AskAI, PrepWise, prueba técnica WTW; APIs REST en Platec |
| React y Next.js en producción | Todos los destacados; portales en Platec |
| Angular | Prueba técnica WTW; portales en Platec |
| IA aplicada: RAG local, OCR, voz a texto, calificación con IA, lectura de documentos | AskAI (LM-Kit local en GPU de 4 GB), PrepWise (proveedor intercambiable LM-Kit / OpenAI / Anthropic), CarLedger (lectura de la tarjeta de propiedad) |
| Sitios para clientes reales | Asdeoccidente (Sanity), Ecuestriando, Ancestral Wisdom Journeys, Sanar Raíces |
| Animación y scroll | Landing Azura (GSAP) y este portafolio |
| Desarrollo guiado por specs con agentes de IA | Docs y specs de CarLedger, AskAI, PrepWise, Unblock |
| Calidad y pruebas | Automatización de pruebas en Globant (Disney, ESPN); pruebas en los productos |
| Del requerimiento a producción, con el cliente | Platec (levantamiento de requerimientos, soporte en producción); customer success en AntoEcom |
| Móvil | Meza mobile, apps Expo de práctica |
| Automatización | Flujos n8n; automatizaciones en AntoEcom (Zapier, n8n, Airtable) |

## 7. Tono de voz

- Primera persona, directo y cálido. Frases cortas (menos de 20 palabras).
- Concreto: "Lee la tarjeta de propiedad con IA y calcula el SOAT por ciudad" en lugar de "solución innovadora para vehículos".
- Los proyectos se cuentan desde el negocio: qué problema hay, qué resuelve y para quién. Los detalles técnicos van en su pantalla de arquitectura (D-36).
- Sin superlativos ni palabras vacías: *apasionado, innovador, experto, ninja, rockstar, de vanguardia, soluciones integrales*.
- Honesto con el estado: "en construcción", "límites conocidos", "hecho siguiendo un curso".
