/* How each featured project is built. Every fact comes from the code or the technical docs of its repository (checked on 2026-12-31).
   how: [title, text] steps of the user. parts: [name, technology, text] from the screen to the data.
   tools: [technologies, what for]. ai and quality: [title, text]; without ai, that section is not shown. */
window.DETAILS = {
  carledger: {
    how: [
      ['Una foto', 'Tomas una foto de la tarjeta de propiedad y la IA lee los datos del vehículo.'],
      ['Tú confirmas', 'Revisas cada campo. Si lo escrito no coincide con la tarjeta, el vehículo no se crea.'],
      ['Registras el día a día', 'Gasolina, gastos, ingresos, mantenimientos y cuotas de los conductores.'],
      ['Ves el resultado', 'La aplicación calcula lo que cuesta, lo que deja y lo que está por vencer.'],
    ],
    parts: [
      ['Aplicación web', 'Next.js', 'Pantallas para computador y celular. Muestra los datos; no hace cálculos.'],
      ['API', 'ASP.NET Core', 'Recibe cada petición, comprueba quién la hace y llama al caso de uso que corresponde.'],
      ['Reglas del negocio', 'C#', 'Vencimientos, costos por kilómetro, depreciación y cuotas, en funciones que se prueban solas.'],
      ['Datos', 'PostgreSQL en Neon', 'Vehículos, movimientos y personas. Los documentos se guardan cifrados.'],
      ['Lectura con IA', 'LM-Kit, OpenAI o Anthropic', 'Convierte la foto de un documento en datos ordenados.'],
    ],
    tools: [
      ['Next.js, React y TypeScript', 'Las pantallas y la navegación'],
      ['Tailwind CSS y shadcn/ui', 'Estilos y componentes'],
      ['TanStack Query', 'Pedir datos a la API y mantenerlos al día'],
      ['React Hook Form y Zod', 'Formularios y validación'],
      ['i18n', 'Todos los textos en un solo lugar'],
      ['Clerk y JWT', 'Registro, inicio de sesión y permiso en cada petición'],
      ['Entity Framework y PostgreSQL', 'Modelo de datos, consultas y migraciones'],
      ['Swagger y Serilog', 'Documentación de la API y registro de lo que ocurre'],
    ],
    ai: [
      ['Lee documentos', 'Extrae los datos de la tarjeta de propiedad desde una foto o un PDF.'],
      ['No decide sola', 'Su respuesta debe cumplir un formato fijo, y la persona confirma cada campo antes de guardar.'],
      ['Se puede cambiar', 'Funciona con un modelo local o con OpenAI y Anthropic, sin tocar el resto de la aplicación.'],
    ],
    quality: [
      ['Pruebas automáticas', 'xUnit para las reglas y los casos de uso, y Vitest para la web.'],
      ['Revisión en cada cambio', 'GitHub Actions compila, prueba y busca paquetes vulnerables.'],
      ['Cada quien ve lo suyo', 'Todas las consultas se filtran por la cuenta que inició sesión.'],
      ['Datos personales', 'Documentos y campos sensibles se cifran antes de guardarse.'],
    ],
  },

  askai: {
    how: [
      ['Se suben los documentos', 'Un administrador carga los PDF. Los escaneados pasan por reconocimiento de texto.'],
      ['Alguien pregunta', 'Escribe o dicta la pregunta como si hablara con una persona.'],
      ['AskAI busca y responde', 'Encuentra los fragmentos que sirven y redacta la respuesta palabra por palabra.'],
      ['Queda en el historial', 'Cada persona puede renombrar, etiquetar o borrar sus conversaciones.'],
    ],
    parts: [
      ['Chat web', 'React', 'La conversación, el historial y la administración de documentos y usuarios.'],
      ['API', 'ASP.NET Core', 'Sesiones, permisos y respuestas que llegan en vivo mientras se escriben.'],
      ['Casos de uso', 'C#', 'Una clase por acción: subir un documento, preguntar, dictar o borrar.'],
      ['Datos', 'PostgreSQL en Neon', 'Usuarios, documentos y conversaciones.'],
      ['IA local', 'LM-Kit', 'Modelos de lenguaje, búsqueda, lectura y voz en la misma máquina.'],
    ],
    tools: [
      ['React, TypeScript y Vite', 'La aplicación de chat'],
      ['Tailwind CSS', 'Estilos'],
      ['React Router y TanStack Query', 'Navegación y datos de la API'],
      ['C# y .NET', 'La API y las reglas'],
      ['Entity Framework y PostgreSQL', 'Datos y migraciones'],
      ['LM-Kit', 'Ejecutar los modelos de IA sin servicios externos'],
      ['Scalar y Serilog', 'Documentación de la API y registro de lo que ocurre'],
    ],
    ai: [
      ['Responde con fuentes propias', 'Busca primero en los documentos y solo usa lo que encuentra. Si no hay nada, lo dice.'],
      ['Lee escaneos', 'Reconoce el texto de las páginas que son solo una imagen.'],
      ['Entiende la voz', 'Convierte el dictado en texto. El audio no se guarda.'],
      ['Todo queda en casa', 'Ningún documento ni pregunta sale a un servicio externo.'],
    ],
    quality: [
      ['Pruebas automáticas', 'xUnit para casos de uso y seguridad, y Vitest para la web.'],
      ['Seguridad revisada', 'Protecciones contra los riesgos de OWASP para aplicaciones web y para IA.'],
      ['Preguntas con trampa', 'Se probó con intentos de sacarle instrucciones internas o hacerle cambiar de tema.'],
      ['Conversaciones privadas', 'Cada persona solo ve las suyas.'],
    ],
  },

  prepwise: {
    how: [
      ['Pegas la oferta', 'La IA detecta nivel, tecnologías e idioma, y tú corriges lo que haga falta.'],
      ['Eliges la práctica', 'Número de preguntas y mezcla entre abiertas y cerradas.'],
      ['Respondes', 'Escribes o dictas. Tus respuestas se guardan mientras avanzas.'],
      ['Recibes tu resultado', 'Puntaje, comentarios por pregunta, guía de estudio y tu avance entre intentos.'],
    ],
    parts: [
      ['Aplicación web', 'Next.js', 'Ofertas, evaluaciones y evolución, en español y en inglés.'],
      ['API', 'ASP.NET Core', 'Sesiones, permisos y casos de uso por contexto.'],
      ['Trabajos en segundo plano', '.NET', 'Generar y calificar toma tiempo: se hace en una cola y la pantalla avisa al terminar.'],
      ['Datos', 'PostgreSQL en Neon', 'Ofertas, evaluaciones, respuestas y etiquetas, con búsqueda de texto.'],
      ['IA', 'LM-Kit, OpenAI o Anthropic', 'Analiza la oferta, crea las preguntas y califica las respuestas.'],
    ],
    tools: [
      ['Next.js, React y TypeScript', 'Las pantallas y la navegación'],
      ['Tailwind CSS y shadcn/ui', 'Estilos y componentes'],
      ['TanStack Query', 'Datos de la API y espera de los trabajos en curso'],
      ['React Hook Form y Zod', 'Formularios y validación'],
      ['Recharts', 'La gráfica de evolución'],
      ['i18n', 'Español e inglés'],
      ['Entity Framework y PostgreSQL', 'Datos, búsqueda y migraciones'],
      ['Scalar y Serilog', 'Documentación de la API y registro de lo que ocurre'],
    ],
    ai: [
      ['Analiza la oferta', 'Cada dato que detecta lleva un nivel de confianza.'],
      ['Crea las preguntas', 'Según el nivel, el enfoque y las tecnologías de esa oferta.'],
      ['Califica y explica', 'Un puntaje de 0 a 100 y un comentario por respuesta.'],
      ['Arma la guía', 'Temas por reforzar y conceptos para buscar.'],
    ],
    quality: [
      ['Pruebas automáticas', 'xUnit para reglas, casos de uso y seguridad, y Vitest para la web.'],
      ['Sin pistas', 'Las respuestas correctas no salen de la API hasta terminar la evaluación.'],
      ['La oferta es solo texto', 'Lo que alguien pega se trata como dato, nunca como una orden para la IA.'],
      ['Uso controlado', 'Límites por persona para que nadie sature la IA.'],
    ],
  },

  asdeoccidente: {
    how: [
      ['La asociación edita', 'Entra a su editor y cambia textos, tarifas, fotos o documentos.'],
      ['Publica', 'El sitio se actualiza solo, sin pedir ayuda a un desarrollador.'],
      ['El visitante encuentra lo suyo', 'Escuela, equinoterapia, ferias, trámites, sede, socios y directorio.'],
      ['Pregunta', 'Cada consulta abre WhatsApp o el correo.'],
    ],
    parts: [
      ['Sitio público', 'Next.js', 'Una página por servicio, con su propio detalle para cada evento.'],
      ['Editor de contenido', 'Sanity', 'Vive en el mismo sitio, con acceso para la asociación.'],
      ['Directorio', 'Excel', 'La asociación sube su hoja de cálculo y el sitio la convierte en una tabla.'],
      ['Contacto y ubicación', 'WhatsApp y Google Maps', 'Presentes en todas las páginas.'],
    ],
    tools: [
      ['Next.js, React y TypeScript', 'Páginas rápidas que Google puede leer'],
      ['Sanity', 'Todo el contenido, editable sin tocar código'],
      ['Tailwind CSS y shadcn/ui', 'Estilos y componentes'],
      ['TanStack Query', 'Leer el contenido desde el navegador'],
      ['Google Maps', 'Cómo llegar a la sede'],
      ['SEO técnico', 'Mapa del sitio, metadatos y datos estructurados'],
    ],
    quality: [
      ['Visible en Google', 'Preguntas frecuentes, escuela y organización descritas con datos estructurados.'],
      ['Contenido real', 'Tarifas, teléfonos y textos vienen del editor, no del código.'],
      ['Editor protegido', 'Solo entra quien tiene cuenta.'],
      ['Pensado para el celular', 'Mismo contenido y menú propio en pantallas pequeñas.'],
    ],
  },

  ecuestriando: {
    how: [
      ['Alguien llega con una duda', '¿Clases para mi hijo? ¿Equinoterapia? El inicio lo orienta al programa que necesita.'],
      ['Entiende el programa', 'Qué es, a quién le sirve, cómo funciona y qué preguntan otras familias.'],
      ['Conoce el club', 'La sede, el equipo y los eventos.'],
      ['Escribe', 'Un toque abre WhatsApp con el mensaje listo.'],
    ],
    parts: [
      ['Sitio público', 'Next.js', 'Inicio, escuela, equinoterapia, nosotros, eventos y contacto.'],
      ['Secciones reutilizables', 'React', 'Un catálogo propio de piezas: cada página se arma combinándolas.'],
      ['Contacto y ubicación', 'WhatsApp y Google Maps', 'Al final de cada página, sin formularios.'],
    ],
    tools: [
      ['Next.js, React y TypeScript', 'Páginas rápidas que Google puede leer'],
      ['Tailwind CSS y shadcn/ui', 'Estilos y componentes, con el diseño cálido del club'],
      ['TanStack Query', 'Manejo de datos en el navegador'],
      ['Google Maps', 'Cómo llegar al club'],
      ['SEO técnico', 'Mapa del sitio, imagen para compartir y datos estructurados'],
    ],
    quality: [
      ['Visible en Google', 'La organización y las preguntas frecuentes van como datos estructurados.'],
      ['Se comparte bien', 'El enlace muestra su propia imagen en redes y WhatsApp.'],
      ['Un solo sistema visual', 'Colores, letras y botones salen del mismo lugar en todo el sitio.'],
    ],
  },

  orderflow: {
    how: [
      ['El vendedor crea el pedido', 'Elige cliente, productos y método de envío.'],
      ['El sistema calcula', 'Comprueba existencias, suma impuestos y fija el precio de ese momento.'],
      ['El pedido avanza', 'Cada estado solo permite el paso que sigue. Se cancela solo si no ha salido.'],
      ['El administrador mide', 'Ventas en el tiempo, por categoría, por ciudad y productos más vendidos.'],
    ],
    parts: [
      ['Panel web', 'React', 'Pedidos, clientes, catálogo, usuarios y tablero de ventas.'],
      ['API', 'Node y Express', 'Recibe la petición, comprueba el rol y ejecuta el caso de uso.'],
      ['Reglas del negocio', 'TypeScript', 'Totales, existencias y cambios de estado, separados de la base de datos.'],
      ['Datos', 'PostgreSQL', 'Pedidos, clientes y catálogo.'],
      ['Memoria rápida y avisos', 'Redis y Socket.IO', 'Guarda las consultas repetidas y emite un aviso cuando un pedido cambia.'],
    ],
    tools: [
      ['React, TypeScript y Vite', 'El panel web'],
      ['Tailwind CSS y shadcn/ui', 'Estilos y componentes'],
      ['TanStack Query y Zustand', 'Datos de la API y estado de la sesión'],
      ['React Router', 'Navegación entre secciones'],
      ['React Hook Form y Zod', 'Formularios y validación'],
      ['Recharts', 'Las gráficas del tablero'],
      ['Prisma y PostgreSQL', 'Datos y migraciones'],
      ['Redis', 'Acelerar los productos más consultados'],
      ['JWT', 'Sesión y permisos por rol'],
    ],
    quality: [
      ['Pruebas automáticas', '47 archivos de prueba con Jest en la API.'],
      ['Sin pedidos repetidos', 'Si la misma petición llega dos veces, se guarda un solo pedido.'],
      ['Dos roles', 'El vendedor gestiona pedidos y clientes. Solo el administrador cambia catálogo y usuarios.'],
      ['Puerta protegida', 'Contraseñas cifradas y límite de intentos.'],
    ],
  },

  hireroute: {
    how: [
      ['Subes tu hoja de vida', 'En PDF, junto con la oferta que te interesa.'],
      ['La IA las compara', 'Qué tan bien encajan, tus fortalezas, lo que falta y los riesgos.'],
      ['Practicas', 'Pruebas técnicas y preguntas de entrevista hechas para esa oferta.'],
      ['Guardas el proceso', 'Cada versión de tu hoja de vida queda con su análisis.'],
    ],
    parts: [
      ['Aplicación web', 'Next.js', 'Página pública y tablero personal.'],
      ['Acciones del servidor', 'Next.js', 'Leen el PDF, guardan la postulación y piden el análisis.'],
      ['Cuentas', 'Clerk', 'Registro, inicio de sesión y rutas privadas.'],
      ['Datos y archivos', 'Supabase', 'Postulaciones, evaluaciones y las hojas de vida en PDF.'],
      ['Análisis con IA', 'OpenAI o Gemini', 'El proveedor se elige en un solo lugar.'],
    ],
    tools: [
      ['Next.js, React y TypeScript', 'La aplicación completa'],
      ['Tailwind CSS y shadcn/ui', 'Estilos y componentes'],
      ['Framer Motion', 'Animaciones'],
      ['React Hook Form y Zod', 'Formularios y validación'],
      ['TanStack Query', 'Datos en el navegador'],
      ['i18n', 'Textos traducibles'],
      ['Clerk', 'Cuentas'],
      ['Supabase y PostgreSQL', 'Datos y archivos'],
    ],
    ai: [
      ['Compara', 'Lee la hoja de vida y la oferta, y devuelve un análisis con estructura fija.'],
      ['Evalúa', 'Crea pruebas técnicas y revisa las respuestas.'],
      ['Se puede cambiar', 'OpenAI y Gemini cumplen el mismo contrato, así que cambiar de uno a otro no toca las pantallas.'],
    ],
    quality: [
      ['Datos validados', 'Formularios y respuestas de la IA pasan por un esquema antes de guardarse.'],
      ['Rutas privadas', 'El tablero solo abre con sesión iniciada.'],
      ['Errores claros', 'La persona recibe un mensaje útil y los detalles técnicos se quedan en el servidor.'],
    ],
  },

  meza: {
    how: [
      ['El equipo entra a su turno', 'Cada empleado inicia sesión y confirma su ingreso.'],
      ['El mesero toma el pedido', 'Asigna la mesa y arma la orden desde el celular.'],
      ['La cocina la recibe', 'Aparece al instante, la prepara y marca la ronda como lista.'],
      ['El administrador ve todo', 'Mesas, personal, menú y pedidos desde la web.'],
    ],
    parts: [
      ['Aplicación móvil', 'React Native y Expo', 'Un panel para meseros y otro para cocina.'],
      ['Panel web', 'Next.js', 'Empleados, mesas, menú, pedidos, pagos y permisos.'],
      ['Servicio de acceso', 'Node y Express', 'Usuarios, roles, permisos y contraseñas.'],
      ['Servicio del restaurante', 'Node, Express y Socket.IO', 'Mesas y pedidos, con avisos en tiempo real.'],
      ['Datos', 'PostgreSQL', 'Una sola base, con sus cambios controlados desde un único paquete.'],
    ],
    tools: [
      ['React Native, Expo y NativeWind', 'La aplicación móvil y sus estilos'],
      ['Next.js y React', 'El panel web'],
      ['Tailwind CSS y shadcn/ui', 'Estilos y componentes de la web'],
      ['TanStack Query y Zustand', 'Datos de las APIs y sesión'],
      ['React Hook Form y Zod', 'Formularios y contratos compartidos'],
      ['Socket.IO', 'Avisos entre sala, cocina y administración'],
      ['Prisma y PostgreSQL', 'Datos y migraciones'],
      ['JWT y Resend', 'Sesión y correo para recuperar la contraseña'],
      ['Turborepo', 'Web, servicios y paquetes en un mismo repositorio'],
    ],
    quality: [
      ['Permisos por rol', 'Mesero, cocina y administración ven solo lo que les corresponde.'],
      ['Un solo contrato', 'La web y los servicios comparten los mismos tipos y validaciones.'],
      ['Sesión segura', 'Si la sesión vence, la aplicación se desconecta y limpia los datos.'],
    ],
  },

  wtw: {
    how: [
      ['Creas la tarea', 'Nombre, persona asignada, prioridad, fecha y etiquetas.'],
      ['Avanza', 'De pendiente a en progreso y luego a completada. No se puede saltar un paso.'],
      ['Filtras', 'Por persona, estado y prioridad. La vista se conserva al recargar.'],
    ],
    parts: [
      ['Aplicación web', 'Angular', 'Un módulo para tareas y otro para usuarios.'],
      ['API', '.NET', 'Recibe la petición y responde siempre con el mismo formato.'],
      ['Servicios', 'C#', 'Las reglas y validaciones del negocio.'],
      ['Datos', 'SQL Server', 'Usuarios y tareas. Prioridad, fecha y etiquetas se guardan como JSON.'],
    ],
    tools: [
      ['Angular y TypeScript', 'La aplicación web'],
      ['RxJS', 'Llamadas a la API'],
      ['Tailwind CSS', 'Estilos'],
      ['C# y .NET', 'La API y las reglas'],
      ['Entity Framework y SQL Server', 'Datos, migraciones y filtros sobre JSON'],
    ],
    quality: [
      ['Capas separadas', 'Pantalla, reglas y datos se pueden cambiar por separado.'],
      ['Errores uniformes', 'La API los devuelve con un formato único y la pantalla los muestra.'],
      ['Publicado', 'Web y API están en línea, con la base de datos versionada.'],
    ],
  },

  unblock: {
    how: [
      ['Mide tu nivel', 'Escucha, habla, lectura y escritura, cada una por separado.'],
      ['Arma tu camino', 'Mundos con situaciones reales del trabajo en tecnología.'],
      ['Practicas a diario', 'Ejercicios cortos según tu nivel y tu rol.'],
      ['Repasas lo que fallas', 'Cada error vuelve como un repaso hasta dominarlo.'],
    ],
    parts: [
      ['Aplicación web', 'Next.js, en diseño', 'Instalable en el celular, con las pantallas ya diseñadas.'],
      ['API', 'Node y Express', 'Decide niveles, puntajes y avances. Las pantallas solo los muestran.'],
      ['Tareas en segundo plano', 'Node', 'Lo que toma tiempo se procesa aparte, sin hacer esperar.'],
      ['Datos', 'PostgreSQL en Neon', 'Con pgvector, para buscar por significado.'],
      ['Puerta de IA', 'Gemini y Groq', 'Un único punto para todas las llamadas a modelos.'],
    ],
    tools: [
      ['TypeScript', 'Un solo lenguaje en todo el proyecto'],
      ['Node y Express', 'La API'],
      ['Zod', 'El contrato que comparten la API y las pantallas'],
      ['Drizzle, PostgreSQL y Neon', 'Datos y migraciones'],
      ['pgvector', 'Búsqueda por significado'],
      ['Scalar', 'Documentación de la API'],
      ['Turborepo', 'API y paquetes en un mismo repositorio'],
    ],
    ai: [
      ['Crea ejercicios', 'A la medida del nivel y del rol de cada persona.'],
      ['Evalúa respuestas abiertas', 'Lo que tiene una única respuesta se califica sin IA.'],
      ['Se mide', 'Cada llamada registra modelo, tiempo y costo estimado.'],
    ],
    quality: [
      ['Pruebas automáticas', 'Vitest en la API, los contratos y los datos.'],
      ['Revisión en cada cambio', 'GitHub Actions revisa y prueba antes de unir.'],
      ['Respuestas validadas', 'Lo que devuelve la IA debe cumplir un formato antes de usarse.'],
      ['Límites de uso', 'La API controla cuántas peticiones acepta.'],
    ],
  },
};
