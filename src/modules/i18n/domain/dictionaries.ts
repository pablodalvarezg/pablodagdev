import type { Locale } from './locales';

/**
 * English is the reference dictionary: its keys define TranslationKey, so every
 * other locale fails to compile until it covers them all.
 */
const en = {
  'hero.role': 'Full Stack & Software Developer',
  'hero.location': 'Buenos Aires, Argentina',
  'hero.tagline':
    'I pick the right tool for each problem, from custom code to low-code and ERP, and I take care of the data behind it: where it lives, how it moves, and whether the numbers add up.',
  'hero.cta.contact': 'Get in touch',
  'hero.cta.work': 'See the work',

  'meta.home.description':
    'Portfolio of Pablo Álvarez Graña, full stack and software developer based in Buenos Aires.',

  'nav.language': 'Language',
  'theme.toggle': 'Switch between light and dark',
  'language.en': 'English',
  'language.es': 'Español',

  'specialties.eyebrow': 'My Specialties',
  'specialties.title': 'What I can own end to end',
  'specialties.fullstack.title': 'Full Stack (MERN)',
  'specialties.fullstack.body':
    'React and Next.js interfaces over Node APIs in Express or NestJS, with MongoDB or PostgreSQL behind them.',
  'specialties.data.title': 'Data & SQL',
  'specialties.data.body':
    'Modelling, migration and consolidation across SQL Server, PostgreSQL and Supabase, and the pipelines that keep them fed.',
  'specialties.lowcode.title': 'Low/No-Code & Automation',
  'specialties.lowcode.body':
    'Internal tools and automations built in Bubble, Retool, Make and n8n, wired to real APIs.',
  'specialties.erp.title': 'ERP (Odoo)',
  'specialties.erp.body':
    'Functional and technical Odoo work in Python, XML and JavaScript, data migration included.',
  'specialties.ai.title': 'Applied AI',
  'specialties.ai.body': 'LLM integrations inside apps that are already in production.',
  'specialties.seo.title': 'Technical SEO',
  'specialties.seo.body': 'Indexing and performance, worked against Search Console data.',
  'specialties.cta': 'See what I offer',

  'services.eyebrow': 'Services',
  'services.title': 'What I offer',
  'services.web.title': 'Websites',
  'services.web.body':
    'Marketing sites and web applications, from the Figma file to the deploy. React and Next.js where the product is the interface; WordPress or PHP where the content came first.',
  'services.internal.title': 'Internal tools',
  'services.internal.body':
    'The screens a team actually runs on: dashboards, admin panels and back-office flows. Custom-built, or in Retool when low-code gets there sooner and the difference does not matter.',
  'services.automation.title': 'Automation',
  'services.automation.body':
    'The manual step between two systems, removed: scheduled jobs, integrations between APIs, and data pipelines that keep a report current without anyone pasting into a spreadsheet.',
  'services.consulting.title': 'Consulting',
  'services.consulting.body':
    'A second opinion on something that already exists: technical SEO and performance audits, a data model that stopped scaling, or choosing between custom code, low-code and ERP before the budget is spent.',
  'meta.services.description':
    'Websites, internal tools, automation and technical consulting, built end to end by one developer in Buenos Aires.',

  'tech.eyebrow': 'Tech Stack',
  'tech.title': 'Technologies that I work with',

  'experience.eyebrow': 'Experience',
  'experience.title': 'Where I learned all this',
  'experience.present': 'present',
  'experience.assisted-living.summary':
    'Develop new features from Figma designs, build internal tools and data scripts, and support the live website, from bug fixes to performance improvements.',
  'experience.assisted-living-lead.summary':
    'Led the engineering team from June to September 2026; increased site traffic by 50% in three months by improving data quality and creating algorithmically generated profiles. Developed new features from Figma designs to increase traffic, user interaction and time on site. Built internal tools and scripts that periodically enrich the database, supporting lead generation and customer targeting. Designed a scoring system that rates listing completeness and worked on JSON-LD structured data.',
  'experience.sidetool.summary':
    'Built client solutions from scratch, from features to entire apps, with custom APIs and AI integration. Supported live and ongoing projects; managed and improved SQL and NoSQL databases.',
  'experience.activa.summary':
    'Implemented and supported the Odoo ERP, both functionally and technically, using Python, JavaScript, XML and CSS. Supported the Softland ERP with VBScript, SQL and its proprietary language; maintained Microsoft SQL Server and PostgreSQL databases.',
  'experience.freelance.summary':
    'Develop web applications with JavaScript, React, Node.js, Express.js, PHP (WordPress) and Retool.',

  'about.eyebrow': 'About',
  'about.title': 'Who is behind this',
  'about.body':
    'Software Developer in Buenos Aires, with 4+ years of experience building web applications, internal tools and custom APIs with TypeScript, React, Next.js, Node.js and SQL. I currently work on a senior living directory, where I also led the engineering team in 2026, and where data quality work and algorithmically generated profiles increased site traffic by 50% in three months. I also work with AI integration, automation and low-code tools like Retool and Bubble.',
  'about.personal':
    "I trained at Coderhouse and work in English at a C1 level. Away from the keyboard I play padel, collect trading cards and board games, and keep a long-running interest in Japanese culture, cyberpunk aesthetics and sports cars. It's very likely that you'll find some (if not most) of these themes present in my side projects!",

  'work.eyebrow': 'Work',
  'work.title': 'What I have shipped',
  'work.cta': 'Read the case study',

  'activity.eyebrow': 'Activity',
  'activity.title': 'The last month on GitHub',
  'activity.total.one': 'contribution in the last 30 days',
  'activity.total.other': 'contributions in the last 30 days',
  'activity.contribution.one': 'contribution',
  'activity.contribution.other': 'contributions',
  'activity.legend': 'Contributions per day',
  'activity.graph': 'Contributions per day over the last 30 days',
  'activity.profile': 'See the profile on GitHub',

  'upcoming.label': 'Coming soon',
  'upcoming.bank-extract-tool.title': 'Bank Extract Tool',
  'upcoming.bank-extract-tool.summary':
    'Turns a bank statement into an accounting entry that balances: every transaction on the statement mapped to an account, ready to load into the books.',
  'upcoming.umbral.title': 'Umbral',
  'upcoming.umbral.summary':
    'An expense tracker with limits per category, set as a fixed amount or as a share of income, a warning before an expense that breaks one is saved, and a savings forecast built from the last six months.',
  'upcoming.bandeja.title': 'Bandeja',
  'upcoming.bandeja.summary':
    'A runner for americano padel tournaments: automatic pairing rotation, results entered from a phone and an ELO-style ranking, with the live scoreboard synced across devices and an offline queue behind it.',

  'project.role': 'Role',
  'project.period': 'Period',
  'project.client': 'Client',
  'project.stack': 'Stack',
  'project.visit': 'Visit the site',
  'nav.back': 'Back to the hub',

  'contact.eyebrow': 'Contact',
  'contact.title': 'Tell me what you need',
  'contact.body': 'Email is the quickest way to reach me.',
  'contact.email': 'Email',
  'contact.linkedin': 'LinkedIn',
  'contact.github': 'GitHub',
} as const;

