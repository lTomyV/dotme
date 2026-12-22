export type Locale = 'es' | 'en';

export interface Highlight {
  value: string;
  label: string;
  url?: string;
  linkLabel?: string;
}

export interface ExperienceItem {
  org: string;
  role: string;
  period: string;
  location: string;
  url?: string;
  bullets: string[];
}

export interface CaseStudy {
  tag: string;
  title: string;
  problem: string;
  decision: string;
  integration: string;
  result: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface EducationItem {
  title: string;
  org: string;
  period: string;
  note: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  period: string;
  url?: string;
}

export interface CvOption {
  label: string;
  path: string;
  primary?: boolean;
}

export interface Profile {
  meta: {
    name: string;
    location: string;
    availabilityLine: string;
  };
  hero: {
    role: string;
    summary: string;
    ctaCases: string;
    ctaTalk: string;
    ctaCv: string;
    ctaEmail: string;
    copied: string;
    photoAlt: string;
  };
  highlights: Highlight[];
  cases: CaseStudy[];
  experience: ExperienceItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: CertificationItem[];
  clearances: {
    title: string;
    items: string[];
  };
  contact: {
    email: string;
    github: string;
    linkedin: string;
    credly: string;
    cvPath: string;
    cvs: CvOption[];
  };
  ui: {
    navCases: string;
    navExperience: string;
    navSkills: string;
    navEducation: string;
    navContact: string;
    sectionCases: string;
    caseProblem: string;
    caseDecision: string;
    caseIntegration: string;
    caseResult: string;
    sectionExperience: string;
    sectionSkills: string;
    sectionEducation: string;
    sectionContact: string;
    highlightsLabel: string;
    educationLabel: string;
    certificationsLabel: string;
    clearancesLabel: string;
    present: string;
    downloadCv: string;
    copyEmail: string;
    copied: string;
    verifyCredential: string;
    languageLabel: string;
    footerNote: string;
    cvMenuLabel: string;
    cvPrimaryBadge: string;
    githubLabel: string;
    githubCommits: string;
    githubLines: string;
    githubRepos: string;
    githubYears: string;
    githubPullRequests: string;
    githubLanguages: string;
    githubOther: string;
    githubSince: string;
    githubNote: string;
  };
}

export const profile: Record<Locale, Profile> = {
  es: {
    meta: {
      name: 'Tomás Vogel',
      location: 'Entre Ríos, Argentina · Remoto Worldwide (UTC-3)',
      availabilityLine:
        'Contractor-ready desde Argentina · Disponible para viajes a sitio con clientes (2-3 viajes/mes) · Bilingüe español/inglés (C2).'
    },
    hero: {
      role: 'Forward Deployed Engineer | Soluciones e Implementación',
      summary:
        'Convierto problemas de negocio ambiguos en sistemas en producción, con ownership de producto y sistemas de punta a punta. Combino +5 años de ingeniería full-stack y backend con bases sólidas de redes, Linux y seguridad (CCNA) para liderar discovery, integraciones, despliegues y adopción real—desde SaaS multi-tenant hasta entornos hospitalarios 24/7. Uso agentes de IA a diario para acortar el time-to-value sin resignar control ni confiabilidad.',
      ctaCases: 'Ver casos de despliegue',
      ctaTalk: 'Hablemos',
      ctaCv: 'Descargar CV',
      ctaEmail: 'Copiar email',
      copied: 'Email copiado',
      photoAlt: 'Foto de Tomás Vogel'
    },
    highlights: [
      { value: '+5 años', label: 'Ingeniería end-to-end · discovery a producción' },
      {
        value: '80+ entregas / 4.9★',
        label: 'Clientes internacionales · 60% recompra',
        url: 'https://www.fiverr.com/itomyv',
        linkLabel: 'Ver perfil de Fiverr'
      },
      { value: '+10 proyectos long term', label: 'Contratos de varios meses desarrollando parte del producto del cliente' },
      {
        value: 'Inglés C2',
        label: 'Bilingüe ES/EN · discovery, demos y capacitación',
        url: 'https://cert.efset.org/en/e9U2sK'
      }
    ],
    cases: [
      {
        tag: 'SaaS inmobiliario · Product Owner',
        title: 'InmoSimple: de planillas sueltas a plataforma multi-tenant',
        problem:
          'Dueños de inmobiliarias gestionaban alquileres, pagos e inquilinos en herramientas separadas, sin una vista única por agencia ni control confiable de mora.',
        decision:
          'Modelar el negocio como plataforma B2B2C multi-tenant con un motor financiero idempotente de pagos y recargos por mora (FastAPI, React, TypeScript, PostgreSQL).',
        integration:
          'Despliegue sobre Docker, Nginx y CI/CD, con pipelines asíncronos de datos (reintentos, idempotencia y monitoreo) y prototipos con LLMs y n8n.',
        result:
          '2 agencias en producción, 8 agentes y 80+ inquilinos gestionados; dashboards para dueños, vista super-admin y capacitación en vivo para usuarios no técnicos.'
      },
      {
        tag: 'Salud 24/7 · ISO',
        title: 'USMA: una sola plataforma para identidades y sistemas hospitalarios',
        problem:
          'Para editar un solo usuario, el personal de soporte debía abrir por separado Active Directory, los sistemas del hospital y la telemetría de red.',
        decision:
          'Construir USMA, una plataforma Dockerizada que unifica la gestión de identidades y expone las operaciones comunes vía REST APIs.',
        integration:
          'Integración con Active Directory (LDAPS), sistemas hospitalarios y Fortinet API, con documentación técnica y entrega bajo requisitos ISO de gestión de calidad.',
        result:
          'Adoptada por todo el departamento de infraestructura en un entorno 24/7; además se actualizó la red física (cableado, switches, patch panels y diagnóstico Tier-3).'
      },
      {
        tag: 'Rendimiento en cliente · Alemania',
        title: 'Auditoría de CPU en cliente y recuperación de FPS en tiempo real',
        problem:
          'Los usuarios conectados a una plataforma multijugador en tiempo real sufrían caídas de FPS: los scripts ejecutados en el cliente consumían CPU de forma anómala y degradaban la experiencia en sesión.',
        decision:
          'Perfilizar el tiempo de CPU del lado del cliente y atacar la causa raíz en los scripts mal optimizados, en lugar de escalar el servidor o parchear síntomas.',
        integration:
          'Trabajo remoto con el cliente en Alemania: identificación de los scripts con mayor costo de CPU, limpieza y refactor, y verificación del consumo tras los cambios.',
        result:
          '~40% menos de tiempo de CPU en los equipos de los usuarios, recuperando fluidez y FPS en sesión.'
      },
      {
        tag: 'Arquitectura orientada a eventos',
        title: 'Framework server-side orientado a eventos, construido desde cero',
        problem:
          'Sin una base común, la lógica del servidor quedaba repartida en módulos acoplados que duplicaban manejo de estado y coordinación entre funcionalidades.',
        decision:
          'Diseñé e implementé el framework completo del servidor con arquitectura orientada a eventos: cada evento encadena al siguiente y los módulos se suscriben de forma desacoplada, complementado con hilos/tareas asíncronas para trabajo concurrente y periódico.',
        integration:
          'Definí el contrato de eventos y el ciclo de vida de los handlers para que la lógica de negocio reaccione a eventos en vez de llamarse entre módulos, mientras las tareas concurrentes se ejecutan en hilos separados.',
        result:
          'Una plataforma base reutilizable y extensible sobre la que se construyó el resto del sistema, con menos acoplamiento y nuevas funcionalidades sin reescribir la lógica existente.'
      }
    ],
    experience: [
      {
        org: 'Inmosimple (inmosimple.com.ar)',
        role: 'Full Stack Software Engineer & Product Owner',
        period: '2026 – Presente',
        location: 'Plataforma SaaS B2B2C multi-tenant',
        bullets: [
          'Discovery con dueños de inmobiliarias: convertí sus flujos de alquileres, pagos e inquilinos en requerimientos y una plataforma en producción (FastAPI, React, TypeScript, PostgreSQL).',
          'Rollout a las primeras agencias: 2 en producción, 8 agentes y 80+ inquilinos gestionados; capacitación y demos en vivo para usuarios no técnicos.',
          'Motor financiero idempotente de pagos y recargos por mora, dashboards para dueños y vista super-admin multi-agencia.',
          'Entrega sobre Docker, Nginx y CI/CD, con pipelines asíncronos de datos (reintentos, idempotencia y monitoreo) y prototipos con LLMs y n8n.'
        ]
      },
      {
        org: 'Sanatorio Adventista del Plata',
        role: 'Software & Systems Engineer (Práctica Profesional Supervisada, 400 hs)',
        period: '2025 – 2026',
        location: 'Entorno hospitalario 24/7 · requisitos ISO de gestión de calidad',
        bullets: [
          'Problema: el personal debía abrir cada sistema por separado para editar un usuario. Construí USMA, una plataforma Dockerizada que unifica Active Directory (LDAPS), sistemas hospitalarios y telemetría Fortinet vía REST APIs.',
          'Adoptada por todo el departamento de infraestructura, con documentación técnica y entrega dentro de los requisitos ISO de gestión de calidad.',
          'Actualización de la red física: cableado, switches, mapeo de patch panels y diagnóstico Tier-3.'
        ]
      },
      {
        org: 'Origen Network (ElOrigen Company)',
        role: 'Backend & Full Stack Developer',
        period: '2024 – 2025',
        location: 'España (remoto)',
        bullets: [
          'Servicios backend en tiempo real para 250+ usuarios concurrentes y 600+ diarios, con optimización SQL y de CPU/memoria.',
          'Triage y RCA de incidentes en producción, resolución de causas raíz y sincronización de estado en vivo.'
        ]
      },
      {
        org: 'Fiverr',
        role: 'Freelance Software Engineer (Customer-Facing)',
        period: '2021 – 2025',
        location: 'EE. UU., Canadá y Europa (remoto)',
        url: 'https://www.fiverr.com/itomyv',
        bullets: [
          '80+ órdenes entregadas, 47 reseñas positivas con 4.9/5.0 y 60% de compras de clientes recurrentes: setup de servidores, módulos a medida, integraciones y diagnósticos.',
          'Auditoría de rendimiento en cliente (Alemania): detecté scripts que consumían CPU y degradaban los FPS de los usuarios, y lideré la limpieza, reduciendo ~40% el tiempo de CPU del lado del cliente.',
          'Liderazgo técnico (España): 7 meses a cargo de la entrega técnica para un grupo de clientes y onboarding de un desarrollador junior.'
        ]
      },
      {
        org: 'Universidad Adventista del Plata',
        role: 'Ayudante de Cátedra — Redes y Telecomunicaciones II',
        period: '2026 - Presente',
        location: 'Entre Ríos, Argentina',
        bullets: [
          'Laboratorios de switching, routing, subredes/VLANs y diagnóstico de conectividad.'
        ]
      }
    ],
    skills: [
      {
        title: 'Entrega al cliente & Discovery',
        items: [
          'Discovery y relevamiento de requerimientos',
          'Análisis de negocio y diseño de soluciones',
          'Planificación de implementación y rollout',
          'Onboarding, capacitación y documentación técnica',
          'Demos, comunicación con stakeholders e inglés C2'
        ]
      },
      {
        title: 'Ingeniería & Integraciones',
        items: [
          'Python (FastAPI), TypeScript, Node.js y React',
          'REST APIs, OpenAPI e integraciones de sistemas',
          'SQL, PostgreSQL y MySQL',
          'Active Directory (LDAPS) y Fortinet API',
          'Docker, Linux, Nginx, CI/CD y GitHub Actions'
        ]
      },
      {
        title: 'Datos, IA & Infraestructura',
        items: [
          'ETL, transformación de datos y pipelines idempotentes',
          'Azure Data Factory y Power BI (DAX, Power Query)',
          'Agentes de IA y LLMs (Claude Code, Cursor, Codex, n8n, Ollama)',
          'Redes, segmentación IT/OT y SSL/TLS',
          'Diagnóstico root-cause Tier-3 y soporte en producción'
        ]
      }
    ],
    education: [
      {
        title: 'Ingeniería en Sistemas de Información (B.Eng.)',
        org: 'Universidad Adventista del Plata',
        period: '2020 – Presente',
        note: 'Graduación prevista: 2027 (2 finales restantes).'
      },
      {
        title: 'Analista en Sistemas de Información',
        org: 'Universidad Adventista del Plata',
        period: '2025',
        note: 'Graduado.'
      }
    ],
    certifications: [
      {
        title: 'CCNA: Switching, Routing, and Wireless Essentials',
        issuer: 'Cisco Networking Academy',
        period: '2025',
        url: 'https://www.credly.com/badges/f77b3d45-dad1-43ae-a338-26b139567bb3'
      },
      {
        title: 'EF SET English Certificate — C2 Proficient (Bilingüe)',
        issuer: 'EF SET',
        period: 'Certificado',
        url: 'https://cert.efset.org/en/e9U2sK'
      }
    ],
    clearances: {
      title: 'Disponibilidad & habilitantes',
      items: [
        'Contractor-ready desde Argentina; remoto worldwide (UTC-3).',
        'Disponible para viajes a sitio y trabajo con clientes (2-3 viajes/mes), relocalización y esquemas roster (14x14 / 21x7).',
        'Licencia Nacional de Conducir vigente y aptitud médica para trabajo en campo y gran altura geográfica (+4.000 msnm).'
      ]
    },
    contact: {
      email: 'ingtomasvogel@gmail.com',
      github: 'https://github.com/ltomyv',
      linkedin: 'https://linkedin.com/in/tomasvogel',
      credly: 'https://www.credly.com/badges/f77b3d45-dad1-43ae-a338-26b139567bb3',
      cvPath: '/Tomas_Vogel_FDE_Forward_Deployed_Engineer.pdf',
      cvs: [
        {
          label: 'Forward Deployed Engineer | Soluciones e Implementación',
          path: '/Tomas_Vogel_FDE_Forward_Deployed_Engineer.pdf',
          primary: true
        },
        { label: 'IT/OT & Telecomunicaciones Industriales', path: '/Tomas_Vogel_CV_ITOT.pdf' },
        { label: 'Backend Software Engineer', path: '/Tomas_Vogel_CV_Backend.pdf' },
        { label: 'Full Stack Software Engineer', path: '/Tomas_Vogel_CV_FullStack.pdf' },
        { label: 'BI / Data Analyst', path: '/Tomas_Vogel_CV_BI_Data_Analyst.pdf' },
        { label: 'Infrastructure / Systems Engineer', path: '/Tomas_Vogel_CV_Infrastructure_Systems.pdf' },
        { label: 'DevOps / Infrastructure', path: '/Tomas_Vogel_CV_DevOps_Infrastructure.pdf' }
      ]
    },
    ui: {
      navCases: 'Casos',
      navExperience: 'Experiencia',
      navSkills: 'Competencias',
      navEducation: 'Formación',
      navContact: 'Contacto',
      sectionCases: 'Casos de despliegue',
      caseProblem: 'Problema del cliente',
      caseDecision: 'Decisión técnica',
      caseIntegration: 'Integración / Infra',
      caseResult: 'Resultado',
      sectionExperience: 'Experiencia',
      sectionSkills: 'Competencias técnicas',
      sectionEducation: 'Formación, certificaciones y disponibilidad',
      sectionContact: 'Contacto',
      highlightsLabel: 'Resumen',
      educationLabel: 'Formación',
      certificationsLabel: 'Certificaciones',
      clearancesLabel: 'Disponibilidad & habilitantes',
      present: 'Presente',
      downloadCv: 'Descargar CV',
      copyEmail: 'Copiar email',
      copied: 'Email copiado',
      verifyCredential: 'Ver credencial',
      languageLabel: 'Idioma',
      footerNote: 'FDE · Entrega al cliente · Python, TypeScript, SQL & APIs',
      cvMenuLabel: 'Elegí una versión',
      cvPrimaryBadge: 'Principal',
      githubLabel: 'Evidencia en GitHub',
      githubCommits: 'Commits propios',
      githubLines: 'Líneas +/-',
      githubRepos: 'Repositorios activos',
      githubYears: 'Años en GitHub',
      githubPullRequests: 'PRs mergeadas',
      githubLanguages: 'Lenguajes',
      githubOther: 'Otros',
      githubSince: 'desde',
      githubNote: 'Incluye repositorios propios y colaboraciones · mis commits, líneas y peso de lenguajes.'
    }
  },
  en: {
    meta: {
      name: 'Tomás Vogel',
      location: 'Entre Ríos, Argentina · Remote Worldwide (UTC-3)',
      availabilityLine:
        'Contractor-ready from Argentina · Open to client travel (2-3 trips/month) · Bilingual English / Spanish (C2).'
    },
    hero: {
      role: 'Forward Deployed Engineer | Solutions & Implementation Engineer',
      summary:
        'I turn ambiguous business problems into production systems, owning both the product and the systems behind it. +5 years of end-to-end full-stack and backend engineering backed by networking, Linux and security fundamentals (CCNA)—leading discovery, integrations, deployments and real adoption across multi-tenant SaaS and 24/7 healthcare environments. Daily AI-agent workflows to shorten time-to-value without losing control or reliability.',
      ctaCases: 'Explore deployment cases',
      ctaTalk: 'Let’s talk',
      ctaCv: 'Download CV',
      ctaEmail: 'Copy email',
      copied: 'Email copied',
      photoAlt: 'Photo of Tomás Vogel'
    },
    highlights: [
      { value: '+5 years', label: 'End-to-end engineering · discovery to production' },
      {
        value: '80+ orders / 4.9★',
        label: 'International clients · 60% repeat purchases',
        url: 'https://www.fiverr.com/itomyv',
        linkLabel: 'View Fiverr profile'
      },
      { value: '+10 long-term projects', label: 'Multi-month engagements building part of the client’s product' },
      {
        value: 'C2 English',
        label: 'Bilingual ES/EN · discovery, demos & user training',
        url: 'https://cert.efset.org/en/e9U2sK'
      }
    ],
    cases: [
      {
        tag: 'Real-estate SaaS · Product Owner',
        title: 'InmoSimple: from scattered spreadsheets to a multi-tenant platform',
        problem:
          'Agency owners managed rentals, payments and tenants across separate tools, with no single view per agency and no reliable control of late fees.',
        decision:
          'Model the business as a B2B2C multi-tenant platform with an idempotent financial engine for payments and late fees (FastAPI, React, TypeScript, PostgreSQL).',
        integration:
          'Shipped on Docker, Nginx and CI/CD, with async data pipelines (retries, idempotency, monitoring) and LLM/n8n prototypes.',
        result:
          '2 agencies live, 8 agents and 80+ tenants managed; dashboards for owners, a super-admin view and live training for non-technical users.'
      },
      {
        tag: '24/7 healthcare · ISO',
        title: 'USMA: one platform for hospital identities and systems',
        problem:
          'To edit a single user, support staff had to open Active Directory, hospital applications and network telemetry one by one.',
        decision:
          'Build USMA, a Dockerized platform that unifies identity management and exposes common operations through REST APIs.',
        integration:
          'Integrated Active Directory (LDAPS), hospital systems and Fortinet API, with technical documentation and delivery under ISO quality-management requirements.',
        result:
          'Adopted by the entire infrastructure department in a 24/7 environment; also upgraded the physical network (cabling, switches, patch panels and Tier-3 diagnostics).'
      },
      {
        tag: 'Client-side performance · Germany',
        title: 'Client CPU audit and FPS recovery in a real-time environment',
        problem:
          'Users connected to a real-time multiplayer platform were seeing FPS drops: scripts running on the client consumed anomalous CPU and degraded the in-session experience.',
        decision:
          'Profile client-side CPU time and fix the root cause in the poorly optimized scripts instead of scaling server hardware or patching symptoms.',
        integration:
          'Worked remotely with the client in Germany: identified the highest-cost scripts, cleaned up and refactored them, and verified CPU consumption after the changes.',
        result:
          '~40% less CPU time on users’ machines, restoring smoothness and FPS during sessions.'
      },
      {
        tag: 'Event-driven architecture',
        title: 'Event-driven server framework built from scratch',
        problem:
          'Without a shared foundation, server logic was spread across coupled modules that duplicated state handling and coordination between features.',
        decision:
          'Designed and implemented the entire server-side framework around an event-driven architecture: each event chains into the next and modules subscribe decoupled from one another, with async threads for concurrent and periodic work.',
        integration:
          'Defined the event contract and handler lifecycle so business modules react to events instead of calling each other directly, while concurrent tasks run on separate threads.',
        result:
          'A reusable, extensible foundation for the rest of the system: less coupling and new features without rewriting existing logic.'
      }
    ],
    experience: [
      {
        org: 'InmoSimple (inmosimple.com.ar)',
        role: 'Full Stack Software Engineer & Product Owner',
        period: '2026 – Present',
        location: 'Multi-tenant B2B2C SaaS platform',
        bullets: [
          'Ran discovery with real-estate agency owners and turned their rental, payment and tenant workflows into requirements and a working platform (FastAPI, React, TypeScript, PostgreSQL).',
          'Rolling out to the first agencies: 2 live, 8 agents and 80+ tenants managed; user training and live demos for non-technical stakeholders.',
          'Built an idempotent financial engine for payments and late fees, plus dashboards for owners and a super-admin view across all agencies.',
          'Ship on Docker, Nginx and CI/CD, with async data pipelines (retries, idempotency, monitoring) and LLM/n8n prototypes.'
        ]
      },
      {
        org: 'Sanatorio Adventista del Plata',
        role: 'Software & Systems Engineer (Supervised Professional Practice, 400 hrs)',
        period: '2025 – 2026',
        location: '24/7 healthcare environment · ISO quality-management requirements',
        bullets: [
          'Problem: support staff had to open each system separately to edit a single user. Built USMA, one Dockerized platform that unifies Active Directory (LDAPS), hospital systems and Fortinet telemetry via REST APIs.',
          'Adopted by the whole infrastructure department, with technical documentation and delivery within the hospital’s ISO quality-management requirements.',
          'Upgraded the physical network: structured cabling, switches, patch-panel mapping and Tier-3 troubleshooting.'
        ]
      },
      {
        org: 'ElOrigen Company (Origen Network)',
        role: 'Backend & Full Stack Developer',
        period: '2024 – 2025',
        location: 'Spain (remote)',
        bullets: [
          'Engineered real-time backend services for 250+ concurrent and 600+ daily active users; optimized SQL and CPU/memory use.',
          'Live incident triage and RCA, root-cause resolution and real-time state synchronization.'
        ]
      },
      {
        org: 'Fiverr',
        role: 'Freelance Software Engineer (Customer-Facing)',
        period: '2021 – 2025',
        location: 'US, Canada & Europe (remote)',
        url: 'https://www.fiverr.com/itomyv',
        bullets: [
          '80+ completed orders, 47 positive reviews at 4.9/5.0 and 60% of purchases from repeat clients: server setup, custom modules, integrations and diagnostics.',
          'Client-side performance audit (Germany): found poorly optimized scripts consuming CPU and dropping users’ FPS, and led the cleanup, cutting client CPU time by ~40%.',
          'Technical lead (Spain): for 7 months, owned the technical side of a new server for a group of clients and onboarded a junior developer.'
        ]
      },
      {
        org: 'Universidad Adventista del Plata',
        role: 'Teaching Assistant — Networks and Telecommunications II',
        period: '2026 - Present',
        location: 'Entre Ríos, Argentina',
        bullets: [
          'Hands-on labs for switching, routing, subnetting/VLANs, and connectivity troubleshooting.'
        ]
      }
    ],
    skills: [
      {
        title: 'Customer Delivery & Discovery',
        items: [
          'Discovery and requirements gathering',
          'Business analysis and solution design',
          'Implementation planning and rollout',
          'Onboarding, user training and technical documentation',
          'Product demos, stakeholder communication and C2 English'
        ]
      },
      {
        title: 'Engineering & Integrations',
        items: [
          'Python (FastAPI), TypeScript, Node.js and React',
          'REST APIs, OpenAPI and system integrations',
          'SQL, PostgreSQL and MySQL',
          'Active Directory (LDAPS) and Fortinet API',
          'Docker, Linux, Nginx, CI/CD and GitHub Actions'
        ]
      },
      {
        title: 'Data, AI & Infrastructure',
        items: [
          'ETL, data transformation and idempotent async pipelines',
          'Azure Data Factory and Power BI (DAX, Power Query)',
          'AI agents and LLMs (Claude Code, Cursor, Codex, n8n, Ollama)',
          'Networking, IT/OT segmentation and SSL/TLS',
          'Tier-3 root-cause diagnostics and production support'
        ]
      }
    ],
    education: [
      {
        title: 'B.Eng. in Information Systems Engineering',
        org: 'Universidad Adventista del Plata',
        period: '2020 – Present',
        note: 'Expected graduation: 2027 (2 final exams remaining).'
      },
      {
        title: 'Information Systems Analyst',
        org: 'Universidad Adventista del Plata',
        period: '2025',
        note: 'Graduated.'
      }
    ],
    certifications: [
      {
        title: 'CCNA: Switching, Routing, and Wireless Essentials',
        issuer: 'Cisco Networking Academy',
        period: '2025',
        url: 'https://www.credly.com/badges/f77b3d45-dad1-43ae-a338-26b139567bb3'
      },
      {
        title: 'EF SET English Certificate — C2 Proficient (Bilingual)',
        issuer: 'EF SET',
        period: 'Certified',
        url: 'https://cert.efset.org/en/e9U2sK'
      }
    ],
    clearances: {
      title: 'Availability & operational clearances',
      items: [
        'Contractor-ready from Argentina; remote worldwide (UTC-3).',
        'Available for client travel and on-site work (2-3 trips/month), relocation, and roster rotations (14x14 / 21x7).',
        "Valid national driver's license and medical clearance for field work and high-altitude operations (+4,000 masl)."
      ]
    },
    contact: {
      email: 'ingtomasvogel@gmail.com',
      github: 'https://github.com/ltomyv',
      linkedin: 'https://linkedin.com/in/tomasvogel',
      credly: 'https://www.credly.com/badges/f77b3d45-dad1-43ae-a338-26b139567bb3',
      cvPath: '/Tomas_Vogel_FDE_Forward_Deployed_Engineer.pdf',
      cvs: [
        {
          label: 'Forward Deployed Engineer | Solutions & Implementation',
          path: '/Tomas_Vogel_FDE_Forward_Deployed_Engineer.pdf',
          primary: true
        },
        { label: 'IT/OT & Industrial Telecommunications', path: '/Tomas_Vogel_CV_ITOT.pdf' },
        { label: 'Backend Software Engineer', path: '/Tomas_Vogel_CV_Backend.pdf' },
        { label: 'Full Stack Software Engineer', path: '/Tomas_Vogel_CV_FullStack.pdf' },
        { label: 'BI / Data Analyst', path: '/Tomas_Vogel_CV_BI_Data_Analyst.pdf' },
        { label: 'Infrastructure / Systems Engineer', path: '/Tomas_Vogel_CV_Infrastructure_Systems.pdf' },
        { label: 'DevOps / Infrastructure', path: '/Tomas_Vogel_CV_DevOps_Infrastructure.pdf' }
      ]
    },
    ui: {
      navCases: 'Cases',
      navExperience: 'Experience',
      navSkills: 'Skills',
      navEducation: 'Education',
      navContact: 'Contact',
      sectionCases: 'Deployment cases',
      caseProblem: 'Customer problem',
      caseDecision: 'Technical decision',
      caseIntegration: 'Integration / Infra',
      caseResult: 'Outcome',
      sectionExperience: 'Experience',
      sectionSkills: 'Technical skills',
      sectionEducation: 'Education, certifications & availability',
      sectionContact: 'Contact',
      highlightsLabel: 'At a glance',
      educationLabel: 'Education',
      certificationsLabel: 'Certifications',
      clearancesLabel: 'Availability & operational clearances',
      present: 'Present',
      downloadCv: 'Download CV',
      copyEmail: 'Copy email',
      copied: 'Email copied',
      verifyCredential: 'View credential',
      languageLabel: 'Language',
      footerNote: 'FDE · Customer delivery · Python, TypeScript, SQL & APIs',
      cvMenuLabel: 'Choose a version',
      cvPrimaryBadge: 'Primary',
      githubLabel: 'GitHub track record',
      githubCommits: 'Authored commits',
      githubLines: 'Lines +/-',
      githubRepos: 'Repositories',
      githubYears: 'Years on GitHub',
      githubPullRequests: 'Merged PRs',
      githubLanguages: 'Languages (by your commit share)',
      githubOther: 'Other',
      githubSince: 'since',
      githubNote: 'Includes own repos and collaborations · only your commits, lines and language share.'
    }
  }
};
