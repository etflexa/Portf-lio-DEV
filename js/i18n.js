/* ==========================================================================
   Eduardo Teixeira — Portfólio v2
   Internacionalização (pt-BR / en-US / es-ES).

   Como funciona:
   - PHRASES: pares [pt, en, es] para nós de texto e atributos (alt, aria-label,
     placeholder, data-words, title e meta content). O texto em português é a
     chave original; os blocos com HTML inline usam BLOCKS por chave.
   - Os textos originais em pt-BR são guardados na primeira execução. Trocar de
     idioma reaplica o conteúdo a partir deles, então sempre é possível voltar
     para o português.
   ========================================================================== */

(function () {
  'use strict';

  /* Textos simples: [pt, en, es] */
  const PHRASES = [
    /* Navegação e ações */
    ["Sobre", "About", "Sobre mí"],
    ["Experiência", "Experience", "Experiencia"],
    ["Projetos", "Projects", "Proyectos"],
    ["Formação", "Education", "Formación"],
    ["Contato", "Contact", "Contacto"],
    ["Currículo", "Resume", "CV"],
    ["Baixar currículo", "Download resume", "Descargar CV"],
    ["Baixar currículo em PDF", "Download resume (PDF)", "Descargar CV (PDF)"],
    ["Ver projetos", "View projects", "Ver proyectos"],
    ["Ver ao vivo", "View live", "Ver en vivo"],
    ["Ver todos os repositórios", "View all repositories", "Ver todos los repositorios"],
    ["Agente no GitHub", "Agent on GitHub", "Agente en GitHub"],
    ["Monitor no GitHub", "Monitor on GitHub", "Monitor en GitHub"],
    ["Enviar mensagem", "Send message", "Enviar mensaje"],
    ["Pular para o conteúdo", "Skip to content", "Saltar al contenido"],
    ["Abrir menu", "Open menu", "Abrir menú"],
    ["Voltar ao topo", "Back to top", "Volver arriba"],
    ["Redes profissionais", "Professional networks", "Redes profesionales"],
    ["Redes sociais", "Social networks", "Redes sociales"],
    ["Navegação principal", "Main navigation", "Navegación principal"],
    ["Resumo profissional", "Professional summary", "Resumen profesional"],
    ["Principais resultados", "Key results", "Principales resultados"],
    ["Certificações e idiomas", "Certifications & languages", "Certificaciones e idiomas"],
    ["Idioma", "Language", "Idioma"],
    ["Idiomas", "Languages", "Idiomas"],

    /* Hero */
    ["Disponível para oportunidades", "Available for opportunities", "Disponible para oportunidades"],
    ["Full Stack & IA", "Full Stack & AI", "Full Stack & IA"],
    ["Full Stack e IA; Automação e ERP; Agentes de IA; Visão Computacional.", "Full Stack and AI; Automation and ERP; AI Agents; Computer Vision.", "Full Stack e IA; Automatización y ERP; Agentes de IA; Visión Computacional."],
    ["Full Stack & IA|Automação & ERP|Agentes de IA|Visão Computacional", "Full Stack & AI|Automation & ERP|AI Agents|Computer Vision", "Full Stack & IA|Automatización & ERP|Agentes de IA|Visión Computacional"],
    ["anos de experiência", "years of experience", "años de experiencia"],
    ["menos tempo em processos manuais", "less time on manual processes", "menos tiempo en procesos manuales"],
    ["menos atendimentos não finalizados", "fewer unfinished support requests", "menos solicitudes sin finalizar"],
    ["formações em TI pela UNIFAP", "IT degrees from UNIFAP", "formaciones en TI en la UNIFAP"],
    ["IA aplicada", "Applied AI", "IA aplicada"],
    ["ID_001 / PERFIL", "ID_001 / PROFILE", "ID_001 / PERFIL"],
    ["online", "online", "en línea"],
    ["Perfil", "Profile", "Perfil"],
    ["IA aplicada à segurança", "AI applied to security", "IA aplicada a la seguridad"],

    /* Sobre */
    ["Código, produto e negócio na mesma mesa — com um pouco de estética de anime no caminho.", "Code, product and business at the same table — with a touch of anime aesthetics along the way.", "Código, producto y negocio en la misma mesa — con un poco de estética anime en el camino."],
    ["Automação", "Automation", "Automatización"],
    ["Foco", "Focus", "Enfoque"],
    ["Macapá – AP · Remoto", "Macapá – AP · Remote", "Macapá – AP · Remoto"],
    ["Ciência da Computação + Pós em Projetos de IA (UNIFAP)", "Computer Science + Postgraduate in AI Projects (UNIFAP)", "Ciencias de la Computación + Posgrado en Proyectos de IA (UNIFAP)"],
    ["Full Stack · IA aplicada · Automação", "Full Stack · Applied AI · Automation", "Full Stack · IA aplicada · Automatización"],
    ["4+ anos (2021–2025) + freelance desde 2026", "4+ years (2021–2025) + freelance since 2026", "4+ años (2021–2025) + freelance desde 2026"],
    ["Português nativo · Inglês intermediário", "Native Portuguese · Intermediate English", "Portugués nativo · Inglés intermedio"],
    ["Aberto a oportunidades", "Open to opportunities", "Abierto a oportunidades"],
    ["“Código é ferramenta para resolver problemas.”", "“Code is a tool for solving problems.”", "“El código es una herramienta para resolver problemas.”"],

    /* Experiência */
    ["Da automação financeira em ERP a agentes de IA — entregas reais, com impacto medido.", "From financial automation in ERP to AI agents — real deliveries with measurable impact.", "De la automatización financiera en ERP a agentes de IA — entregas reales, con impacto medido."],
    ["04/2026 — Atual", "04/2026 — Present", "04/2026 — Actual"],
    ["09/2026 — Atual", "09/2026 — Present", "09/2026 — Actual"],
    ["Voluntário", "Volunteer", "Voluntario"],
    ["Efetivo", "Full-time", "Tiempo completo"],
    ["Estágio", "Internship", "Prácticas"],
    ["Administrativo", "Administrative", "Administrativo"],
    ["Autônomo · Macapá, AP", "Self-employed · Macapá, AP", "Autónomo · Macapá, AP"],
    ["Desenvolvedor Full Stack & Especialista em Automação", "Full Stack Developer & Automation Specialist", "Desarrollador Full Stack y Especialista en Automatización"],
    ["Analista de Cibersegurança Júnior", "Junior Cybersecurity Analyst", "Analista de Ciberseguridad Junior"],
    ["Desenvolvedor Web Júnior", "Junior Web Developer", "Desarrollador Web Junior"],
    ["Estagiário de TI", "IT Intern", "Becario de TI"],
    ["Auxiliar Administrativo · Almoxarife", "Administrative Assistant · Warehouse Keeper", "Auxiliar Administrativo · Almacenero"],
    ["Segurança", "Security", "Seguridad"],
    ["Suporte", "Support", "Soporte"],
    ["Operações", "Operations", "Operaciones"],
    ["Financeiro", "Finance", "Finanzas"],
    ["Compras", "Purchasing", "Compras"],
    ["Estoque", "Inventory", "Inventario"],
    ["Análise de logs", "Log analysis", "Análisis de logs"],
    ["Criptografia", "Cryptography", "Criptografía"],
    ["Análise de vulnerabilidades", "Vulnerability analysis", "Análisis de vulnerabilidades"],
    ["Agentes de IA", "AI Agents", "Agentes de IA"],

    /* Projetos */
    ["Produto, engenharia e IA na prática — com links para ver ao vivo ou explorar o código.", "Product, engineering and AI in practice — with links to view live or explore the code.", "Producto, ingeniería e IA en la práctica — con enlaces para ver en vivo o explorar el código."],
    ["Agente de Licitações", "Tender Agent", "Agente de Licitaciones"],
    ["Pipeline de Dados e Churn", "Data Pipeline & Churn", "Pipeline de Datos y Churn"],
    ["IA · Visão Computacional", "AI · Computer Vision", "IA · Visión Computacional"],
    ["IA · Agentes", "AI · Agents", "IA · Agentes"],
    ["Produto · Web", "Product · Web", "Producto · Web"],
    ["Dados · ML", "Data · ML", "Datos · ML"],
    ["Abrir o ViaScan em uma nova aba", "Open ViaScan in a new tab", "Abrir ViaScan en una nueva pestaña"],
    ["Abrir o WisdowKeeper em uma nova aba", "Open WisdowKeeper in a new tab", "Abrir WisdowKeeper en una nueva pestaña"],
    ["Abrir o MacaPrice em uma nova aba", "Open MacaPrice in a new tab", "Abrir MacaPrice en una nueva pestaña"],
    ["Interface do ViaScan com envio de imagens, mapa de vias e análises recentes", "ViaScan interface with image upload, street map and recent analyses", "Interfaz de ViaScan con carga de imágenes, mapa de vías y análisis recientes"],
    ["Tela de login do WisdowKeeper com a ilustração do cavaleiro", "WisdowKeeper login screen with the knight illustration", "Pantalla de inicio de sesión de WisdowKeeper con la ilustración del caballero"],
    ["Landing page do MacaPrice com formulário de cadastro e proposta para compradores e fornecedores", "MacaPrice landing page with a signup form and pitch for buyers and suppliers", "Landing page de MacaPrice con formulario de registro y propuesta para compradores y proveedores"],
    ["Foto de Eduardo Teixeira, desenvolvedor Full Stack e IA", "Photo of Eduardo Teixeira, Full Stack & AI developer", "Foto de Eduardo Teixeira, desarrollador Full Stack e IA"],
    ["GitHub de Eduardo Teixeira", "Eduardo Teixeira's GitHub", "GitHub de Eduardo Teixeira"],
    ["LinkedIn de Eduardo Teixeira", "Eduardo Teixeira's LinkedIn", "LinkedIn de Eduardo Teixeira"],
    ["Canal no YouTube de Eduardo Teixeira", "Eduardo Teixeira's YouTube channel", "Canal de YouTube de Eduardo Teixeira"],
    ["Eduardo Teixeira — voltar ao início", "Eduardo Teixeira — back to top", "Eduardo Teixeira — volver al inicio"],

    /* Stack */
    ["Ferramentas que uso para tirar produto do papel e colocar em produção.", "Tools I use to take products from idea to production.", "Herramientas que uso para sacar un producto del papel y ponerlo en producción."],
    ["Dados", "Data", "Datos"],
    ["IA & Visão Computacional", "AI & Computer Vision", "IA y Visión Computacional"],
    ["Modelagem de dados", "Data modeling", "Modelado de datos"],
    ["Engenharia de Prompt", "Prompt Engineering", "Ingeniería de Prompts"],

    /* Formação */
    ["Base sólida em computação, com especialização voltada a projetos de inteligência artificial.", "A solid foundation in computing, with specialization in artificial intelligence projects.", "Una base sólida en computación, con especialización orientada a proyectos de inteligencia artificial."],
    ["Pós-graduação em Projetos em Inteligência Artificial", "Postgraduate in Artificial Intelligence Projects", "Posgrado en Proyectos de Inteligencia Artificial"],
    ["Bacharelado em Ciência da Computação", "Bachelor's in Computer Science", "Licenciatura en Ciencias de la Computación"],
    ["Universidade Federal do Amapá (UNIFAP)", "Federal University of Amapá (UNIFAP)", "Universidad Federal de Amapá (UNIFAP)"],
    ["Concluído em dez/2026", "Completed in Dec 2026", "Concluido en dic/2026"],
    ["Concluído em dez/2025", "Completed in Dec 2025", "Concluido en dic/2025"],
    ["Certificações & cursos", "Certifications & courses", "Certificaciones y cursos"],
    ["Otimizando LLMs com RAG", "Optimizing LLMs with RAG", "Optimizando LLMs con RAG"],
    ["Engenharia de Prompt e IA Generativa", "Prompt Engineering and Generative AI", "Ingeniería de Prompts e IA Generativa"],
    ["Desenvolvendo Chatbots", "Building Chatbots", "Desarrollando Chatbots"],
    ["Desenvolvimento Full Stack", "Full Stack Development", "Desarrollo Full Stack"],
    ["Análise de Dados", "Data Analysis", "Análisis de Datos"],
    ["O básico de Git e GitHub", "Git and GitHub Basics", "Conceptos básicos de Git y GitHub"],
    ["Lógica de Programação", "Programming Logic", "Lógica de Programación"],
    ["Português · Nativo", "Portuguese · Native", "Portugués · Nativo"],
    ["Inglês · Intermediário", "English · Intermediate", "Inglés · Intermedio"],

    /* Contato */
    ["Estou aberto a oportunidades Full Stack e IA, além de projetos freelance. Me chame pelo formulário ou pelas redes.", "I'm open to Full Stack and AI opportunities, as well as freelance projects. Reach out through the form or social networks.", "Estoy abierto a oportunidades Full Stack e IA, además de proyectos freelance. Escríbeme por el formulario o las redes."],
    ["Se você procura alguém que una desenvolvimento web, integrações, automação e IA aplicada — com experiência em produto e processos — me conte sobre o seu projeto. Respondo o mais breve possível.", "If you're looking for someone who combines web development, integrations, automation and applied AI — with product and process experience — tell me about your project. I'll reply as soon as possible.", "Si buscas a alguien que combine desarrollo web, integraciones, automatización e IA aplicada — con experiencia en producto y procesos — cuéntame sobre tu proyecto. Respondo lo antes posible."],
    ["Seu nome", "Your name", "Tu nombre"],
    ["voce@empresa.com", "you@company.com", "tu@empresa.com"],
    ["Seu e-mail", "Your email", "Tu correo"],
    ["Mensagem", "Message", "Mensaje"],
    ["Como posso te chamar?", "What should I call you?", "¿Cómo puedo llamarte?"],
    ["Conte um pouco sobre a oportunidade ou projeto...", "Tell me a bit about the opportunity or project...", "Cuéntame un poco sobre la oportunidad o el proyecto..."],
    ["E-mail", "Email", "Email"],
    ["Telefone", "Phone", "Teléfono"],
    ["Localização", "Location", "Ubicación"],
    ["Macapá, AP · Disponível para remoto", "Macapá, AP · Available for remote", "Macapá, AP · Disponible para remoto"],

    /* Rodapé */
    ["Desenvolvedor Full Stack & IA · Macapá, AP", "Full Stack & AI Developer · Macapá, AP", "Desarrollador Full Stack e IA · Macapá, AP"],
    ["Eduardo Teixeira Flexa. Todos os direitos reservados.", "Eduardo Teixeira Flexa. All rights reserved.", "Eduardo Teixeira Flexa. Todos los derechos reservados."],
    ["Feito com código, café e um pouco de anime.", "Made with code, coffee and a little anime.", "Hecho con código, café y un poco de anime."],

    /* Metadados e compartilhamento */
    ["Eduardo Teixeira | Desenvolvedor Full Stack & IA", "Eduardo Teixeira | Full Stack & AI Developer", "Eduardo Teixeira | Desarrollador Full Stack e IA"],
    ["Portfólio de Eduardo Teixeira, Desenvolvedor Full Stack e IA: React, Node.js, Python, Oracle NetSuite, automação, agentes de IA e visão computacional.", "Portfolio of Eduardo Teixeira, Full Stack & AI Developer: React, Node.js, Python, Oracle NetSuite, automation, AI agents and computer vision.", "Portafolio de Eduardo Teixeira, Desarrollador Full Stack e IA: React, Node.js, Python, Oracle NetSuite, automatización, agentes de IA y visión computacional."],
    ["Aplicações web, integrações e IA aplicada — do requisito à produção. Conheça meus projetos e experiências.", "Web applications, integrations and applied AI — from requirements to production. Explore my projects and experience.", "Aplicaciones web, integraciones e IA aplicada — de los requisitos a producción. Conoce mis proyectos y experiencia."],
    ["Portfólio de Eduardo Teixeira — software, automação e IA aplicada.", "Eduardo Teixeira's portfolio — software, automation and applied AI.", "Portafolio de Eduardo Teixeira — software, automatización e IA aplicada."],
    ["Portfólio de Eduardo Teixeira — Desenvolvedor Full Stack & IA", "Eduardo Teixeira's portfolio — Full Stack & AI Developer", "Portafolio de Eduardo Teixeira — Desarrollador Full Stack e IA"]
  ];

  /* Blocos com HTML inline (negrito, spans de destaque, listas e terminais). */
  const BLOCKS = {
    "hero.desc": {
      en: `I turn business needs into <strong>web applications</strong>, <strong>integrations</strong> and <strong>applied AI</strong>. More than 4 years building production software — from gathering requirements to delivery, focused on performance and measurable results.`,
      es: `Transformo necesidades de negocio en <strong>aplicaciones web</strong>, <strong>integraciones</strong> e <strong>IA aplicada</strong>. Más de 4 años construyendo software en producción — desde el levantamiento de requisitos hasta la entrega, con foco en rendimiento y resultados medibles.`
    },

    "about.kicker": {
      en: `01 / About me <span lang="ja">紹介</span>`,
      es: `01 / Sobre mí <span lang="ja">紹介</span>`
    },
    "about.title": {
      en: `About <span class="accent">me</span>`,
      es: `Sobre <span class="accent">mí</span>`
    },
    "about.p1": {
      en: `I'm a <strong>Full Stack</strong> developer with more than 4 years of experience, combining web engineering, automation and <strong>applied AI</strong>. I worked at Exact Consultoria (Grupo Foco Solution Provider), build my own products and currently balance freelance work with volunteer work in cybersecurity.`,
      es: `Soy desarrollador <strong>Full Stack</strong> con más de 4 años de experiencia, combinando ingeniería web, automatización e <strong>IA aplicada</strong>. Trabajé en Exact Consultoria (Grupo Foco Solution Provider), desarrollo productos propios y hoy compagino trabajo freelance con voluntariado en ciberseguridad.`
    },
    "about.p2": {
      en: `My work goes beyond code: I understand the business problem, design the solution and deliver software to production. I've automated financial routines in <strong>Oracle NetSuite</strong> with SuiteScript, cutting manual processing time by <strong>40%</strong>, and used <strong>AI agents</strong> to reduce unfinished support requests by <strong>50%</strong>.`,
      es: `Mi trabajo va más allá del código: entiendo el problema de negocio, diseño la solución y entrego software en producción. Ya automaticé rutinas financieras en <strong>Oracle NetSuite</strong> con SuiteScript, reduciendo en <strong>40%</strong> el tiempo de procesamiento manual, y usé <strong>agentes de IA</strong> para reducir en <strong>50%</strong> las solicitudes sin finalizar.`
    },
    "about.p3": {
      en: `I completed a postgraduate program in Artificial Intelligence Projects at UNIFAP and keep deepening my work in LLMs, RAG, agents and computer vision. I'm looking for opportunities as a <strong>Full Stack Developer</strong>, <strong>AI Engineer</strong> or in <strong>automation</strong> — remote or hybrid.`,
      es: `Completé el posgrado en Proyectos de Inteligencia Artificial en la UNIFAP y sigo profundizando en LLMs, RAG, agentes y visión computacional. Busco oportunidades como <strong>Desarrollador Full Stack</strong>, <strong>AI Engineer</strong> o en <strong>automatización</strong> — remoto o híbrido.`
    },

    "experience.kicker": {
      en: `02 / Experience <span lang="ja">経歴</span>`,
      es: `02 / Experiencia <span lang="ja">経歴</span>`
    },
    "experience.title": {
      en: `Experience`,
      es: `Experiencia`
    },
    "experience.freelance.bullets": {
      en: `<li>I build web and mobile applications with <strong>React, React Native and Node.js</strong> for external clients, from gathering requirements to post-launch support.</li>
                <li>I implement <strong>Python</strong> automations and API integrations to eliminate repetitive tasks and scale operations.</li>
                <li>I maintain legacy systems, fix business rules and ensure application integrity.</li>
                <li>I build responsive interfaces with TailwindCSS and manage the full delivery cycle.</li>`,
      es: `<li>Desarrollo aplicaciones web y móviles con <strong>React, React Native y Node.js</strong> para clientes externos, desde el levantamiento de requisitos hasta el soporte posterior a la entrega.</li>
                <li>Implemento automatizaciones con <strong>Python</strong> e integraciones de APIs para eliminar tareas repetitivas y ganar escala operativa.</li>
                <li>Mantengo sistemas legados, corrijo reglas de negocio y garantizo la integridad de las aplicaciones.</li>
                <li>Construyo interfaces responsivas con TailwindCSS y conduzco el ciclo completo de entrega.</li>`
    },
    "experience.focus.bullets": {
      en: `<li>Volunteer work with <strong>log analysis</strong>, <strong>cryptography</strong> and vulnerability analysis in web and mobile systems.</li>
                <li><strong>Red Team and Blue Team</strong> activities, plus studies of AI applied to information security.</li>`,
      es: `<li>Trabajo voluntario con <strong>análisis de logs</strong>, <strong>criptografía</strong> y análisis de vulnerabilidades en sistemas web y móviles.</li>
                <li>Actividades de <strong>Red Team y Blue Team</strong>, además de estudios de IA aplicada a la seguridad de la información.</li>`
    },
    "experience.exact-junior.bullets": {
      en: `<li>I automated financial routines in <strong>Oracle NetSuite</strong> with <strong>SuiteScript 1.0/2.0</strong> and integrated digital bank APIs — reducing manual processing time for payments and invoices by <strong>40%</strong>.</li>
                <li>I built REST APIs with <strong>Node.js and NestJS</strong> (MySQL/MongoDB), including the integration between the company's software and NetSuite — around <strong>40%</strong> more productivity and <strong>35%</strong> fewer operational errors.</li>
                <li>I built the mobile version of a CRM with <strong>React Native + NestJS</strong> and React components for e-commerce and multichannel communication (WhatsApp/Telegram).</li>
                <li>I refactored architectures, handled critical production fixes and optimized prompts and automations with the <strong>OpenAI API</strong>.</li>`,
      es: `<li>Automaticé rutinas financieras en <strong>Oracle NetSuite</strong> con <strong>SuiteScript 1.0/2.0</strong> e integré APIs de bancos digitales — reduciendo en <strong>40%</strong> el tiempo de procesamiento manual de pagos y cobros.</li>
                <li>Construí APIs REST con <strong>Node.js y NestJS</strong> (MySQL/MongoDB), incluida la integración entre el software de la empresa y NetSuite — cerca de <strong>40%</strong> más productividad y <strong>35%</strong> menos errores operativos.</li>
                <li>Desarrollé la versión móvil de un CRM con <strong>React Native + NestJS</strong> y componentes React para e-commerce y comunicación multicanal (WhatsApp/Telegram).</li>
                <li>Refactoricé arquitecturas, atendí correcciones críticas en producción y optimicé prompts y automatizaciones con la <strong>OpenAI API</strong>.</li>`
    },
    "experience.exact-intern.bullets": {
      en: `<li>I provided <strong>N1/N2</strong> technical support, built administrative automations and maintained institutional web pages (HTML, CSS and JavaScript).</li>
                <li>I contributed to a full e-commerce project (React, PHP and MySQL) and to refactoring a Flutter app, reducing loading time from 5s to 2s.</li>
                <li>I participated in QA testing and documented technical processes, helping reduce the average ticket resolution time.</li>`,
      es: `<li>Brindé soporte técnico <strong>N1/N2</strong>, desarrollé automatizaciones administrativas y mantuve páginas web institucionales (HTML, CSS y JavaScript).</li>
                <li>Colaboré en un e-commerce completo (React, PHP y MySQL) y en la refactorización de una app Flutter, reduciendo la carga de 5s a 2s.</li>
                <li>Participé en pruebas de QA y documenté procesos técnicos, apoyando la reducción del tiempo medio de resolución de tickets.</li>`
    },
    "experience.senac.bullets": {
      en: `<li>I handled accounting and financial routines, reconciliation, tax checks and support for purchasing and suppliers.</li>
                <li>I managed inventory and warehouse operations through an ERP, with <strong>100% accuracy</strong> in stock balances.</li>`,
      es: `<li>Ejecuté rutinas contables y financieras, conciliación, verificación fiscal y apoyo a compras y proveedores.</li>
                <li>Controlé inventario y almacén mediante ERP, con <strong>100% de exactitud</strong> en los saldos de stock.</li>`
    },

    "projects.kicker": {
      en: `03 / Selected work <span lang="ja">作品</span>`,
      es: `03 / Trabajos seleccionados <span lang="ja">作品</span>`
    },
    "projects.title": {
      en: `Featured <span class="accent">projects</span>`,
      es: `Proyectos <span class="accent">destacados</span>`
    },
    "project.viascan.desc": {
      en: `Computer vision to detect potholes and cracks in urban roads. It compares <strong>YOLOv8m</strong> and <strong>RF-DETR Small</strong> models, runs local inference via <strong>FastAPI</strong>, and georeferences occurrences across Macapá neighborhoods to support repair prioritization.`,
      es: `Visión computacional para detectar baches y grietas en vías urbanas. Compara modelos <strong>YOLOv8m</strong> y <strong>RF-DETR Small</strong>, ejecuta inferencia local vía <strong>FastAPI</strong> y georreferencia incidencias en barrios de Macapá para apoyar la priorización de reparaciones.`
    },
    "project.wisdowkeeper.desc": {
      en: `A knowledge management platform built as a <strong>capstone project</strong> to centralize ERP solutions and reduce recurring questions. In production, with data streaming via Cloudflare and a <strong>70%</strong> reduction in the need for interns to escalate to analysts.`,
      es: `Plataforma de gestión del conocimiento creada como <strong>trabajo de fin de carrera</strong> para centralizar soluciones de ERP y reducir dudas recurrentes. En producción, con streaming de datos vía Cloudflare y reducción del <strong>70%</strong> en la necesidad de que los becarios escalen a analistas.`
    },
    "project.agent.terminal": {
      en: `<span class="t-prompt">$</span> <span class="t-cmd">agent "which tenders open in October?"</span>
<span class="t-ok">→</span> queries the tender monitor API
<span class="t-ok">→</span> answers in natural language
<span class="t-ok">→</span> cross-checks references with the database
<span class="t-dim">deterministic fallback without an LLM key</span>`,
      es: `<span class="t-prompt">$</span> <span class="t-cmd">agente "¿qué licitaciones abren en octubre?"</span>
<span class="t-ok">→</span> consulta la API del monitor de licitaciones
<span class="t-ok">→</span> responde en lenguaje natural
<span class="t-ok">→</span> cruza referencias con la base
<span class="t-dim">respaldo determinista sin clave de LLM</span>`
    },
    "project.agent.desc": {
      en: `An automation and AI ecosystem for public tenders: a <strong>Node.js</strong> monitor sends email alerts and a <strong>Python/FastAPI</strong> agent answers questions in natural language, with compacted context, prompt caching and verifiable references.`,
      es: `Ecosistema de automatización e IA para licitaciones públicas: un monitor en <strong>Node.js</strong> envía alertas por correo electrónico y un agente en <strong>Python/FastAPI</strong> responde preguntas en lenguaje natural, con contexto compactado, caché de prompts y referencias verificables.`
    },
    "project.macaprice.desc": {
      en: `Landing page to validate demand for a quoting platform connecting local buyers and suppliers. Lead capture form, clear value proposition and public deployment for a market experiment.`,
      es: `Landing page para validar la demanda de una plataforma de cotización entre compradores y proveedores locales. Formulario de captación, propuesta de valor clara y despliegue público para un experimento de mercado.`
    },
    "project.pipeline.terminal": {
      en: `<span class="t-prompt">$</span> <span class="t-cmd">python pipeline.py</span>
<span class="t-ok">→</span> 3 sources integrated
<span class="t-ok">→</span> star schema in PostgreSQL
<span class="t-ok">→</span> ETL with cleaning and validation
<span class="t-ok">→</span> 53 features · churn model`,
      es: `<span class="t-prompt">$</span> <span class="t-cmd">python pipeline.py</span>
<span class="t-ok">→</span> 3 fuentes integradas
<span class="t-ok">→</span> star schema en PostgreSQL
<span class="t-ok">→</span> ETL con limpieza y validación
<span class="t-ok">→</span> 53 features · modelo de churn`
    },
    "project.pipeline.desc": {
      en: `A data engineering pipeline that integrates three sources, models a <strong>star schema</strong> in PostgreSQL, applies cleaning and validation, and trains a churn classification model with <strong>53 features</strong>.`,
      es: `Un pipeline de ingeniería de datos que integra tres fuentes, modela un <strong>star schema</strong> en PostgreSQL, aplica limpieza y validación y entrena un modelo de clasificación de churn con <strong>53 features</strong>.`
    },

    "stack.kicker": {
      en: `04 / Tech stack <span lang="ja">技術</span>`,
      es: `04 / Stack técnico <span lang="ja">技術</span>`
    },
    "stack.title": {
      en: `Tech <span class="accent">stack</span>`,
      es: `Stack <span class="accent">técnico</span>`
    },

    "education.kicker": {
      en: `05 / Education <span lang="ja">学歴</span>`,
      es: `05 / Formación <span lang="ja">学歴</span>`
    },
    "education.title": {
      en: `Education &amp; <span class="accent">certifications</span>`,
      es: `Formación y <span class="accent">certificaciones</span>`
    },

    "contact.kicker": {
      en: `06 / Contact <span lang="ja">連絡</span>`,
      es: `06 / Contacto <span lang="ja">連絡</span>`
    },
    "contact.title": {
      en: `Let's <span class="accent">talk</span>`,
      es: `Vamos a <span class="accent">hablar</span>`
    },
    "contact.headline": {
      en: `Got a challenge? <span>Let's build the solution.</span>`,
      es: `¿Tienes un desafío? <span>Construyamos la solución.</span>`
    }
  };

  /* Mensagens dinâmicas / estado da interface. */
  const UI = {
    "menu.open": { pt: "Abrir menu", en: "Open menu", es: "Abrir menú" },
    "menu.close": { pt: "Fechar menu", en: "Close menu", es: "Cerrar menú" },
    "form.sending": { pt: "Enviando...", en: "Sending...", es: "Enviando..." },
    "form.success": {
      pt: "Mensagem enviada! Obrigado pelo contato — respondo o mais breve possível.",
      en: "Message sent! Thanks for reaching out — I'll reply as soon as possible.",
      es: "¡Mensaje enviado! Gracias por el contacto — respondo lo antes posible."
    },
    "form.error": {
      pt: "Não consegui enviar agora. Tente novamente ou escreva para teixeira_wifi@hotmail.com.",
      en: "I couldn't send it right now. Please try again or email teixeira_wifi@hotmail.com.",
      es: "No pude enviar el mensaje ahora. Inténtalo de nuevo o escribe a teixeira_wifi@hotmail.com."
    }
  };

  const SUPPORTED = ['pt', 'en', 'es'];
  const HTML_LANG = { pt: 'pt-BR', en: 'en-US', es: 'es-ES' };
  const OG_LOCALE = { pt: 'pt_BR', en: 'en_US', es: 'es_ES' };
  const STORAGE_KEY = 'portfolio-lang';

  const phraseMap = new Map();
  PHRASES.forEach(function (row) {
    phraseMap.set(normalize(row[0]), { en: row[1], es: row[2] });
  });

  let current = 'pt';
  let collected = false;
  let textRecords = [];
  let attrRecords = [];
  let blockRecords = [];
  let headRecords = [];

  function normalize(value) {
    return String(value).replace(/\s+/g, ' ').trim();
  }

  function normalizeLanguage(value) {
    if (!value) return null;
    const code = String(value).toLowerCase();
    if (code.startsWith('pt')) return 'pt';
    if (code.startsWith('en')) return 'en';
    if (code.startsWith('es')) return 'es';
    return null;
  }

  function detectLanguage() {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = normalizeLanguage(params.get('lang'));
    if (fromUrl) return fromUrl;
    try {
      const stored = normalizeLanguage(localStorage.getItem(STORAGE_KEY));
      if (stored) return stored;
    } catch (error) {
      /* localStorage indisponível */
    }
    return 'pt';
  }

  function collect() {
    if (collected) return;
    collected = true;

    document.querySelectorAll('[data-i18n-html]').forEach(function (element) {
      blockRecords.push({
        element: element,
        key: element.getAttribute('data-i18n-html'),
        original: element.innerHTML
      });
    });

    const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest('script,style,noscript,textarea,svg,[data-i18n-html]')) {
          return NodeFilter.FILTER_REJECT;
        }
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    let node;
    while ((node = textWalker.nextNode())) {
      const original = node.nodeValue;
      const leading = original.match(/^\s*/)[0];
      const trailing = original.match(/\s*$/)[0];
      const core = original.slice(leading.length, original.length - trailing.length);
      if (!core) continue;
      const entry = phraseMap.get(normalize(core));
      if (!entry) continue;
      textRecords.push({
        node: node,
        leading: leading,
        trailing: trailing,
        original: core,
        entry: entry
      });
    }

    document.querySelectorAll('[alt], [aria-label], [title], [placeholder], [data-words]').forEach(function (element) {
      if (element.closest && element.closest('[data-i18n-html]')) return;
      ['alt', 'aria-label', 'title', 'placeholder', 'data-words'].forEach(function (attr) {
        if (!element.hasAttribute(attr)) return;
        const value = element.getAttribute(attr);
        const entry = phraseMap.get(normalize(value));
        if (!entry) return;
        attrRecords.push({
          element: element,
          attr: attr,
          original: value,
          entry: entry
        });
      });
    });

    document.querySelectorAll('meta[content]').forEach(function (meta) {
      const value = meta.getAttribute('content');
      const entry = phraseMap.get(normalize(value));
      if (!entry) return;
      attrRecords.push({
        element: meta,
        attr: 'content',
        original: value,
        entry: entry
      });
    });

    const titleElement = document.querySelector('title');
    if (titleElement) {
      const titleEntry = phraseMap.get(normalize(titleElement.textContent));
      if (titleEntry) {
        headRecords.push({
          element: titleElement,
          original: titleElement.textContent,
          entry: titleEntry
        });
      }
    }
  }

  function applyLanguage(lang, updateUrl) {
    const next = SUPPORTED.indexOf(lang) !== -1 ? lang : 'pt';
    collect();

    current = next;

    textRecords.forEach(function (record) {
      const translated = next === 'pt' ? record.original : (record.entry[next] || record.original);
      record.node.nodeValue = record.leading + translated + record.trailing;
    });

    attrRecords.forEach(function (record) {
      const translated = next === 'pt' ? record.original : (record.entry[next] || record.original);
      record.element.setAttribute(record.attr, translated);
    });

    blockRecords.forEach(function (record) {
      const block = BLOCKS[record.key];
      const translated = next === 'pt' ? null : (block && block[next] ? block[next] : null);
      record.element.innerHTML = translated || record.original;
    });

    headRecords.forEach(function (record) {
      record.element.textContent = next === 'pt' ? record.original : (record.entry[next] || record.original);
    });

    document.documentElement.lang = HTML_LANG[next];
    document.documentElement.setAttribute('data-lang', next);

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', OG_LOCALE[next]);

    document.querySelectorAll('.lang-btn').forEach(function (button) {
      const active = button.getAttribute('data-lang') === next;
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
      button.classList.toggle('is-active', active);
    });

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (error) {
      /* armazenamento indisponível */
    }

    if (updateUrl) {
      try {
        if (window.history && window.history.replaceState && window.location.protocol !== 'file:') {
          const url = new URL(window.location.href);
          if (next === 'pt') {
            url.searchParams.delete('lang');
          } else {
            url.searchParams.set('lang', next);
          }
          window.history.replaceState(null, '', url.pathname + url.search + url.hash);
        }
      } catch (error) {
        /* histórico indisponível */
      }
    }

    document.dispatchEvent(new CustomEvent('portfolio:languagechange', {
      detail: { lang: next }
    }));

    return next;
  }

  function init() {
    collect();
    applyLanguage(detectLanguage(), false);
    document.querySelectorAll('.lang-btn').forEach(function (button) {
      button.addEventListener('click', function () {
        applyLanguage(button.getAttribute('data-lang'), true);
      });
    });
  }

  window.PortfolioI18n = {
    applyLanguage: function (lang) {
      return applyLanguage(normalizeLanguage(lang) || 'pt', true);
    },
    getLanguage: function () {
      return current;
    },
    t: function (key) {
      const entry = UI[key];
      if (!entry) return key;
      return entry[current] || entry.pt || key;
    },
    supported: SUPPORTED.slice()
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