export type TranslationKey = keyof typeof en;

/** Every key, derived from the reference dictionary so a test cannot go stale. */
export const TRANSLATION_KEYS = Object.keys(en) as TranslationKey[];

const es: Record<TranslationKey, string> = {
  'hero.role': 'Full Stack & Software Developer',
  'hero.location': 'Buenos Aires, Argentina',
  'hero.tagline':
    'Elijo la herramienta justa para cada problema, desde código a medida hasta low-code y ERP, pensando siempre en los datos que sostienen cada proyecto: dónde viven, cómo se mueven y que los números cierren.',
  'hero.cta.contact': 'Escribime',
  'hero.cta.work': 'Ver el recorrido',

  'meta.home.description':
    'Portfolio de Pablo Álvarez Graña, desarrollador full stack y de software en Buenos Aires.',

  'nav.language': 'Idioma',
  'theme.toggle': 'Cambiar entre claro y oscuro',
  'language.en': 'English',
  'language.es': 'Español',

  'specialties.eyebrow': 'Mi especialidad',
  'specialties.title': 'Lo que puedo ejecutar de la A a la Z',
  'specialties.fullstack.title': 'Full Stack (MERN)',
  'specialties.fullstack.body':
    'Interfaces en React y Next.js sobre APIs de Node con Express o NestJS, y MongoDB o PostgreSQL detrás.',
  'specialties.data.title': 'Data & SQL',
  'specialties.data.body':
    'Modelado, migración y consolidación entre SQL Server, PostgreSQL y Supabase, y los pipelines que los alimentan.',
  'specialties.lowcode.title': 'Low/No-Code y automatización',
  'specialties.lowcode.body':
    'Herramientas internas y automatizaciones en Bubble, Retool, Make y n8n, conectadas a APIs reales.',
  'specialties.erp.title': 'ERP (Odoo)',
  'specialties.erp.body':
    'Implementación funcional y técnica de Odoo en Python, XML y JavaScript, migración de datos incluida.',
  'specialties.ai.title': 'IA aplicada',
  'specialties.ai.body': 'Integración de LLMs en apps que ya están en producción.',
  'specialties.seo.title': 'SEO técnico',
  'specialties.seo.body':
    'Indexación y rendimiento, trabajados contra los datos de Search Console.',
  'specialties.cta': 'Ver qué ofrezco',

  'services.eyebrow': 'Servicios',
  'services.title': 'Qué ofrezco',
  'services.web.title': 'Páginas web',
  'services.web.body':
    'Sitios y aplicaciones web, del archivo de Figma al deploy. React y Next.js cuando el producto es la interfaz; WordPress o PHP cuando primero está el contenido.',
  'services.internal.title': 'Herramientas internas',
  'services.internal.body':
    'Las pantallas con las que un equipo realmente trabaja: dashboards, paneles de administración y flujos de back-office. A medida, o en Retool cuando el low-code llega antes y la diferencia no importa.',
  'services.automation.title': 'Automatizaciones',
  'services.automation.body':
    'El paso manual entre dos sistemas, eliminado: tareas programadas, integraciones entre APIs y pipelines de datos que mantienen un reporte al día sin que nadie copie y pegue en una planilla.',
  'services.consulting.title': 'Consulting',
  'services.consulting.body':
    'Una segunda opinión sobre algo que ya existe: auditorías de SEO técnico y performance, un modelo de datos que dejó de escalar, o elegir entre código a medida, low-code y ERP antes de gastar el presupuesto.',
  'meta.services.description':
    'Páginas web, herramientas internas, automatizaciones y consultoría técnica, construidas de punta a punta por un desarrollador en Buenos Aires.',

  'tech.eyebrow': 'Tech Stack',
  'tech.title': 'Tecnologías con las que trabajo',

  'experience.eyebrow': 'Experiencia',
  'experience.title': 'Dónde aprendí todo esto',
  'experience.present': 'hoy',
  'experience.assisted-living.summary':
    'Desarrollo features nuevas a partir de diseños de Figma, construyo herramientas internas y scripts de datos, y doy soporte al sitio en vivo, desde corrección de bugs hasta mejoras de performance.',
  'experience.assisted-living-lead.summary':
    'Lideré el equipo de ingeniería de junio a septiembre de 2026; aumenté en un 50% el tráfico del sitio en tres meses mejorando la calidad de los datos y creando perfiles generados algorítmicamente. Desarrollé features nuevas a partir de diseños de Figma para aumentar el tráfico, la interacción y el tiempo en el sitio. Construí herramientas internas y scripts que enriquecen la base de datos periódicamente, como apoyo a la generación de leads y la segmentación de clientes. Diseñé un sistema de puntaje que mide qué tan completa está cada ficha y trabajé en los datos estructurados JSON-LD.',
  'experience.sidetool.summary':
    'Construí soluciones para clientes desde cero, desde features hasta apps enteras, con APIs a medida e integración de IA. Di soporte a proyectos en vivo y en curso; administré y mejoré bases de datos SQL y NoSQL.',
  'experience.activa.summary':
    'Implementé y di soporte al ERP Odoo, tanto en lo funcional como en lo técnico, con Python, JavaScript, XML y CSS. Di soporte al ERP Softland con VBScript, SQL y su lenguaje propietario; mantuve bases de datos Microsoft SQL Server y PostgreSQL.',
  'experience.freelance.summary':
    'Desarrollo aplicaciones web con JavaScript, React, Node.js, Express.js, PHP (WordPress) y Retool.',

  'about.eyebrow': 'Sobre mí',
  'about.title': 'Quién está atrás de esto',
  'about.body':
    'Desarrollador de software en Buenos Aires, con más de 4 años de experiencia construyendo aplicaciones web, herramientas internas y APIs a medida con TypeScript, React, Next.js, Node.js y SQL. Hoy trabajo en un directorio de residencias para adultos mayores, donde también lideré el equipo de ingeniería en 2026, y donde el trabajo sobre la calidad de los datos y los perfiles generados algorítmicamente aumentaron en un 50% el tráfico del sitio en tres meses. También trabajo con integración de IA, automatización y herramientas low-code como Retool y Bubble.',
  'about.personal':
    'Me formé en Coderhouse y trabajo en inglés a nivel C1. Lejos del teclado juego al pádel y colecciono cartas y juegos de mesa, y me interesan hace años la estética japonesa, la cyberpunk y los autos deportivos, así que no te sorprendas si alguna de estas cosas aparece en mis side projects.',

  'work.eyebrow': 'Trabajo',
  'work.title': 'Lo que llevo construido',
  'work.cta': 'Leer el case study',

  'activity.eyebrow': 'Actividad',
  'activity.title': 'El último mes en GitHub',
  'activity.total.one': 'contribución en los últimos 30 días',
  'activity.total.other': 'contribuciones en los últimos 30 días',
  'activity.contribution.one': 'contribución',
  'activity.contribution.other': 'contribuciones',
  'activity.legend': 'Contribuciones por día',
  'activity.graph': 'Contribuciones por día en los últimos 30 días',
  'activity.profile': 'Ver el perfil en GitHub',

  'upcoming.label': 'Próximamente',
  'upcoming.bank-extract-tool.title': 'Bank Extract Tool',
  'upcoming.bank-extract-tool.summary':
    'Convierte un resumen bancario en un asiento contable que cuadra: cada movimiento del resumen asignado a una cuenta, listo para cargar en la contabilidad.',
  'upcoming.umbral.title': 'Umbral',
  'upcoming.umbral.summary':
    'Un registro de gastos con límites por categoría, en monto fijo o en porcentaje del ingreso, un aviso antes de guardar el gasto que rompe uno, y un pronóstico de ahorro armado con los últimos seis meses.',
  'upcoming.bandeja.title': 'Bandeja',
  'upcoming.bandeja.summary':
    'Un organizador de torneos americanos de pádel: rotación automática de parejas, resultados cargados desde el celular y ranking tipo ELO, con el marcador en vivo sincronizado entre dispositivos y una cola offline atrás.',

  'project.role': 'Rol',
  'project.period': 'Período',
  'project.client': 'Cliente',
  'project.stack': 'Stack',
  'project.visit': 'Ver el sitio',
  'nav.back': 'Volver al hub',

  'contact.eyebrow': 'Contacto',
  'contact.title': 'Contame qué necesitás',
  'contact.body': 'El mail es la vía más rápida.',
  'contact.email': 'Email',
  'contact.linkedin': 'LinkedIn',
  'contact.github': 'GitHub',
};

const dictionaries: Record<Locale, Record<TranslationKey, string>> = { en, es };

/**
 * Named `get`, not `use`: this runs in Server Components, and a `use` prefix
 * would read as a React hook to both people and the lint rules.
 */
export function getTranslations(locale: Locale) {
  return (key: TranslationKey): string => dictionaries[locale][key];
}
