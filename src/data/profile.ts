export type Locale = 'es' | 'en';

export interface Highlight {
  value: string;
  label: string;
}

export interface ExperienceItem {
  org: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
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
    ctaCv: string;
    ctaEmail: string;
    copied: string;
    photoAlt: string;
  };
  highlights: Highlight[];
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
    phone: string;
    phoneHref: string;
    github: string;
    linkedin: string;
    credly: string;
    cvPath: string;
    cvs: CvOption[];
  };
  ui: {
    navExperience: string;
    navSkills: string;
    navEducation: string;
    navContact: string;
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
  };
}

export const profile: Record<Locale, Profile> = {
  es: {
    meta: {
      name: 'Tomás Vogel',
      location: 'Entre Ríos, Argentina',
      availabilityLine:
        'Disponibilidad para viajes a sitio, relocalización y esquemas roster (14x14 / 21x7).'
    },
    hero: {
      role: 'Ingeniero IT/OT & Telecomunicaciones Industriales',
      summary:
        'Ingeniero en Sistemas de Información (cursada completa), CCNA e inglés C2. Más de 5 años desplegando infraestructura crítica, redes físicas, servidores Linux/Windows y telemetría en tiempo real. Especializado en convergencia IT/OT para entornos industriales. Disponible para viajes a sitio, relocalización y esquemas roster.',
      ctaCv: 'Descargar CV',
      ctaEmail: 'Copiar email',
      copied: 'Email copiado',
      photoAlt: 'Foto de Tomás Vogel'
    },
    highlights: [
      { value: '5+ años', label: 'Sistemas e infraestructura en producción' },
      { value: '250+ CCU', label: 'Operación en tiempo real (600+ DAU)' },
      { value: 'Inglés C2', label: 'EF SET bilingüe (ES/EN)' },
      { value: 'Campo & roster', label: 'Licencia · aptitud +4.000 msnm · 14x14/21x7' }
    ],
    experience: [
      {
        org: 'Universidad Adventista del Plata',
        role: 'Ayudante de Cátedra — Redes y Telecomunicaciones II',
        period: 'Ago 2026 - Presente',
        location: 'Entre Ríos, Argentina',
        bullets: [
          'Laboratorios de switching, routing, subredes/VLANs, configuración de equipos y diagnóstico de fallas.'
        ]
      },
      {
        org: 'Inmosimple (inmosimple.com.ar)',
        role: 'Ingeniero de Infraestructura y Sistemas',
        period: 'Feb 2026 – Presente',
        location: 'Plataforma SaaS B2B2C',
        bullets: [
          'Infraestructura Linux productiva con Docker y Nginx: aislamiento, SSL automatizado y alta disponibilidad.',
          'Pipelines de datos asíncronos (reintentos, idempotencia, monitoreo) y flujos de CI/CD.'
        ]
      },
      {
        org: 'Sanatorio Adventista del Plata',
        role: 'Ingeniero de Infraestructura IT y Sistemas (Práctica Profesional Supervisada, 400 hs)',
        period: 'Dic 2025 – Abr 2026',
        location: 'Entorno hospitalario de misión crítica 24/7',
        bullets: [
          'Infraestructura física de red: cableado estructurado, switches, patch panels y diagnóstico Tier-3.',
          'USMA: plataforma Docker para orquestación de red e identidades; integración con Active Directory (LDAPS), sistemas internos y telemetría Fortinet vía REST API.',
          'Entornos aislados y tolerantes a fallos, con continuidad operativa 24/7.'
        ]
      },
      {
        org: 'Origen Network',
        role: 'Administrador de Sistemas e Infraestructura',
        period: 'Nov 2024 – Jun 2025',
        location: 'España (remoto)',
        bullets: [
          'Administración de Windows Server de alta concurrencia: 250+ CCU, 600+ DAU, baja latencia.',
          'Triage y RCA de incidentes en vivo, sincronización de estado en tiempo real, tuning CPU/memoria y administración MySQL/PostgreSQL.'
        ]
      },
      {
        org: 'Fiverr',
        role: 'Ingeniero de Sistemas y Automatización',
        period: 'Jun 2021 – May 2025',
        location: 'EE. UU., Canadá y Europa (remoto)',
        bullets: [
          'Más de 60 módulos de servidor, automatizaciones e integraciones API en ciclo completo (SDLC).',
          'Calificación promedio 4.9/5.0 durante 4 años con comunicación técnica en inglés.'
        ]
      }
    ],
    skills: [
      {
        title: 'Redes & OT / Telecomunicaciones',
        items: [
          'Cisco CCNA (L2/L3, VLANs, routing)',
          'RF y enlaces inalámbricos',
          'Cableado estructurado y fibra óptica',
          'Patch panels y documentación de red',
          'Monitoreo de red y telemetría (SCADA networking)'
        ]
      },
      {
        title: 'Seguridad & Sistemas',
        items: [
          'Fortinet (FortiOS / REST API)',
          'Segmentación IT/OT, AD (LDAPS), SSL/TLS, RBAC',
          'Linux (Ubuntu/Debian) y Windows Server',
          'Docker, Nginx (reverse proxy)',
          'CI/CD, Git y GitHub Actions'
        ]
      },
      {
        title: 'Backend & Datos',
        items: [
          'Python (FastAPI), Node.js / TypeScript',
          'PostgreSQL y MySQL',
          'Optimización SQL y administración de bases en vivo',
          'Sincronización de estado en tiempo real',
          'Diagnóstico root-cause Tier-3'
        ]
      }
    ],
    education: [
      {
        title: 'Ingeniería en Sistemas de Información (B.Eng.)',
        org: 'Universidad Adventista del Plata',
        period: '2020 – 2026',
        note: 'Cursada 100% aprobada; últimos finales en curso (graduación: mayo).'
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
        period: 'Jul 2025',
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
      title: 'Habilitantes operativos',
      items: [
        'Licencia Nacional de Conducir vigente.',
        'Aptitud médica para trabajo en campo y gran altura geográfica (+4.000 msnm).',
        'Disponibilidad para esquemas roster (14x14 / 21x7), viajes a sitio y guardias on-call.'
      ]
    },
    contact: {
      email: 'ingtomasvogel@gmail.com',
      phone: '+54 343 512-0429',
      phoneHref: 'tel:+543435120429',
      github: 'https://github.com/ltomyv',
      linkedin: 'https://linkedin.com/in/tomasvogel',
      credly: 'https://www.credly.com/badges/f77b3d45-dad1-43ae-a338-26b139567bb3',
      cvPath: '/Tomas_Vogel_CV_ITOT.pdf',
      cvs: [
        { label: 'IT/OT & Telecomunicaciones Industriales', path: '/Tomas_Vogel_CV_ITOT.pdf', primary: true },
        { label: 'Backend Software Engineer', path: '/Tomas_Vogel_CV_Backend.pdf' },
        { label: 'Full Stack Software Engineer', path: '/Tomas_Vogel_CV_FullStack.pdf' },
        { label: 'BI / Data Analyst', path: '/Tomas_Vogel_CV_BI_Data_Analyst.pdf' },
        { label: 'Infrastructure / Systems Engineer', path: '/Tomas_Vogel_CV_Infrastructure_Systems.pdf' },
        { label: 'DevOps / Infrastructure', path: '/Tomas_Vogel_CV_DevOps_Infrastructure.pdf' }
      ]
    },
    ui: {
      navExperience: 'Experiencia',
      navSkills: 'Competencias',
      navEducation: 'Formación',
      navContact: 'Contacto',
      sectionExperience: 'Experiencia',
      sectionSkills: 'Competencias técnicas',
      sectionEducation: 'Formación, certificaciones y habilitantes',
      sectionContact: 'Contacto',
      highlightsLabel: 'Resumen',
      educationLabel: 'Formación',
      certificationsLabel: 'Certificaciones',
      clearancesLabel: 'Habilitantes operativos',
      present: 'Presente',
      downloadCv: 'Descargar CV',
      copyEmail: 'Copiar email',
      copied: 'Email copiado',
      verifyCredential: 'Ver credencial',
      languageLabel: 'Idioma',
      footerNote: 'IT/OT · Infraestructura crítica · Telecomunicaciones industriales',
      cvMenuLabel: 'Elegí una versión',
      cvPrimaryBadge: 'Principal'
    }
  },
  en: {
    meta: {
      name: 'Tomás Vogel',
      location: 'Entre Ríos, Argentina',
      availabilityLine:
        'Available for site travel, relocation, and roster rotations (14x14 / 21x7).'
    },
    hero: {
      role: 'IT/OT & Industrial Telecommunications Engineer',
      summary:
        'Information Systems Engineer (coursework completed), CCNA certified, C2 English. 5+ years deploying critical infrastructure, physical networks, Linux/Windows servers, and real-time telemetry. Specialized in IT/OT convergence for industrial environments. Available for site travel, relocation, and roster rotations.',
      ctaCv: 'Download CV',
      ctaEmail: 'Copy email',
      copied: 'Email copied',
      photoAlt: 'Photo of Tomás Vogel'
    },
    highlights: [
      { value: '5+ years', label: 'Production systems & infrastructure' },
      { value: '250+ CCU', label: 'Real-time operations (600+ DAU)' },
      { value: 'C2 English', label: 'EF SET bilingual (ES/EN)' },
      { value: 'Field & roster', label: "Driver's license · +4,000 masl fit · 14x14/21x7" }
    ],
    experience: [
      {
        org: 'Universidad Adventista del Plata',
        role: 'Teaching Assistant — Networks and Telecommunications II',
        period: 'Ago 2026 - Present',
        location: 'Entre Ríos, Argentina',
        bullets: [
          'Hands-on labs for switching, routing, subnetting/VLANs, equipment configuration, and fault diagnosis.'
        ]
      },
      {
        org: 'Inmosimple (inmosimple.com.ar)',
        role: 'Infrastructure & Systems Engineer',
        period: 'Feb 2026 – Present',
        location: 'B2B2C SaaS platform',
        bullets: [
          'Production Linux infrastructure with Docker and Nginx: isolation, automated SSL, and high availability.',
          'Asynchronous data pipelines (retries, idempotency, monitoring) and CI/CD workflows.'
        ]
      },
      {
        org: 'Sanatorio Adventista del Plata',
        role: 'IT Infrastructure & Systems Engineer (Supervised Professional Practice, 400 hs)',
        period: 'Dec 2025 – Apr 2026',
        location: '24/7 mission-critical hospital environment',
        bullets: [
          'Physical network infrastructure: structured cabling, switches, patch panels, and Tier-3 diagnostics.',
          'USMA: Docker platform for network and identity orchestration; integrated Active Directory (LDAPS), internal systems, and Fortinet telemetry via REST API.',
          'Isolated, fault-tolerant environments ensuring 24/7 operational continuity.'
        ]
      },
      {
        org: 'Origen Network',
        role: 'Systems & Infrastructure Administrator',
        period: 'Nov 2024 – Jun 2025',
        location: 'Spain (remote)',
        bullets: [
          'High-concurrency Windows Server operations: 250+ CCU, 600+ DAU, low latency.',
          'Live incident triage and RCA, real-time state sync, CPU/memory tuning, and MySQL/PostgreSQL administration.'
        ]
      },
      {
        org: 'Fiverr',
        role: 'Systems & Automation Engineer',
        period: 'Jun 2021 – May 2025',
        location: 'US, Canada & Europe (remote)',
        bullets: [
          '60+ server modules, automations, and API integrations across the full SDLC.',
          '4.9/5.0 average rating over 4 years with fluent technical communication in English.'
        ]
      }
    ],
    skills: [
      {
        title: 'Networks & OT / Telecommunications',
        items: [
          'Cisco CCNA (L2/L3, VLANs, routing)',
          'RF and wireless links',
          'Structured cabling and fiber optics',
          'Patch panels and network documentation',
          'Network monitoring and telemetry (SCADA networking)'
        ]
      },
      {
        title: 'Security & Systems',
        items: [
          'Fortinet (FortiOS / REST API)',
          'IT/OT segmentation, AD (LDAPS), SSL/TLS, RBAC',
          'Linux (Ubuntu/Debian) and Windows Server',
          'Docker, Nginx (reverse proxy)',
          'CI/CD, Git and GitHub Actions'
        ]
      },
      {
        title: 'Backend & Data',
        items: [
          'Python (FastAPI), Node.js / TypeScript',
          'PostgreSQL and MySQL',
          'SQL optimization and live database administration',
          'Real-time state synchronization',
          'Tier-3 root-cause diagnostics'
        ]
      }
    ],
    education: [
      {
        title: 'B.Eng. in Information Systems Engineering',
        org: 'Universidad Adventista del Plata',
        period: '2020 – 2026',
        note: 'Coursework 100% completed; final exams in progress (graduation: May).'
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
        period: 'Jul 2025',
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
      title: 'Field & operational clearances',
      items: [
        "Valid national driver's license.",
        'Medical clearance for field work and high-altitude operations (+4,000 masl).',
        'Available for roster rotations (14x14 / 21x7), site travel, and on-call duty.'
      ]
    },
    contact: {
      email: 'ingtomasvogel@gmail.com',
      phone: '+54 343 512-0429',
      phoneHref: 'tel:+543435120429',
      github: 'https://github.com/ltomyv',
      linkedin: 'https://linkedin.com/in/tomasvogel',
      credly: 'https://www.credly.com/badges/f77b3d45-dad1-43ae-a338-26b139567bb3',
      cvPath: '/Tomas_Vogel_CV_ITOT.pdf',
      cvs: [
        { label: 'IT/OT & Industrial Telecommunications', path: '/Tomas_Vogel_CV_ITOT.pdf', primary: true },
        { label: 'Backend Software Engineer', path: '/Tomas_Vogel_CV_Backend.pdf' },
        { label: 'Full Stack Software Engineer', path: '/Tomas_Vogel_CV_FullStack.pdf' },
        { label: 'BI / Data Analyst', path: '/Tomas_Vogel_CV_BI_Data_Analyst.pdf' },
        { label: 'Infrastructure / Systems Engineer', path: '/Tomas_Vogel_CV_Infrastructure_Systems.pdf' },
        { label: 'DevOps / Infrastructure', path: '/Tomas_Vogel_CV_DevOps_Infrastructure.pdf' }
      ]
    },
    ui: {
      navExperience: 'Experience',
      navSkills: 'Skills',
      navEducation: 'Education',
      navContact: 'Contact',
      sectionExperience: 'Experience',
      sectionSkills: 'Technical skills',
      sectionEducation: 'Education, certifications & clearances',
      sectionContact: 'Contact',
      highlightsLabel: 'At a glance',
      educationLabel: 'Education',
      certificationsLabel: 'Certifications',
      clearancesLabel: 'Field & operational clearances',
      present: 'Present',
      downloadCv: 'Download CV',
      copyEmail: 'Copy email',
      copied: 'Email copied',
      verifyCredential: 'View credential',
      languageLabel: 'Language',
      footerNote: 'IT/OT · Critical infrastructure · Industrial telecommunications',
      cvMenuLabel: 'Choose a version',
      cvPrimaryBadge: 'Primary'
    }
  }
};
