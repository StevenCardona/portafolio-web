/* Steven's own content: AI tools, skills, learning, career and certificates. Source: docs/context/knowledge-base/02-perfil-profesional.md */
window.PROFILE = {
  /* [logo in assets/brand, name, what for] */
  aiTools: [
    ['claudecode', 'Claude Code', 'Planear, construir y probar'],
    ['cursor', 'Cursor', 'Programar en el día a día'],
    ['codex', 'Codex', 'Revisar y pedir otra opinión'],
    ['gemini', 'Gemini', 'Investigar y comparar'],
    ['antigravity', 'Antigravity', 'Prototipos y pantallas'],
    ['', 'Modelos locales', 'Datos que no deben salir'],
  ],

  /* [area, how I use it, tools, where] */
  skills: [
    ['Interfaces', 'Lo que hago a diario: componentes, formularios, estado, consultas y animación, en computador y celular.', ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Angular', 'Tailwind CSS', 'shadcn/ui', 'TanStack Query', 'React Hook Form', 'Zod', 'Zustand', 'Redux', 'GSAP', 'Bootstrap'], 'Platec, CarLedger, PrepWise y dos sitios de clientes'],
    ['Servidor y APIs', 'Diseño APIs REST por capas, con permisos, validaciones y documentación.', ['C#', 'ASP.NET Core', 'Entity Framework', 'Node.js', 'Express', 'WebSockets', 'JWT', 'Clerk', 'Swagger'], 'Platec, CarLedger, AskAI, Order Flow y Meza'],
    ['Datos', 'Modelo la información, escribo consultas y cuido las migraciones.', ['SQL Server', 'PostgreSQL', 'MongoDB', 'Redis', 'Supabase', 'Neon', 'Prisma', 'Drizzle', 'Sequelize'], 'Platec, Order Flow, Hire Route y Meza'],
    ['Inteligencia artificial', 'La integro en productos: preguntas sobre documentos, lectura de imágenes, voz a texto y evaluación de respuestas.', ['OpenAI', 'Anthropic', 'Gemini', 'LM-Kit', 'RAG', 'OCR', 'Vercel AI SDK', 'Vapi'], 'AskAI, PrepWise, CarLedger y Hire Route'],
    ['Móvil', 'Construyo aplicaciones para iOS y Android con la base de React.', ['React Native', 'Expo', 'NativeWind', 'Expo Router', 'SQLite'], 'Meza y tres aplicaciones de práctica'],
    ['Pruebas', 'Empecé en calidad: automaticé pruebas de interfaz, API y móvil antes de ser full-stack.', ['Selenium', 'Cypress', 'Appium', 'Rest Assured', 'Postman', 'xUnit', 'Vitest', 'Jest'], 'Globant, para aplicaciones de Disney y ESPN'],
    ['Entrega', 'Versiono, reviso y publico con integración continua.', ['Git', 'GitHub Actions', 'Docker', 'Azure', 'Vercel', 'Jenkins', 'Scrum', 'Kanban'], 'Platec, Globant y CarLedger'],
    ['Automatización', 'Conecto herramientas para quitar trabajo repetitivo a los equipos.', ['n8n', 'Zapier', 'Airtable', 'Slack', 'WhatsApp'], 'AntoEcom'],
  ],

  learning: [
    ['IA generativa', 'Agentes, herramientas y respuestas que se puedan comprobar.'],
    ['DevOps y CI/CD', 'Que cada cambio se pruebe y se publique solo.'],
    ['Gestión de proyectos', 'Planear, priorizar y mantener a todos en la misma página.'],
    ['Análisis de requerimientos', 'Convertir una necesidad en algo que se pueda construir.'],
  ],

  /* Months as YYYY-MM; no end means today. Newest first. */
  career: [
    { company: 'Plataforma Tecnológica (Platec)', place: 'Cali, híbrido', roles: [
      { title: 'Ingeniero de Software Full-Stack', start: '2026-04', summary: 'Mantengo más de cinco portales para clientes y llevo cada requerimiento de la conversación a producción.',
        points: ['Nuevas funcionalidades con React, Angular, Node.js y .NET', 'Diagnóstico y corrección de errores en producción', 'Prototipos web y móviles con IA para validar ideas temprano'], tech: ['React', 'Angular', 'Node.js', '.NET', 'SQL Server'] },
      { title: 'Ingeniero de Software', start: '2022-06', end: '2026-03', summary: 'Lideré la migración de un producto insignia de la empresa y diseñé APIs REST para clientes y equipos internos.',
        points: ['Mejor experiencia, rendimiento y mantenibilidad tras la migración', 'APIs públicas y privadas para clientes y equipos internos', 'Arquitectura definida junto a producto, soporte y diseño'], tech: ['C#', 'ASP.NET Core', 'Entity Framework', 'SQL Server'] },
    ] },
    { company: 'AntoEcom LLC', place: 'Remoto, en paralelo a la ingeniería', roles: [
      { title: 'Appointment Setter y Closer', start: '2025-08', end: '2026-01', summary: 'Atendí las llamadas de venta de un programa de mentoría.',
        points: ['Más de USD 8.000 en membresías nuevas', 'Cerca de USD 6.000 en renovaciones'], tech: [] },
      { title: 'Customer Success y Program Manager', start: '2024-12', end: '2026-01', summary: 'Lideré la experiencia de los estudiantes y automaticé la operación del programa.',
        points: ['Acompañamiento de cada estudiante, de la inscripción a la salida', 'Eventos presenciales y seguimiento del grupo'], tech: ['n8n', 'Zapier', 'Airtable', 'Slack', 'WhatsApp'] },
    ] },
    { company: 'Globant', place: 'Remoto, contrato temporal', roles: [
      { title: 'Test Automation Engineer (QA)', start: '2022-03', end: '2022-05', summary: 'Automaticé pruebas de interfaz, API y móvil para aplicaciones de Disney y ESPN.',
        points: ['Integración continua en equipos ágiles distribuidos'], tech: ['Selenium', 'Cypress', 'Rest Assured', 'Appium', 'Jenkins', 'GitHub Actions'] },
    ] },
  ],

  /* Read from the public part of LinkedIn and confirmed by Steven on 2026-12-31. The PDF or image of each one is pending. */
  certificates: [
    ['React', 'HackerRank', 'Marzo de 2022'],
    ['JavaScript', 'HackerRank', 'Marzo de 2022'],
    ['SQL', 'HackerRank', 'Marzo de 2022'],
    ['Fundamentos de la seguridad informática', 'LinkedIn', 'Noviembre de 2020'],
    ['Redes y seguridad', 'SENA', 'Septiembre de 2020'],
    ['Controles y seguridad informática', 'SENA', 'Septiembre de 2020'],
  ],
};
