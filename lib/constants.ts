import type { LocalizedString } from '@/lib/i18n/types';

export const profile = {
	fullName: 'Julián Andrés Caracas',
	role: {
		es: 'Desarrollador de Software',
		en: 'Software Developer',
	} satisfies LocalizedString,
	availability: {
		es: 'Abierto a oportunidades',
		en: 'Open to opportunities',
	} satisfies LocalizedString,
	/** Frase del inicio, bajo el cargo. */
	headline: {
		es: 'Desarrollo software para resolver problemas reales y simplificar procesos.',
		en: 'I build software to solve real problems and simplify processes.',
	} satisfies LocalizedString,
	bio: {
		es: 'Soy ingeniero de sistemas y tecnólogo en Gestión de Sistemas de la Información, con más de dos años de experiencia en soporte TI e infraestructura en el sector salud. Actualmente enfoco mi experiencia en el desarrollo de aplicaciones empresariales, participando en la construcción de soluciones desde el diseño de interfaces y la lógica de negocio hasta la gestión de datos y su despliegue.',
		en: 'I am a systems engineer and Information Systems Management technologist with more than two years of experience in IT support and infrastructure in the healthcare sector. I now focus that experience on developing enterprise applications, helping to build solutions from interface design and business logic to data management and deployment.',
	} satisfies LocalizedString,
	/** "Sobre mí": el primer párrafo va destacado. */
	about: {
		es: [
			'Me gusta entender cómo funcionan las cosas antes de empezar a construirlas: cómo se desarrolla un proceso, qué necesidades existen y cómo la tecnología puede hacerlo más eficiente.',
			'Comencé mi trayectoria profesional en soporte técnico e infraestructura TI, trabajando directamente con usuarios, equipos y sistemas en diferentes entornos organizacionales. Esta experiencia me permitió adquirir una base sólida en la gestión de tecnologías, resolución de problemas y atención de necesidades técnicas, además de comprender cómo la tecnología impacta los procesos cotidianos de las organizaciones.',
			'Posteriormente, asumí responsabilidades en la gestión de TI de una IPS, donde, además de administrar sistemas e infraestructura, trabajé de cerca con diferentes áreas de la organización, como facturación y gestión humana. Esta experiencia me permitió comprender sus procesos, identificar necesidades y encontrar oportunidades para optimizarlos mediante la tecnología. A partir de una necesidad identificada en el área de facturación, desarrollé Radi (antes Renombrador EPS), una herramienta que surgió para simplificar y automatizar una tarea que se realizaba manualmente, convirtiendo un problema operativo en una solución de software.',
			'Más adelante, en ILBG, fortalecí mi experiencia en el desarrollo de aplicaciones empresariales, participando en la implementación de funcionalidades, mejoras de plataformas, automatización de procesos e integración de diferentes componentes de software. Allí trabajé tanto en frontend como en backend, bases de datos y soluciones orientadas a optimizar procesos.',
			'Actualmente enfoco mi perfil en el desarrollo de software, combinando mi experiencia en sistemas con la construcción de aplicaciones y soluciones tecnológicas. Me interesa crear software que responda a necesidades reales, que sea funcional, mantenible y que aporte valor a quienes lo utilizan.',
		],
		en: [
			'I like to understand how things work before I start building them: how a process is carried out, what needs exist and how technology can make it more efficient.',
			'I began my professional career in technical support and IT infrastructure, working directly with users, equipment and systems in different organisational environments. This experience gave me a solid foundation in technology management, problem-solving and meeting technical needs, and helped me understand how technology affects the everyday processes of organisations.',
			'I later took on IT management responsibilities at an IPS (healthcare provider), where, in addition to managing systems and infrastructure, I worked closely with different areas of the organisation, such as billing and human resources. This experience allowed me to understand their processes, identify needs and find opportunities to optimise them through technology. In response to a need identified in the billing department, I developed Radi (formerly Renombrador EPS), a tool created to simplify and automate a task that was done manually, turning an operational problem into a software solution.',
			'After that, at ILBG, I strengthened my experience in enterprise application development, taking part in feature implementation, platform improvements, process automation and the integration of different software components. There I worked on both frontend and backend, as well as databases and solutions aimed at optimising processes.',
			'I currently focus on software development, combining my experience in systems with building applications and technology solutions. I am interested in creating software that meets real needs, is functional and maintainable, and adds value for the people who use it.',
		],
	},
	focus: {
		es: 'Desarrollo de Software · Aplicaciones Empresariales · Automatización · Integración de Sistemas',
		en: 'Software Development · Enterprise Applications · Automation · Systems Integration',
	} satisfies LocalizedString,
	location: {
		es: 'Cartago, Valle del Cauca, Colombia',
		en: 'Cartago, Valle del Cauca, Colombia',
	} satisfies LocalizedString,
	phone: '+573043432942',
	phoneLabel: '+57 304 343 2942',
	email: 'andrescaracas0623@gmail.com',
	cv: '/CVs/JULIAN_ANDRES_CARACAS_CV.pdf',
	/** Avatar ilustrado de "Sobre mí". */
	avatar: '/images/avatar.webp',
	avatarAlt: {
		es: 'Avatar ilustrado de Julián en un escritorio de desarrollo',
		en: 'Illustrated avatar of Julián at a development desk',
	} satisfies LocalizedString,
	languages: {
		es: 'Español nativo · Inglés A2',
		en: 'Native Spanish · English A2',
	} satisfies LocalizedString,
};

export const siteConfig = {
	name: profile.fullName,
	url: 'https://juliancaracas.dev',
	nav: [
		{ key: 'projects', href: '#proyectos' },
		{ key: 'about', href: '#sobre-mi' },
		{ key: 'experience', href: '#experiencia' },
		{ key: 'skills', href: '#habilidades' },
		{ key: 'education', href: '#formacion' },
		{ key: 'contact', href: '#contacto' },
	] as const,
	links: {
		github: 'https://github.com/julianandrescaracas0623',
		linkedin: 'https://www.linkedin.com/in/julianandrescaracas/',
		whatsapp: 'https://wa.me/573043432942',
	},
};

/* ------------------------------------------------------------------ */
/* Experiencia                                                        */
/* ------------------------------------------------------------------ */

/** Etiqueta de una lista: un nombre propio (`'React'`) o un texto que se traduce. */
export type Term = string | LocalizedString;

export type Experience = {
	/** Identifica el puesto en los enlaces: `#experiencia-<id>`. */
	id: string;
	dates: LocalizedString;
	sector: LocalizedString;
	role: LocalizedString;
	org: LocalizedString;
	bullets: LocalizedString[];
	tags: Term[];
	/** Slugs de los proyectos hechos en este puesto: enlazan a su caso de estudio. */
	projects?: string[];
};

export const experiences: Experience[] = [
	{
		id: 'ilbg',
		dates: { es: 'Ago 2026 — Nov 2026', en: 'Aug 2026 — Nov 2026' },
		sector: { es: 'Banca', en: 'Banking' },
		role: { es: 'Desarrollador de Software Junior', en: 'Junior Software Developer' },
		org: {
			es: 'ILBG S.A.S. · Plataforma IAM · Cliente principal: Banco Itaú',
			en: 'ILBG S.A.S. · IAM platform · Main client: Banco Itaú',
		},
		bullets: [
			{
				es: 'Desarrollé funcionalidades de la plataforma IAM con React, Python y Flask: gestión de usuarios, roles y permisos mediante RBAC.',
				en: 'Developed IAM platform features with React, Python and Flask: user, role and permission management through RBAC.',
			},
			{
				es: 'Construí el módulo Automations de la plataforma, que automatiza tareas manuales de Jira y procesos internos.',
				en: 'Built the platform Automations module, which automates manual Jira tasks and internal processes.',
			},
			{
				es: 'Mejoré la interfaz de varios módulos e incorporé funcionalidades que ampliaron las capacidades de la plataforma.',
				en: 'Improved the UI of several modules and added features that extended the platform’s capabilities.',
			},
			{
				es: 'Consultas y validaciones de datos en Microsoft SQL Server para funcionalidades de gestión de accesos.',
				en: 'Data queries and validation in Microsoft SQL Server for access management features.',
			},
			{
				es: 'Análisis de requerimientos y elaboración de especificaciones funcionales de módulos y flujos empresariales.',
				en: 'Requirements analysis and functional specifications for modules and business flows.',
			},
		],
		tags: ['IAM', 'React', 'Python', 'Flask', 'SQL Server', 'RBAC', 'Jira'],
	},
	{
		id: 'ips-salud-integral',
		dates: { es: '2025 — 2026', en: '2025 — 2026' },
		sector: { es: 'Sector salud', en: 'Healthcare' },
		role: { es: 'Líder IT y Apoyo Administrativo', en: 'IT Lead and Administrative Support' },
		org: { es: 'IPS Salud Integral · Cartago', en: 'IPS Salud Integral · Cartago' },
		bullets: [
			{
				es: 'Desarrollé y desplegué Radi (antes Renombrador EPS), una aplicación web con Flask y React para el área de facturación. Automatiza la preparación de las cuentas médicas para radicar: renombra y organiza los soportes (PDF, RIPS y CUV) con reglas configurables por EPS y prepagada, los agrupa por número de factura y avisa cuáles facturas están incompletas antes de radicar.',
				en: 'Developed and deployed Radi (formerly Renombrador EPS), a Flask and React web application for the billing department. It automates preparing medical claims for filing: it renames and organises the support files (PDF, RIPS and CUV) with configurable rules for each EPS and prepaid insurer, groups them by invoice number and flags incomplete invoices before filing.',
			},
			{
				es: 'Desarrollé funcionalidades para Clisoft, plataforma clínica SaaS multi-tenant.',
				en: 'Developed features for Clisoft, a multi-tenant clinical SaaS platform.',
			},
			{
				es: 'Administré cuentas, accesos y permisos; soporte a sistemas, equipos, impresoras y conectividad.',
				en: 'Managed accounts, access and permissions; support for systems, equipment, printers and connectivity.',
			},
			{
				es: 'Mantenimiento de equipos, documentación y seguimiento de incidentes.',
				en: 'Equipment maintenance, documentation and incident tracking.',
			},
			{
				es: 'Capacité a usuarios en herramientas digitales y seguridad de la información.',
				en: 'Trained users on digital tools and information security.',
			},
		],
		tags: [
			'Python', 'Flask', 'React', 'TypeScript', 'Docker', 'Coolify', 'Traefik', 'Clisoft', 'Multi-tenant',
			{ es: 'Gestión de accesos', en: 'Access management' }, { es: 'Soporte TI', en: 'IT support' },
		],
		projects: ['renombrador-eps'],
	},
	{
		id: 'akorbi',
		dates: { es: '2024', en: '2024' },
		sector: { es: 'BPO bilingüe', en: 'Bilingual BPO' },
		role: { es: 'Analista de IT', en: 'IT Analyst' },
		org: {
			es: 'Akorbi S.A.S. · Call center bilingüe · Pereira, Risaralda',
			en: 'Akorbi S.A.S. · Bilingual call center · Pereira, Risaralda',
		},
		bullets: [
			{
				es: 'Atención y seguimiento de incidentes técnicos, diagnóstico de fallas y documentación de soluciones.',
				en: 'Handled and tracked technical incidents, diagnosed faults and documented solutions.',
			},
			{
				es: 'Mantenimiento de infraestructura tecnológica, pruebas de funcionamiento y soporte a usuarios y áreas internas.',
				en: 'Maintained technology infrastructure, ran functional tests and supported users and internal teams.',
			},
		],
		tags: ['Microsoft 365', 'Azure', { es: 'Documentación', en: 'Documentation' }, { es: 'Gestión de incidentes', en: 'Incident management' }],
	},
	{
		id: 'biotecnologia-dental',
		dates: { es: '2023', en: '2023' },
		sector: { es: 'Salud dental', en: 'Dental care' },
		role: {
			es: 'Asistente de Soporte Técnico / Administrativo',
			en: 'Technical Support / Administrative Assistant',
		},
		org: {
			es: 'Biotecnología Dental · Clínica odontológica · Cartago',
			en: 'Biotecnología Dental · Dental clinic · Cartago',
		},
		bullets: [
			{
				es: 'Soporte técnico para equipos de cómputo: diagnóstico, resolución de problemas y mantenimiento.',
				en: 'Technical support for computer equipment: diagnosis, troubleshooting and maintenance.',
			},
			{
				es: 'Apoyo a procesos administrativos del área.',
				en: 'Support for the department’s administrative processes.',
			},
		],
		tags: ['Windows', { es: 'Soporte hardware', en: 'Hardware support' }, 'Excel'],
	},
];

/* ------------------------------------------------------------------ */
/* Proyectos                                                           */
/* ------------------------------------------------------------------ */

export type Decision = {
	n: string;
	title: LocalizedString;
	body: LocalizedString;
};

/** Piezas de un sistema, agrupadas por capa y en el orden en que viaja una petición. */
export type Architecture = {
	layers: {
		label: LocalizedString;
		parts: { name: LocalizedString; detail: LocalizedString }[];
	}[];
	note: LocalizedString;
};

export type StackGroup = {
	label: LocalizedString;
	items: Term[];
};

/**
 * Captura o video de demo de un proyecto. El archivo vive en
 * `public/project-images/<slug>/` y `src` empieza por `/`.
 */
export type ProjectMedia = {
	type: 'image' | 'video';
	/**
	 * `cover`: una portada ya compuesta (título + mockup), se muestra tal cual.
	 * `screen` (por defecto): una captura de pantalla; la portada se compone con ella.
	 */
	kind?: 'cover' | 'screen';
	src: string;
	/** Qué se ve en la captura o en el video, para lectores de pantalla. */
	alt: LocalizedString;
	caption?: LocalizedString;
	/** Solo para video: imagen que se muestra antes de reproducirlo. */
	poster?: string;
	/** Medidas reales del archivo, para reservar su espacio antes de que cargue. */
	width?: number;
	height?: number;
};

export type Project = {
	slug: string;
	name: LocalizedString;
	/** Nombre corto para pestañas, tablas y enlaces, si `name` es largo. */
	shortName?: LocalizedString;
	/** Qué es el proyecto, en unos 25 caracteres: encabeza su caso y sale en el buscador. */
	tagline: LocalizedString;
	card: LocalizedString;
	cardChips: string[];
	lead: LocalizedString;
	meta: {
		clientLabel: LocalizedString;
		client: LocalizedString;
		role: LocalizedString;
		status: LocalizedString;
		/** Dónde corre y con qué. El primer dato sale también en la tarjeta del proyecto. */
		deploy: LocalizedString;
		year: LocalizedString;
	};
	problem: LocalizedString;
	principleTitle: LocalizedString;
	principleBody: LocalizedString;
	goal: LocalizedString;
	criteria: LocalizedString[];
	decisionsNote: LocalizedString;
	decisions: Decision[];
	flow: LocalizedString[];
	flowNote: LocalizedString;
	stack: StackGroup[];
	/** Datos que faltan por confirmar. Es una nota interna: no se muestra en el sitio. */
	pending: LocalizedString;
	/** Capturas y videos de demo; la primera pieza es también la portada del proyecto. */
	media: ProjectMedia[];
	/** `repo` solo si el repositorio es público; `presentation`, una landing o defensa del proyecto. */
	links: { live?: string; repo?: string; presentation?: string };
	/** Piezas del sistema por capas, si vale la pena mostrarlas. */
	architecture?: Architecture;
};

export const projects: Project[] = [
	{
		slug: 'assetcontrol',
		name: { es: 'AssetControl', en: 'AssetControl' },
		tagline: { es: 'Inventario de activos fijos', en: 'Fixed-asset inventory' },
		card: {
			es: 'Inventario de activos fijos desde el celular: se escanea el sticker de código de barras, se registra el activo con ubicación, estado, foto y precio, y el informe de valor total queda congelado al cerrar el conteo. Multiempresa, con aislamiento por Row Level Security en PostgreSQL. Ya acompaña la operación de una clínica en su fase piloto.',
			en: 'Fixed-asset inventory from the phone: scan the barcode sticker, register the asset with location, condition, photo and price, and get the total-value report frozen when the count closes. Multi-tenant, isolated with Row Level Security in PostgreSQL. It already supports a clinic’s operations in its pilot phase.',
		},
		cardChips: ['React', 'TypeScript', 'Flask', 'PostgreSQL'],
		lead: {
			es: 'Aplicación web multiempresa para que empresas de cualquier sector registren sus activos fijos (equipos, computadores, mobiliario, maquinaria), los cuenten periódicamente y sepan dónde están, en qué estado se encuentran y cuánto valen. Nació para el conteo anual de una clínica odontológica en Cartago, Colombia, que lo hacía en Excel: cada activo lleva un sticker de código de barras, el conteo se hace desde el navegador del celular y el informe sale con los totales calculados, en PDF y Excel con el logo de la empresa. Hoy está en producción y la clínica ya lo usa en su operación como piloto, el paso previo a sumar otras empresas.',
			en: 'Multi-tenant web application for companies in any sector to register their fixed assets (equipment, computers, furniture, machinery), count them periodically and know where they are, what condition they are in and how much they are worth. It was born for the yearly count of a dental clinic in Cartago, Colombia, that did it in Excel: every asset carries a barcode sticker, counting happens from the phone browser and the report comes out with its totals computed, in PDF and Excel with the company logo. It is now in production and the clinic already uses it in its operations as a pilot, the step before bringing other companies on board.',
		},
		meta: {
			clientLabel: { es: 'Primer cliente', en: 'First client' },
			client: { es: 'Clínica odontológica · Cartago', en: 'Dental clinic · Cartago' },
			role: {
				es: 'Diseño, desarrollo y operación · proyecto propio',
				en: 'Design, development and operations · own project',
			},
			status: {
				es: 'En producción · piloto en operación en una clínica',
				en: 'In production · pilot running at a clinic',
			},
			deploy: {
				es: 'VPS con Docker, Coolify y Traefik · Entornos de pruebas y producción · Datos y fotos en Supabase',
				en: 'VPS with Docker, Coolify and Traefik · Staging and production environments · Data and photos on Supabase',
			},
			year: { es: '2026', en: '2026' },
		},
		problem: {
			es: 'Cada fin de año la clínica cuenta todos sus activos fijos y entrega un informe con el estado, la ubicación y el precio de cada uno. Todo se hacía a mano en Excel: digitar los activos uno a uno, ordenarlos por ubicación y dejar el documento presentable, un trabajo de días. El libro tenía 23 hojas con cada activo repetido en su hoja de ubicación y en la de categoría, seriales repetidos entre ubicaciones, la misma categoría escrita de tres formas distintas y un total que no coincidía con la suma real porque un subtotal omitía tres filas.',
			en: 'Every year-end the clinic counts all of its fixed assets and delivers a report with the condition, location and price of each one. Everything was done by hand in Excel: typing the assets one by one, sorting them by location and making the document presentable, a job of several days. The workbook had 23 sheets with every asset repeated in its location sheet and its category sheet, serial numbers repeated across locations, the same category spelled three different ways and a grand total that did not match the real sum because one subtotal skipped three rows.',
		},
		principleTitle: {
			es: 'Cero digitación innecesaria',
			en: 'Zero unnecessary typing',
		},
		principleBody: {
			es: 'Escanear en vez de escribir, elegir en vez de teclear y copiar un activo parecido en vez de empezar de cero.',
			en: 'Scan instead of write, pick instead of type, and copy a similar asset instead of starting from scratch.',
		},
		goal: {
			es: 'Reemplazar los inventarios manuales (hojas de cálculo, libros o listas en papel) por una aplicación web que permita contar desde cualquier teléfono o computador, guarde el historial de cada conteo y genere el informe de valor total. Estos son los criterios de éxito del MVP:',
			en: 'Replace manual inventories (spreadsheets, ledgers or paper lists) with a web application that allows counting from any phone or computer, keeps the history of every count and produces the total-value report. These are the MVP success criteria:',
		},
		criteria: [
			{
				es: 'Completar el conteo de un área desde el navegador del teléfono, escaneando stickers de código de barras; cada verificación queda guardada en el servidor al confirmarla y, si se corta la conexión, la app avisa y permite reintentar sin duplicar.',
				en: 'Complete the count of an area from a phone browser, scanning barcode stickers; every verification is saved on the server when confirmed and, if the connection drops, the app warns and allows a retry without duplicates.',
			},
			{
				es: 'El informe de valor total coincide con la suma de los activos de la sesión, con cero diferencias, también en el desglose por categoría y por ubicación.',
				en: 'The total-value report matches the sum of the assets in the session, with zero differences, also in the breakdown by category and by location.',
			},
			{
				es: 'Cada activo muestra su historial completo, con quién y cuándo lo verificó.',
				en: 'Every asset shows its full history, with who verified it and when.',
			},
			{
				es: 'Dar de alta un activo nuevo, escaneando su sticker, toma menos de 30 segundos y exige escribir, como máximo, el nombre y el precio.',
				en: 'Registering a new asset by scanning its sticker takes under 30 seconds and requires typing, at most, the name and the price.',
			},
		],
		decisionsNote: {
			es: 'Las decisiones 01, 02 y 03 están registradas como ADR en el repositorio, con contexto, alternativas descartadas y consecuencias; las demás salen de los documentos de arquitectura y modelo de datos, de la constitución del proyecto y de la spec de despliegue. Un cuarto ADR fija que el autor de cada commit es humano y que la configuración de los asistentes de IA con los que se trabaja no se publica.',
			en: 'Decisions 01, 02 and 03 are recorded as ADRs in the repository, with context, rejected alternatives and consequences; the rest come from the architecture and data-model documents, the project constitution and the deployment spec. A fourth ADR establishes that every commit is authored by a human and that the configuration of the AI assistants used in the work is never published.',
		},
		decisions: [
			{
				n: '01',
				title: {
					es: 'Multi-tenant con Row Level Security forzada en PostgreSQL',
					en: 'Multi-tenancy with forced Row Level Security in PostgreSQL',
				},
				body: {
					es: 'Toda tabla de negocio lleva tenant_id y PostgreSQL aplica ENABLE + FORCE ROW LEVEL SECURITY con una política por tenant; la API se conecta con un rol sin SUPERUSER ni BYPASSRLS, distinto del rol que migra, y el CI comprueba que el rol de pruebas tampoco los tenga. La RLS pasó de opcional a obligatoria cuando tres revisiones de la primera spec encontraron fugas entre tenants con un filtro hecho solo en Python; una base por tenant se descartó por su costo de operación. La consola interna que da de alta empresas usa otra identidad y opera sobre varios tenants solo con funciones SECURITY DEFINER acotadas, sin levantar la RLS.',
					en: 'Every business table carries tenant_id and PostgreSQL enforces ENABLE + FORCE ROW LEVEL SECURITY with a per-tenant policy; the API connects with a role that has neither SUPERUSER nor BYPASSRLS, separate from the migration role, and CI checks that the test role lacks them too. RLS went from optional to mandatory after three reviews of the first spec found cross-tenant leaks with a Python-only filter; a database per tenant was ruled out for its operational cost. The internal console that onboards companies uses a separate identity and works across tenants only through narrowly scoped SECURITY DEFINER functions, without lifting RLS.',
				},
			},
			{
				n: '02',
				title: {
					es: 'MVP solo online con un cliente web, no una app local-first',
					en: 'Online-only MVP with a web client, not a local-first app',
				},
				body: {
					es: 'El diseño inicial era una app Expo con SQLite, cola de eventos y sincronización por lotes. Se descartó porque la sincronización (idempotencia, reconciliación, eventos tardíos) era la parte más costosa y riesgosa del proyecto, la clínica tiene internet estable y el objetivo era validar el producto cuanto antes. Quedó una sola web responsive que escanea con la cámara del navegador (ZXing); si una petición falla por red, la interfaz permite reintentar sin duplicar. El ADR fija el criterio de reevaluación: si en el piloto más de un conteo se interrumpe por falta de red, se escribe un ADR de PWA sin conexión.',
					en: 'The original design was an Expo app with SQLite, an event queue and batch synchronisation. It was dropped because sync (idempotency, reconciliation, late events) was the most expensive and riskiest part of the project, the clinic has stable internet and the goal was to validate the product as soon as possible. What remained is a single responsive web app that scans with the browser camera (ZXing); if a request fails on the network, the UI offers a retry that never duplicates. The ADR sets the review trigger: if more than one count is interrupted by a lack of network during the pilot, an offline PWA ADR gets written.',
				},
			},
			{
				n: '03',
				title: {
					es: 'Copia de precio y categoría al contar; totales congelados al cierre',
					en: 'Price and category snapshot at count time; totals frozen at close',
				},
				body: {
					es: 'Cada verificación guarda precio_al_contar y categoria_al_contar. Al cerrar la sesión, una sola función de dominio calcula una vez la lista de activos encontrados y no encontrados y, en la misma transacción, guarda las tres cifras, el desglose por categoría y ubicación y la lista de no encontrados; el informe, la exportación y la evolución del Inicio solo leen. La base exige que el total registrado sea encontrado más no encontrado y un disparador solo permite la transición de abierta a cerrada. El motivo está en el Excel que reemplaza: un total que no coincide con la suma destruye la confianza; versionar el precio en una tabla de historial se descartó por ser más complejo para el mismo resultado.',
					en: 'Each verification stores precio_al_contar and categoria_al_contar. On close, a single domain function computes the list of found and not-found assets once and, in the same transaction, stores the three figures, the breakdown by category and location and the not-found list; the report, the export and the dashboard trend only read them. The database requires the registered total to equal found plus not found, and a trigger allows only the open-to-closed transition. The reason lies in the spreadsheet it replaces: a total that does not match the sum destroys trust; versioning prices in a history table was ruled out as more complex for the same result.',
				},
			},
			{
				n: '04',
				title: {
					es: 'Registros inmutables e idempotencia con UUID del cliente',
					en: 'Immutable records and idempotency with client-generated UUIDs',
				},
				body: {
					es: 'Las verificaciones, los eventos de historial y las fotos solo se insertan, con un UUID generado en el cliente: un doble toque o un reintento tras un corte de red no duplica. El orden lo da un seq bigint generado en el servidor, nunca la hora del teléfono. Dos personas que cuentan la misma sala generan dos verificaciones, no un conflicto: para el informe cuenta la última por sesión y activo. Una verificación contra una sesión cerrada responde 409 sesion_cerrada.',
					en: 'Verifications, history events and photos are insert-only, keyed by a client-generated UUID: a double tap or a retry after a network drop does not duplicate. Ordering comes from a server-generated bigint seq, never from the phone clock. Two people counting the same room produce two verifications, not a conflict: the report takes the latest per session and asset. A verification against a closed session returns 409 sesion_cerrada.',
				},
			},
			{
				n: '05',
				title: {
					es: 'Concurrencia optimista, borrado lógico y privilegio mínimo',
					en: 'Optimistic concurrency, logical deletes and least privilege',
				},
				body: {
					es: 'Las ediciones de un activo van con row_version e If-Match: si dos personas editan a la vez, la segunda recibe 412 y recarga en vez de pisar el cambio. El rol de la aplicación no tiene DELETE en ninguna tabla y cada migración de Alembic le concede solo SELECT, INSERT y UPDATE sobre las columnas que necesita; un activo se da de baja con su evento y una foto retirada no se puede volver a tocar. Los precios son NUMERIC(14,2), nunca float, y solo el administrador los ve: el filtrado por rol vive en el servidor y cada endpoint trae su prueba.',
					en: 'Asset edits carry row_version and If-Match: if two people edit at once, the second gets a 412 and reloads instead of overwriting the change. The application role has no DELETE on any table and each Alembic migration grants it only SELECT, INSERT and UPDATE on the columns it needs; an asset is written off with its event and a retired photo cannot be touched again. Prices are NUMERIC(14,2), never float, and only the administrator sees them: role-based filtering lives on the server and every endpoint ships its own test.',
				},
			},
			{
				n: '06',
				title: {
					es: 'Un contenedor en un VPS propio; Supabase solo como base administrada',
					en: 'One container on a self-managed VPS; Supabase only as a managed database',
				},
				body: {
					es: 'Dockerfile.prod compila la web y la sirve con gunicorn en el mismo origen que la API (/ y /api), con un usuario sin privilegios y salud por /api/ready. Corre en un VPS gestionado con Coolify y Traefik, con dos entornos: develop se despliega automáticamente a pruebas y main a producción de forma manual, cada uno con su proyecto Supabase y sus secretos. Supabase aporta solo PostgreSQL 17 y el almacenamiento S3 de las fotos: sin Supabase Auth ni Data API, con REVOKE a anon y authenticated, y Flask como único acceso a los datos. Las migraciones se aplican desde fuera del servidor con el rol migrador, antes de desplegar; esa credencial nunca llega al VPS.',
					en: 'Dockerfile.prod builds the web app and serves it with gunicorn on the same origin as the API (/ and /api), as an unprivileged user with a health check on /api/ready. It runs on a VPS managed with Coolify and Traefik, with two environments: develop deploys automatically to staging and main to production by hand, each with its own Supabase project and secrets. Supabase provides only PostgreSQL 17 and the S3 photo storage: no Supabase Auth or Data API, with REVOKE for anon and authenticated, and Flask as the only path to the data. Migrations run from outside the server with the migration role, before deploying; that credential never reaches the VPS.',
				},
			},
		],
		flow: [
			{ es: 'Abrir sesión de conteo', en: 'Open a count session' },
			{ es: 'Escanear el sticker', en: 'Scan the sticker' },
			{ es: 'Alta por escaneo si no existe', en: 'Scan-to-create if it does not exist' },
			{ es: 'Confirmar ubicación y estado', en: 'Confirm location and condition' },
			{ es: 'Verificación con UUID del cliente', en: 'Verification with client UUID' },
			{ es: 'Resolver discrepancias y cerrar', en: 'Resolve discrepancies and close' },
			{ es: 'Informe congelado a PDF y Excel', en: 'Frozen report to PDF and Excel' },
		],
		flowNote: {
			es: 'El contador abre la sesión y escanea el código de barras del sticker. Si el activo existe, se abre; si no existe en la empresa, la app ofrece crearlo con ese código, con autocompletado y la opción de copiar un activo parecido. Al confirmar ubicación y estado, el cliente envía la verificación con un UUID propio: si la red falla, reintentar no duplica, y una sesión ya cerrada responde 409. El administrador revisa pendientes y discrepancias (un activo hallado en otro lugar o en otro estado), cierra la sesión y el servidor congela las tres cifras y el desglose por categoría y ubicación; el informe en PDF y Excel, con el logo de la empresa, solo los lee.',
			en: 'The counter opens the session and scans the barcode on the sticker. If the asset exists, it opens; if it does not exist in the company, the app offers to create it with that code, with autocomplete and the option to copy a similar asset. On confirming location and condition, the client sends the verification with its own UUID: if the network fails, retrying does not duplicate, and an already closed session returns 409. The administrator reviews pending items and discrepancies (an asset found in another place or in another condition), closes the session and the server freezes the three figures and the breakdown by category and location; the PDF and Excel report, with the company logo, only reads them.',
		},
		stack: [
			{
				label: { es: 'Cliente web', en: 'Web client' },
				items: [
					'React',
					'TypeScript',
					'Vite',
					'Tailwind CSS',
					'shadcn/ui',
					'TanStack Query',
					{ es: 'ZXing (escaneo en el navegador)', en: 'ZXing (in-browser scanning)' },
					{ es: 'Tipos generados desde OpenAPI', en: 'Types generated from OpenAPI' },
				],
			},
			{
				label: { es: 'API', en: 'API' },
				items: ['Python 3.12', 'Flask', 'SQLAlchemy', 'Alembic', 'gunicorn', 'JWT', 'Argon2'],
			},
			{
				label: { es: 'Datos y archivos', en: 'Data and files' },
				items: [
					'PostgreSQL 17',
					'Row Level Security',
					{ es: 'Almacenamiento S3 (Supabase Storage)', en: 'S3 storage (Supabase Storage)' },
					{ es: 'PDF y Excel (ReportLab, XlsxWriter)', en: 'PDF and Excel (ReportLab, XlsxWriter)' },
				],
			},
			{
				label: { es: 'Infraestructura y CI', en: 'Infrastructure and CI' },
				items: [
					'Docker',
					'Coolify',
					'Traefik',
					{ es: 'Supabase (PostgreSQL administrado)', en: 'Supabase (managed PostgreSQL)' },
					'GitHub Actions',
					'uv',
				],
			},
			{
				label: { es: 'Pruebas y calidad', en: 'Testing and quality' },
				items: ['pytest', 'Vitest', 'Playwright', 'ruff', 'ESLint'],
			},
		],
		pending: {
			es: 'Según el README: segundo factor de autenticación para la consola de plataforma, pruebas con teléfonos, lectores y stickers reales (en curso) con la definición del formato de los stickers y, tras el piloto, las primeras empresas por recomendación. El conteo sin conexión se reevalúa tras el piloto (ADR-002). [AÑADIR: desde cuándo opera el piloto y, cuando termine, activos registrados y tiempo de un conteo antes y después]',
			en: 'Per the README: a second authentication factor for the platform console, ongoing tests with real phones, scanners and stickers along with the final sticker format and, after the pilot, the first companies by referral. Offline counting is reassessed after the pilot (ADR-002). [ADD: when the pilot started and, once it ends, assets registered and time per count before and after]',
		},
		media: [
			{
				type: 'video',
				kind: 'cover',
				src: '/project-images/assetcontrol/video-assetcontrol.mp4',
				poster: '/project-images/assetcontrol/antes-y-ahora.webp',
				width: 1920,
				height: 1080,
				alt: {
					es: 'Video de AssetControl, de menos de un minuto, con música y textos en pantalla. Compara una hoja de cálculo con errores y el inventario por códigos de barras, y muestra el escaneo desde el celular, el alta de un activo, las discrepancias, el informe con el valor total y los permisos por rol. Después presenta a Tavo, el asistente con IA: responde preguntas, prepara un reporte en Excel, propone dos cambios que se confirman por separado y hace lo mismo por WhatsApp. Datos simulados.',
					en: 'A video of AssetControl, under a minute long, with music and on-screen text in Spanish. It compares an error-ridden spreadsheet with a barcode inventory, and shows scanning from the phone, registering an asset, discrepancies, the report with the total value and role permissions. It then introduces Tavo, the AI assistant: it answers questions, prepares an Excel report, proposes two changes that are confirmed one by one and does the same over WhatsApp. Simulated data.',
				},
				caption: {
					es: 'Antes, todo en Excel. Ahora, con un escaneo, y con Tavo para preguntar. Datos simulados.',
					en: 'Before, everything in Excel. Now, with a scan, and with Tavo to ask. Simulated data.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/assetcontrol/escanear-sticker.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Celular con la pantalla de conteo: la cámara lee el código de barras AC-000493 de un sticker, que se ve ampliado al lado.',
					en: 'Phone on the counting screen: the camera reads barcode AC-000493 from a sticker, shown enlarged beside it.',
				},
				caption: {
					es: 'El conteo se hace desde el celular, con la cámara.',
					en: 'Counting is done from the phone, with its camera.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/assetcontrol/alta-de-activo.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Celular con el formulario Registrar activo: código del sticker, nombre, precio de compra, categoría y ubicación.',
					en: 'Phone with the Register asset form: sticker code, name, purchase price, category and location.',
				},
				caption: {
					es: 'Un activo sin registrar se da de alta en medio del conteo.',
					en: 'An unregistered asset can be added in the middle of a count.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/assetcontrol/discrepancias.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Pantalla Discrepancias con dos activos vistos en una ubicación distinta de la registrada y los botones Aplicar y Descartar en cada uno.',
					en: 'Discrepancies screen with two assets seen in a location other than the registered one, each with Apply and Discard buttons.',
				},
				caption: {
					es: 'Lo que apareció en otro lugar se revisa antes de moverlo.',
					en: 'Anything seen elsewhere is reviewed before it is moved.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/assetcontrol/informe-valor-total.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Valor total registrado de un inventario de ejemplo, 55.480.000 pesos, junto al informe del conteo en PDF y la opción de Excel.',
					en: 'Total registered value of a sample inventory, 55,480,000 pesos, next to the count report in PDF and the Excel option.',
				},
				caption: {
					es: 'El conteo termina en un informe en PDF o Excel. Cifras simuladas.',
					en: 'The count ends in a PDF or Excel report. Simulated figures.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/assetcontrol/historial-de-activo.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Ficha de un activo con sus datos de identificación y, a la derecha, el historial: movido por el conteo, verificado en otra ubicación y verificado en conteos anteriores.',
					en: 'Asset record with its identification data and, on the right, its history: moved by the count, verified in another location and verified in earlier counts.',
				},
				caption: {
					es: 'Cada activo conserva su historial de conteos y traslados.',
					en: 'Each asset keeps its history of counts and moves.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/assetcontrol/precios-por-rol.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'A la izquierda, el listado del administrador con los precios de compra; a la derecha, el celular de quien cuenta, donde solo aparece el avance del conteo.',
					en: 'On the left, the administrator’s list with purchase prices; on the right, the phone of the person counting, which only shows count progress.',
				},
				caption: {
					es: 'El administrador ve los precios; quien cuenta, no.',
					en: 'The administrator sees prices; the person counting does not.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/assetcontrol/tavo-preguntas.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Chat de Tavo dentro de AssetControl: la pregunta «¿Cuántos activos tenemos?» y la respuesta con el número de activos, el valor total, un daño reportado y dos mantenimientos próximos.',
					en: 'Tavo’s chat inside AssetControl: the question “How many assets do we have?” and the answer with the number of assets, the total value, one reported damage and two upcoming maintenance tasks.',
				},
				caption: {
					es: 'Tavo, el asistente con IA, responde con los datos de la empresa.',
					en: 'Tavo, the AI assistant, answers with the company’s data.',
				},
			},
			{
				type: 'image',
				src: '/project-images/assetcontrol/tavo-reporte-excel.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Chat de Tavo con una tarjeta «Lista de activos (Excel, 24)» y los botones Descargar y Descartar.',
					en: 'Tavo’s chat with a “List of assets (Excel, 24)” card and Download and Discard buttons.',
				},
				caption: {
					es: 'Prepara el reporte en Excel; se descarga con un botón.',
					en: 'It prepares the Excel report; it downloads with one button.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/assetcontrol/tavo-confirmar-cambios.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Chat de Tavo con dos propuestas en tarjetas separadas, enviar a reparación una impresora y programar el mantenimiento mensual de un aire acondicionado, ambas confirmadas.',
					en: 'Tavo’s chat with two proposals on separate cards, sending a printer to repair and scheduling monthly maintenance for an air conditioner, both confirmed.',
				},
				caption: {
					es: 'Tavo propone los cambios y nada se aplica sin confirmar cada uno.',
					en: 'Tavo proposes the changes and nothing is applied until each one is confirmed.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/assetcontrol/tavo-whatsapp.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Celular con un chat de WhatsApp con Tavo: el código de vinculación, una consulta por la bodega, el archivo de activos en Excel y una reparación confirmada con un botón.',
					en: 'Phone with a WhatsApp chat with Tavo: the linking code, a question about the warehouse, the assets Excel file and a repair confirmed with a button.',
				},
				caption: {
					es: 'También por WhatsApp, después de vincular el número con un código.',
					en: 'Also over WhatsApp, after linking the number with a code.',
				},
			},
			{
				type: 'image',
				src: '/project-images/assetcontrol/tavo-permisos.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Pantalla de usuarios con una administradora y un contador, junto a tres puntos: usa los permisos de cada persona, nada cambia sin confirmación y la IA no recibe nombres ni correos.',
					en: 'Users screen with an administrator and a counter, next to three points: it uses each person’s permissions, nothing changes without confirmation and the AI receives no names or emails.',
				},
				caption: {
					es: 'Tavo nunca puede más que quien le habla.',
					en: 'Tavo can never do more than the person talking to it.',
				},
			},
			{
				type: 'image',
				src: '/project-images/assetcontrol/mantenimientos-y-danos.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Pantallas de mantenimientos, con dos activos que vencen en los próximos 30 días, y de daños reportados, con un proyector por atender.',
					en: 'Maintenance screen, with two assets due in the next 30 days, and reported damage screen, with a projector to attend to.',
				},
				caption: {
					es: 'Mantenimientos programados y daños reportados, cada uno con su seguimiento.',
					en: 'Scheduled maintenance and reported damage, each with its follow-up.',
				},
			},
			{
				type: 'image',
				src: '/project-images/assetcontrol/panel-principal.webp',
				width: 1600,
				height: 765,
				alt: {
					es: 'Panel de inicio de AssetControl: menú lateral con inventario, conteo, finanzas y ajustes; tarjetas con los activos de hoy y el valor actual en tiempo real; el último informe cerrado con lo encontrado y no encontrado; y el valor por categoría y por ubicación en barras.',
					en: 'AssetControl home dashboard: side menu with inventory, counting, finance and settings; cards with today’s assets and the live current value; the last closed report with found and not-found totals; and value by category and by location as bars.',
				},
				caption: {
					es: 'El resumen separa el valor en vivo del informe congelado al cerrar un conteo.',
					en: 'The summary keeps the live value apart from the report frozen when a count is closed.',
				},
			},
			{
				type: 'image',
				src: '/project-images/assetcontrol/registrar-activo.webp',
				width: 1600,
				height: 766,
				alt: {
					es: 'Formulario Registrar activo en dos pasos: el código del sticker, que se escanea con el lector USB o la cámara, y los datos del activo (nombre, precio, categoría, ubicación y más datos opcionales); a la derecha, copiar de un activo parecido, la foto y el resumen.',
					en: 'Register asset form in two steps: the sticker code, scanned with the USB reader or the camera, and the asset data (name, price, category, location and optional details); on the right, copy from a similar asset, the photo and the summary.',
				},
				caption: {
					es: 'El registro está pensado para el lector de códigos: el cursor empieza en el sticker.',
					en: 'Registration is built around the barcode reader: the cursor starts on the sticker.',
				},
			},
			{
				type: 'image',
				src: '/project-images/assetcontrol/listado-activos.webp',
				width: 1600,
				height: 731,
				alt: {
					es: 'Listado de activos con pestañas por estado (todos, activos, en reparación, dados de baja), buscador por código, nombre o serial, filtro por ubicación y una tabla con código, nombre, categoría, ubicación, estado y precio de compra.',
					en: 'Asset list with tabs by status (all, active, under repair, written off), a search by code, name or serial, a location filter and a table with code, name, category, location, status and purchase price.',
				},
				caption: {
					es: 'Una fila por unidad física, con exportación y alta de activos desde la misma pantalla.',
					en: 'One row per physical unit, with export and asset registration from the same screen.',
				},
			},
		],
		// El entorno de pruebas, con datos ficticios: producción tiene los de la clínica.
		links: {
			live: 'https://dev-assetcontrol.juliancaracas.dev/login',
			repo: 'https://github.com/julianandrescaracas0623/AssetControl',
		},
		architecture: {
			layers: [
				{
					label: { es: 'Interfaz', en: 'Interface' },
					parts: [
						{
							name: { es: 'Aplicación web (React + TypeScript)', en: 'Web app (React + TypeScript)' },
							detail: { es: 'Inicio, conteo, catálogo e informes', en: 'Home, counting, catalogue and reports' },
						},
						{
							name: { es: 'Escáner de código de barras', en: 'Barcode scanner' },
							detail: { es: 'Cámara del teléfono', en: 'Phone camera' },
						},
					],
				},
				{
					label: { es: 'API', en: 'API' },
					parts: [
						{
							name: { es: 'API Flask', en: 'Flask API' },
							detail: {
								es: 'HTTPS + JSON. Reglas de negocio y única fuente de verdad',
								en: 'HTTPS + JSON. Business rules and single source of truth',
							},
						},
					],
				},
				{
					label: { es: 'Datos', en: 'Data' },
					parts: [
						{
							name: { es: 'PostgreSQL', en: 'PostgreSQL' },
							detail: {
								es: 'Entidades e historial, con tenant_id en cada fila',
								en: 'Entities and history, with a tenant_id on every row',
							},
						},
						{
							name: { es: 'Almacenamiento de fotos', en: 'Photo storage' },
							detail: { es: 'Bucket privado, JPEG sin metadatos', en: 'Private bucket, JPEG without metadata' },
						},
					],
				},
			],
			note: {
				es: 'Cuatro piezas: un cliente web, una API, una base de datos y un almacenamiento de fotos. Sin colas, sin servicios de sincronización y sin base local en el cliente.',
				en: 'Four pieces: a web client, an API, a database and photo storage. No queues, no sync services and no local database on the client.',
			},
		},
	},
	{
		slug: 'gestion-documental',
		name: { es: 'Sistema de Gestión Documental', en: 'Document Management System' },
		shortName: { es: 'Gestión documental', en: 'Document system' },
		tagline: { es: 'Proyecto de grado · RBAC', en: 'Degree project · RBAC' },
		card: {
			es: 'Plataforma web para digitalizar, organizar, consultar y controlar el acceso a la documentación administrativa de una organización. Roles, permisos, categorías y etiquetas se configuran desde la propia aplicación, y cada permiso se verifica en la interfaz, en el servidor y en la base de datos.',
			en: 'Web platform to digitise, organise, consult and control access to an organisation’s administrative documents. Roles, permissions, categories and tags are configured from the application itself, and every permission is checked in the interface, on the server and in the database.',
		},
		cardChips: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
		lead: {
			es: 'Trabajo de grado de Tecnólogo en Sistemas de Información (COTECNOVA) con la IPS Salud Integral de Cartago como caso de estudio: un repositorio web que reemplaza las carpetas físicas de documentos administrativos, con control de acceso por roles configurable, permisos separados para ver y descargar, papelera con retención y bitácora de auditoría. Está desplegado en Vercel.',
			en: 'Degree project for the Information Systems Technologist programme (COTECNOVA), with IPS Salud Integral in Cartago as the case study: a web repository that replaces physical folders of administrative documents, with configurable role-based access control, separate view and download permissions, a recycle bin with retention and an audit log. It is deployed on Vercel.',
		},
		meta: {
			clientLabel: { es: 'Contexto', en: 'Context' },
			client: {
				es: 'Caso de estudio: IPS Salud Integral, Cartago · Trabajo de grado en COTECNOVA',
				en: 'Case study: IPS Salud Integral, Cartago · Degree project at COTECNOVA',
			},
			role: {
				es: 'Autor: requisitos, arquitectura y desarrollo',
				en: 'Author: requirements, architecture and development',
			},
			status: {
				es: 'En producción',
				en: 'In production',
			},
			deploy: {
				es: 'Vercel, con vistas previas · Supabase Cloud · Presentación en GitHub Pages',
				en: 'Vercel, with preview deployments · Supabase Cloud · Presentation on GitHub Pages',
			},
			year: { es: '2026', en: '2026' },
		},
		problem: {
			es: 'En la IPS las historias clínicas ya estaban en el software clínico, pero buena parte de la documentación administrativa (órdenes médicas, autorizaciones de las EPS, paquetes de fisioterapia y soportes de facturación) seguía solo en papel: se clasificaba a mano y se guardaba en carpetas y cajas en el área de archivo. Encontrar un documento dependía del personal, el papel se deterioraba o se extraviaba, ocupaba espacio y nadie controlaba quién accedía a la información. Eso afecta la facturación, las auditorías internas y externas y el control documental de talento humano; en salud, un soporte que no aparece puede terminar en glosas, retrasos en los pagos o requerimientos de los entes de control.',
			en: 'At the provider, clinical records were already in the clinical software, but much of the administrative paperwork (medical orders, EPS authorisations, physiotherapy packages and billing records) still existed only on paper: it was classified by hand and stored in folders and boxes in the archive room. Finding a document depended on staff, paper deteriorated or went missing, it took up space and nobody controlled who accessed the information. That affects billing, internal and external audits and HR document control; in healthcare, a missing record can end in rejected invoice items, delayed payments or demands from regulators.',
		},
		principleTitle: {
			es: 'Defensa en profundidad',
			en: 'Defence in depth',
		},
		principleBody: {
			es: 'Cada permiso se verifica en tres capas independientes: la interfaz solo muestra lo que el rol permite, cada Server Action vuelve a validar sesión y permiso, y las políticas RLS de PostgreSQL consultan has_permission(), así que la base de datos rechaza la operación aunque la petición llegue por otra vía. El editor de roles impide la escalada de privilegios: un usuario solo puede otorgar los permisos que él mismo posee.',
			en: 'Every permission is checked in three independent layers: the interface only shows what the role allows, each Server Action re-validates session and permission, and the PostgreSQL RLS policies call has_permission(), so the database rejects the operation even if the request arrives another way. The role editor prevents privilege escalation: a user can only grant permissions they hold themselves.',
		},
		goal: {
			es: 'Desarrollar un sistema web de gestión documental que permita digitalizar, organizar, consultar y controlar la documentación administrativa y de soporte institucional, tomando como caso de estudio la IPS Salud Integral de Cartago. Estos son los objetivos específicos del trabajo de grado y cómo los demuestra el repositorio:',
			en: 'Develop a web document management system to digitise, organise, consult and control administrative and supporting institutional documents, taking IPS Salud Integral in Cartago as the case study. These are the specific objectives of the degree project and how the repository demonstrates them:',
		},
		criteria: [
			{
				es: 'Identificar los requerimientos a partir del caso de estudio: requisitos funcionales y no funcionales, casos de uso, RBAC y criterios de aceptación documentados en .requirements/.',
				en: 'Identify the requirements from the case study: functional and non-functional requirements, use cases, RBAC and acceptance criteria documented in .requirements/.',
			},
			{
				es: 'Diseñar la arquitectura: capas por responsabilidad (interfaz, Server Actions, Supabase), código organizado por features y un modelo RBAC con catálogo de permisos y roles configurables.',
				en: 'Design the architecture: layers by responsibility (interface, Server Actions, Supabase), code organised by feature, and an RBAC model with a permission catalogue and configurable roles.',
			},
			{
				es: 'Codificar el sistema: aplicación desplegada en Vercel, con typecheck, lint y pruebas en CI en cada pull request y push a main.',
				en: 'Build the system: application deployed on Vercel, with typecheck, lint and tests running in CI on every pull request and push to main.',
			},
			{
				es: 'Construir con TDD, con metas de cobertura del 95 % en sentencias, funciones y líneas y del 90 % en ramas.',
				en: 'Build with TDD, targeting 95% coverage of statements, functions and lines and 90% of branches.',
			},
		],
		decisionsNote: {
			es: 'Cada decisión está aplicada en el código y documentada en los scripts SQL de docs/sql/, en los requisitos de .requirements/ y en los mensajes de commit. Separar ver de descargar y hacer obligatoria la categoría nacieron de las observaciones del jurado del trabajo de grado; la papelera, la bitácora y el despliegue reproducible, de una auditoría funcional de septiembre de 2026.',
			en: 'Each decision is implemented in the code and documented in the SQL scripts in docs/sql/, the requirements in .requirements/ and the commit messages. Splitting view from download and making the category required came from the degree project jury’s remarks; the recycle bin, the audit log and the reproducible deployment came from a functional audit in September 2026.',
		},
		decisions: [
			{
				n: '01',
				title: {
					es: 'RBAC configurable desde la aplicación',
					en: 'RBAC configurable from the application',
				},
				body: {
					es: 'Los permisos siguen el formato módulo.acción (documents.read, documents.download, users.create, audit.read…) y se asignan a roles; el administrador crea roles con una matriz de permisos. Vienen dos roles de sistema protegidos contra eliminación: administrador y usuario administrativo. Se descartaron dos alternativas: asignar permisos usuario por usuario, que se vuelve inmanejable cuando la organización crece, y roles fijos en el código, que obligarían a modificar el sistema para cada entidad con una estructura distinta.',
					en: 'Permissions follow the module.action format (documents.read, documents.download, users.create, audit.read…) and are assigned to roles; the administrator creates roles with a permission matrix. Two system roles ship protected against deletion: administrator and administrative user. Two alternatives were ruled out: assigning permissions user by user, which becomes unmanageable as the organisation grows, and fixed roles in the code, which would mean changing the system for every entity with a different structure.',
				},
			},
			{
				n: '02',
				title: {
					es: 'Supabase como backend y la autorización en PostgreSQL',
					en: 'Supabase as the backend, authorisation in PostgreSQL',
				},
				body: {
					es: 'Supabase aporta autenticación, PostgreSQL y almacenamiento de archivos sin un servidor de API aparte; las escrituras pasan por Server Actions de Next.js que validan con Zod y comprueban el permiso con el mismo catálogo que usa la base. La función has_permission(), SECURITY DEFINER, resuelve si auth.uid() tiene la clave a través de su rol, y la usan las políticas RLS de las tablas y del bucket. Tras cada update se hace .select("id"): si RLS bloquea la fila, la acción devuelve error en vez de un éxito silencioso con cero filas.',
					en: 'Supabase provides authentication, PostgreSQL and file storage without a separate API server; writes go through Next.js Server Actions that validate with Zod and check the permission against the same catalogue the database uses. The has_permission() function, SECURITY DEFINER, resolves whether auth.uid() holds the key through its role, and the RLS policies on the tables and the bucket use it. Every update is followed by .select("id"): if RLS blocks the row, the action returns an error instead of a silent success with zero rows.',
				},
			},
			{
				n: '03',
				title: {
					es: 'Ver y descargar son permisos distintos',
					en: 'Viewing and downloading are separate permissions',
				},
				body: {
					es: 'Los archivos van a un bucket privado bajo {usuario}/{documento}/{archivo}, y las políticas de storage solo permiten escribir en el prefijo propio. El navegador nunca recibe un enlace permanente: la ruta de descarga exige documents.download, registra el evento en la bitácora y redirige a una URL firmada de 15 minutos. El permiso se separó de documents.read tras una observación del jurado: los roles de solo lectura podían descargar todo lo que previsualizaban, desde el botón o llamando a la ruta directamente.',
					en: 'Files go to a private bucket under {user}/{document}/{file}, and the storage policies only allow writes to your own prefix. The browser never gets a permanent link: the download route requires documents.download, records the event in the audit log and redirects to a 15-minute signed URL. The permission was split from documents.read after a remark by the jury: read-only roles could download everything they could preview, from the button or by calling the route directly.',
				},
			},
			{
				n: '04',
				title: {
					es: 'Papelera que conserva el archivo, y retención',
					en: 'A recycle bin that keeps the file, and retention',
				},
				body: {
					es: 'Eliminar marca deleted_at y deja el binario en el almacenamiento, así que el documento se restaura desde la papelera; antes, el borrado lógico eliminaba el archivo y no se podía deshacer. El borrado definitivo exige documents.delete (ser el autor no basta) o llega por retención: cada documento admite una fecha retention_until, y una ruta de purga protegida con un secreto elimina fila y archivo de los vencidos y lo anota en la bitácora como acción del sistema.',
					en: 'Deleting sets deleted_at and leaves the binary in storage, so the document can be restored from the recycle bin; before, the logical delete removed the file and could not be undone. Permanent deletion requires documents.delete (being the author is not enough) or comes from retention: each document accepts a retention_until date, and a purge route protected by a secret removes the row and the file of expired documents and records it in the audit log as a system action.',
				},
			},
			{
				n: '05',
				title: {
					es: 'Bitácora de auditoría de solo anexar',
					en: 'Append-only audit log',
				},
				body: {
					es: 'La tabla audit_log no tiene políticas de escritura: solo la llena la función record_audit(), SECURITY DEFINER, que toma el actor de auth.uid() para que nadie registre una acción a nombre de otro. Se consulta y exporta a CSV con el permiso audit.read, y recoge inicios de sesión, cargas, ediciones, descargas, eliminaciones, restauraciones y cambios en usuarios, roles, categorías y etiquetas. Saber quién hizo qué y cuándo era la mayor carencia del sistema frente a su dominio: una IPS pasa auditorías.',
					en: 'The audit_log table has no write policies: only the record_audit() function, SECURITY DEFINER, fills it, taking the actor from auth.uid() so nobody can log an action on someone else’s behalf. It is queried and exported to CSV with the audit.read permission, and captures sign-ins, uploads, edits, downloads, deletions, restores and changes to users, roles, categories and tags. Knowing who did what and when was the system’s biggest gap given its domain: a healthcare provider goes through audits.',
				},
			},
			{
				n: '06',
				title: {
					es: 'TDD, CI y un despliegue que se reproduce con un comando',
					en: 'TDD, CI and a deployment reproducible with one command',
				},
				body: {
					es: 'Las funcionalidades se construyeron escribiendo primero las pruebas (Vitest y Playwright), y GitHub Actions ejecuta typecheck, lint y tests en cada pull request y push a main. El historial de migraciones de Drizzle se había desincronizado de la base real, así que los cambios críticos (RBAC, storage, auditoría, retención) viven como SQL idempotente en docs/sql/ y pnpm db:setup los aplica en orden en un entorno nuevo. Las variables NEXT_PUBLIC_* se validan con Zod al construir: si falta una, el build falla nombrándola en lugar de mostrar una pantalla en blanco.',
					en: 'Features were built by writing the tests first (Vitest and Playwright), and GitHub Actions runs typecheck, lint and tests on every pull request and push to main. The Drizzle migration journal had drifted from the real database, so the critical changes (RBAC, storage, audit, retention) live as idempotent SQL in docs/sql/ and pnpm db:setup applies them in order on a fresh environment. The NEXT_PUBLIC_* variables are validated with Zod at build time: if one is missing, the build fails naming it instead of showing a blank screen.',
				},
			},
		],
		flow: [
			{ es: 'Iniciar sesión', en: 'Sign in' },
			{ es: 'Subir con categoría obligatoria y etiquetas', en: 'Upload with a required category and tags' },
			{ es: 'Buscar y filtrar', en: 'Search and filter' },
			{ es: 'Previsualizar en el navegador', en: 'Preview in the browser' },
			{ es: 'Descargar con URL firmada', en: 'Download through a signed URL' },
			{ es: 'Revisar la bitácora', en: 'Review the audit log' },
		],
		flowNote: {
			es: 'Quien tiene documents.create sube el archivo con título, categoría y, si quiere, etiquetas y descripción; la categoría pasó a ser obligatoria porque, cuando era opcional, quedaban documentos sin clasificar. El binario va al bucket privado y los metadatos a PostgreSQL; si falla el registro en la base o el guardado de etiquetas, el archivo subido se elimina. Con documents.read se encuentra por nombre, categoría, etiqueta o rango de fechas y se previsualiza en el navegador, incluidos Word y Excel. Solo con documents.download se recibe la URL firmada, y cada paso queda en la bitácora que consulta quien tiene audit.read.',
			en: 'Anyone with documents.create uploads the file with a title, a category and, optionally, tags and a description; the category became required because, while it was optional, documents ended up unclassified. The binary goes to the private bucket and the metadata to PostgreSQL; if the database insert or the tag save fails, the uploaded file is removed. With documents.read it can be found by name, category, tag or date range and previewed in the browser, Word and Excel included. Only documents.download returns the signed URL, and every step is written to the audit log that anyone with audit.read can consult.',
		},
		stack: [
			{
				label: { es: 'Frontend', en: 'Frontend' },
				items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'TanStack Query', 'React Hook Form', 'Zod'],
			},
			{
				label: { es: 'Backend y base de datos', en: 'Backend and database' },
				items: ['Supabase Auth', 'PostgreSQL', 'Row Level Security', 'RBAC', 'Supabase Storage', 'Drizzle ORM'],
			},
			{
				label: { es: 'Calidad', en: 'Quality' },
				items: ['TDD', 'Vitest', 'Testing Library', 'Playwright', 'ESLint'],
			},
			{
				label: { es: 'Infraestructura', en: 'Infrastructure' },
				items: ['Vercel', 'Supabase Cloud', 'GitHub Actions', 'GitHub Pages'],
			},
		],
		pending: {
			es: '[AÑADIR: ¿la IPS Salud Integral adoptó el sistema o sigue como demo en producción? Si se usa, cuántos documentos y usuarios tiene. ¿Cuál fue el resultado de la sustentación ante el jurado? En la decisión 02, por qué Supabase y no un backend propio, y qué alternativa se descartó]',
			en: '[ADD: did IPS Salud Integral adopt the system, or does it remain a production demo? If it is in use, how many documents and users it has. What was the outcome of the defence before the jury? In decision 02, why Supabase rather than a custom backend, and which alternative was ruled out]',
		},
		media: [
			{
				type: 'video',
				kind: 'cover',
				src: '/project-images/gestion-documental/video-gestion-documental.mp4',
				poster: '/project-images/gestion-documental/antes-y-ahora.webp',
				width: 1920,
				height: 1080,
				alt: {
					es: 'Video del Sistema de Gestión Documental, de un minuto, con música y textos en pantalla. Compara papeles sueltos con carpetas ordenadas por categoría y muestra cómo se guarda y se busca un documento, los permisos por rol, la papelera y el registro de auditoría, con datos simulados.',
					en: 'A one-minute video of the document management system, with music and on-screen text in Spanish. It compares loose papers with folders sorted by category and shows how a document is stored and found, role permissions, the recycle bin and the audit log, with simulated data.',
				},
				caption: {
					es: 'Antes, en cajas y carpetas. Ahora, cada uno en su lugar. Datos simulados.',
					en: 'Before, in boxes and folders. Now, each one in its place. Simulated data.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/gestion-documental/portada.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Una carpeta abierta de la que salen dos documentos y el panel principal del sistema, junto al título Sistema de Gestión Documental.',
					en: 'An open folder with two documents and the system dashboard coming out of it, next to the title Sistema de Gestión Documental.',
				},
				caption: {
					es: 'El panel principal, con datos de una institución de ejemplo.',
					en: 'The dashboard, with data from a sample institution.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/gestion-documental/guardar.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Formulario Subir documento con el archivo elegido, el título, la categoría Autorizaciones y las etiquetas EPS y Fisioterapia.',
					en: 'Upload document form with the chosen file, the title, the Authorisations category and the tags EPS and Physiotherapy.',
				},
				caption: {
					es: 'Cada documento entra con categoría y etiquetas.',
					en: 'Every document goes in with a category and tags.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/gestion-documental/buscar.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Listado de documentos filtrado con la palabra terapia: cuatro resultados con su categoría, autor, tamaño y fecha.',
					en: 'Document list filtered by the word terapia (therapy): four results with category, author, size and date.',
				},
				caption: {
					es: 'La búsqueda va por título o archivo, con filtros por categoría, etiqueta y fecha.',
					en: 'Search works by title or file name, with filters by category, tag and date.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/gestion-documental/permisos.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'El mismo documento visto con dos roles: Facturación tiene el botón Descargar y Auditoría solo puede verlo.',
					en: 'The same document seen by two roles: Billing has the Download button and Audit can only view it.',
				},
				caption: {
					es: 'Ver y descargar son permisos distintos.',
					en: 'Viewing and downloading are separate permissions.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/gestion-documental/auditoria.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Registro de actividad con la fecha, el usuario, la acción y el documento de cada movimiento, y un sello que dice Registrado.',
					en: 'Activity log with the date, user, action and document of each event, and a stamp reading Registrado (recorded).',
				},
				caption: {
					es: 'La actividad queda registrada con la persona y la fecha.',
					en: 'Activity is logged with the person and the date.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/gestion-documental/tres-capas.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Tres fichas superpuestas con las capas que revisan un permiso: la pantalla, el servidor y la base de datos.',
					en: 'Three overlapping cards with the layers that check a permission: the screen, the server and the database.',
				},
				caption: {
					es: 'Cada permiso se revisa en la pantalla, el servidor y la base de datos.',
					en: 'Each permission is checked on screen, on the server and in the database.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/gestion-documental/portada-panel-principal.webp',
				width: 1200,
				height: 675,
				alt: {
					es: 'Portada del proyecto: a la izquierda, el título Sistema de Gestión Documental; a la derecha, el panel principal de la aplicación con el menú lateral (documentos, subir documento, usuarios, roles, categorías y papelera), contadores de documentos y usuarios, el rol del usuario y accesos rápidos.',
					en: 'Project cover: on the left, the title Sistema de Gestión Documental; on the right, the application dashboard with the side menu (documents, upload document, users, roles, categories and recycle bin), document and user counters, the user role and quick links.',
				},
				caption: {
					es: 'El panel principal muestra solo los accesos que permite el rol del usuario.',
					en: 'The dashboard only shows the shortcuts the user role allows.',
				},
			},
		],
		links: {
			live: 'https://sistema-de-gestion-documental.vercel.app/login',
			repo: 'https://github.com/julianandrescaracas0623/sistema-de-gestion-documental',
			presentation: 'https://julianandrescaracas0623.github.io/sistema-de-gestion-documental/',
		},
	},
	{
		slug: 'renombrador-eps',
		name: { es: 'Radi', en: 'Radi' },
		tagline: { es: 'Radicación de cuentas', en: 'Medical claims filing' },
		card: {
			es: 'Automatiza la preparación de cuentas médicas para radicar: renombra y organiza los soportes (PDF, RIPS, CUV) como los pide cada EPS y prepagada, suma el valor del lote y avisa qué factura está incompleta. En uso diario; cubre SOS, FOMAG, Seguros Bolívar, Coomeva y Seguros Sura.',
			en: 'Automates preparing medical claims for filing: it renames and organises the support files (PDF, RIPS, CUV) the way each EPS and prepaid insurer asks for them, adds up the batch value and flags incomplete invoices. In daily use; covers SOS, FOMAG, Seguros Bolívar, Coomeva and Seguros Sura.',
		},
		cardChips: ['Python', 'Flask', 'React', 'Docker'],
		lead: {
			es: 'Radi automatiza la preparación de cuentas médicas para radicar ante EPS y medicina prepagada: se elige la entidad, se sueltan los ZIP con los soportes y se descarga un paquete con los archivos renombrados y organizados como los pide su portal, con el valor total del lote y aviso de las facturas a las que les falta un archivo obligatorio. Nació como dos notebooks de Jupyter, se llamó Renombrador EPS y hoy el área de facturación de la IPS Salud Integral la usa a diario. Cubre SOS, FOMAG, Seguros Bolívar, Coomeva y Seguros Sura.',
			en: 'Radi automates preparing medical claims for filing with EPS and prepaid health insurers: pick the insurer, drop in the ZIP files with the supporting documents and download a package with the files renamed and organised the way its portal asks for them, with the total value of the batch and a warning for every invoice missing a mandatory file. It started as two Jupyter notebooks, was called Renombrador EPS and is now used daily by the billing team at IPS Salud Integral, a healthcare provider. It covers SOS, FOMAG, Seguros Bolívar, Coomeva and Seguros Sura.',
		},
		meta: {
			clientLabel: { es: 'Contexto', en: 'Context' },
			client: {
				es: 'IPS Salud Integral · Área de facturación',
				en: 'IPS Salud Integral · Billing department',
			},
			role: { es: 'Diseño, desarrollo y despliegue', en: 'Design, development and deployment' },
			status: { es: 'En producción · en uso diario', en: 'In production · in daily use' },
			deploy: {
				es: 'VPS con Docker, Coolify y Traefik · HTTPS con Let’s Encrypt',
				en: 'VPS with Docker, Coolify and Traefik · HTTPS with Let’s Encrypt',
			},
			year: { es: '2026', en: '2026' },
		},
		problem: {
			es: 'Cada EPS y cada prepagada pide los soportes de las facturas (PDF, RIPS en JSON y XML, CUV) con nombres y una organización específicos. Prepararlos a mano significaba renombrar decenas o cientos de archivos uno por uno, separar los soportes de los RIPS en paquetes distintos, agrupar todo por factura y descubrir tarde que a alguna le faltaba un archivo y la radicación sería rechazada: un trabajo repetitivo, lento y propenso a errores de digitación. La primera automatización fueron dos notebooks que corrían en Google Colab; esta herramienta lleva esa lógica a una aplicación web que no exige instalar nada.',
			en: 'Each EPS and prepaid insurer requires invoice support files (PDFs, RIPS in JSON and XML, CUV) with specific names and a specific structure. Preparing them by hand meant renaming dozens or hundreds of files one at a time, splitting supports and RIPS into separate packages, grouping everything by invoice and finding out too late that an invoice was missing a file and the submission would be rejected: repetitive, slow work prone to typing errors. The first automation was two notebooks run in Google Colab; this tool brings that logic to a web application that requires no installation.',
		},
		principleTitle: {
			es: 'Se adapta a la forma de radicar de cada entidad',
			en: 'It adapts to how each insurer takes claims',
		},
		principleBody: {
			es: 'Cada entidad se declara en una sola entrada con su modo de salida, sus reglas de renombrado y la estructura que entrega. La interfaz construye el selector y la vista previa con lo que publica la API: añadir una entidad que use un modo existente no toca el código, y la que pide algo distinto, como Seguros Sura, suma su propio modo.',
			en: 'Each insurer is declared in a single entry with its output mode, its renaming rules and the structure it delivers. The interface builds the selector and the preview from what the API publishes: adding an insurer that uses an existing mode touches no code, and one that asks for something different, such as Seguros Sura, adds its own mode.',
		},
		goal: {
			es: 'Pasar de renombrar archivo por archivo a elegir la entidad, subir los ZIP y descargar el resultado listo para radicar, con aviso previo de las facturas incompletas. Lo que la herramienta tiene que cumplir:',
			en: 'Go from renaming file by file to picking the insurer, uploading the ZIP files and downloading a result ready to file, with advance warning of incomplete invoices. What the tool has to deliver:',
		},
		criteria: [
			{
				es: 'Preparar un lote completo desde el navegador, sin instalar nada: elegir la entidad, subir uno o varios ZIP y descargar el paquete con los nombres y la estructura de carpetas que exige.',
				en: 'Prepare a full batch from the browser, with nothing to install: pick the insurer, upload one or more ZIP files and download the package with the names and folder structure it requires.',
			},
			{
				es: 'Identificar la factura de cada archivo por su número, aunque sus soportes y sus RIPS lleguen en ZIP distintos, y agrupar todo por factura.',
				en: 'Identify each file’s invoice by its number, even when its supports and RIPS arrive in different ZIP files, and group everything by invoice.',
			},
			{
				es: 'Avisar antes de radicar de cada factura a la que le falte un archivo obligatorio: el PDF de la factura (FEV), el RIPS o el CUV.',
				en: 'Warn before filing about every invoice missing a mandatory file: the invoice PDF (FEV), the RIPS or the CUV.',
			},
			{
				es: 'Mostrar el valor total que se va a radicar, leído del XML de cada factura, y separar el de las facturas incompletas.',
				en: 'Show the total value about to be filed, read from each invoice’s XML, and keep the value of incomplete invoices apart.',
			},
			{
				es: 'Aceptar lotes de hasta 2,5 GB (unos 100 ZIP de 20 MB) y permitir volver a descargar el resultado durante 24 horas.',
				en: 'Accept batches of up to 2.5 GB (around 100 ZIP files of 20 MB) and allow the result to be downloaded again for 24 hours.',
			},
		],
		decisionsNote: {
			es: 'El repositorio no tiene ADR: salen del código y sus comentarios, de la guía de despliegue y de los mensajes de commit.',
			en: 'The repository has no ADRs: they come from the code and its comments, the deployment guide and the commit messages.',
		},
		decisions: [
			{
				n: '01',
				title: { es: 'Cada entidad es una entrada de configuración', en: 'Each insurer is a configuration entry' },
				body: {
					es: 'Una entidad es un dataclass inmutable con id, nombre, modo de salida, reglas de renombrado y estructura de la descarga, registrado en un diccionario. El modo decide cómo se empaqueta: carpetas soportes, rips y cuv (SOS); Sop.zip y Rips.zip (FOMAG); un ZIP por factura (Seguros Bolívar); RIPS aparte de los soportes (Coomeva); o una carpeta por cada paso del portal (Seguros Sura). El frontend lee la lista en /api/eps y pinta una tarjeta por entidad.',
					en: 'An insurer is an immutable dataclass with id, name, output mode, renaming rules and download structure, registered in a dictionary. The mode decides the packaging: soportes, rips and cuv folders (SOS); Sop.zip and Rips.zip (FOMAG); one ZIP per invoice (Seguros Bolívar); RIPS apart from the supports (Coomeva); or one folder per portal step (Seguros Sura). The frontend reads the list from /api/eps and renders a card per insurer.',
				},
			},
			{
				n: '02',
				title: { es: 'Mapeo de prefijos editable, el más largo primero', en: 'Editable prefix mapping, longest first' },
				body: {
					es: 'El renombrado sustituye el prefijo del PDF según pares origen → destino que se cargan de la entidad y se pueden editar en pantalla antes de procesar. Los prefijos se prueban del más largo al más corto, para que SI no capture SNFE. Se conserva una regla de los notebooks originales: si en un mismo ZIP coexisten archivos EPI y HEV, los EPI no se renombran.',
					en: 'Renaming replaces the PDF prefix using source → target pairs loaded from the insurer and editable on screen before processing. Prefixes are tried from longest to shortest, so SI does not capture SNFE. One rule from the original notebooks is kept: if EPI and HEV files coexist in the same ZIP, the EPI files are left unrenamed.',
				},
			},
			{
				n: '03',
				title: { es: 'Lotes de 2,5 GB procesados en disco, no en memoria', en: '2.5 GB batches processed on disk, not in memory' },
				body: {
					es: 'Cada ZIP se lee desde el archivo temporal en que Werkzeug guarda la subida, se extrae a un directorio temporal y el ZIP final se escribe directo a disco. Antes el lote y su resultado pasaban por memoria, unas tres veces el tamaño subido; según el commit del cambio, con 2 GB el pico quedó en unos 60 MB y el límite de subida pasó de 200 MB a 2,5 GB con el mismo resultado byte a byte. gunicorn corre con un timeout de 300 s para dar tiempo a los lotes grandes.',
					en: 'Each ZIP is read from the temporary file where Werkzeug stores the upload, extracted into a temporary directory, and the final ZIP is written straight to disk. Previously the batch and its result went through memory, about three times the uploaded size; according to the commit, with 2 GB the peak dropped to about 60 MB and the upload limit went from 200 MB to 2.5 GB with byte-for-byte identical output. gunicorn runs with a 300 s timeout to give large batches time to finish.',
				},
			},
			{
				n: '04',
				title: { es: 'Historial sin base de datos', en: 'History without a database' },
				body: {
					es: 'Cada resultado es un ZIP en disco acompañado de un JSON con su nombre y fecha de creación. Vale 24 horas y la carpeta tiene un tope de 20 GB que descarta primero los más antiguos; los .part de procesos cortados a mitad se limpian solos. El navegador guarda la lista del historial en localStorage y el servidor solo guarda los archivos, sin base de datos ni Redis. En Docker la carpeta vive en un volumen persistente y sobrevive a los redespliegues.',
					en: 'Each result is a ZIP on disk alongside a JSON file with its name and creation time. It is valid for 24 hours and the folder is capped at 20 GB, discarding the oldest first; .part files left by interrupted runs are cleaned up automatically. The browser keeps the history list in localStorage and the server only keeps the files, with no database or Redis. In Docker the folder lives on a persistent volume and survives redeploys.',
				},
			},
			{
				n: '05',
				title: { es: 'La factura se identifica en todo el lote', en: 'Invoices are identified across the whole batch' },
				body: {
					es: 'El número de factura se busca primero en las carpetas que contienen al archivo y luego en su propio nombre, con una expresión regular de prefijo más dígitos, de modo que CRC_…_SI30230 y SI30230.pdf caen en la misma factura. Los avisos de FEV, RIPS o CUV faltantes se calculan sobre el lote completo, porque un RIPS puede venir en otro ZIP que sus soportes. Un nombre repetido recibe el sufijo _DUPLICADO en lugar de pisar al anterior, y el resumen muestra cuántos hubo.',
					en: 'The invoice number is looked up first in the folders containing the file and then in its own name, with a prefix-plus-digits regular expression, so CRC_…_SI30230 and SI30230.pdf land on the same invoice. Missing FEV, RIPS or CUV warnings are computed over the whole batch, because a RIPS file can arrive in a different ZIP from its supports. A repeated name gets a _DUPLICADO suffix instead of overwriting the previous one, and the summary shows how many there were.',
				},
			},
			{
				n: '06',
				title: { es: 'Un contenedor, sin Node en el servidor', en: 'One container, no Node on the server' },
				body: {
					es: 'Flask con gunicorn (2 workers, 4 hilos) sirve la API y el build de React desde la misma imagen, basada en python:3.12-slim y ejecutada con un usuario sin privilegios. frontend/dist se versiona a propósito: la decisión nació cuando el destino era PythonAnywhere, que no compilaba el frontend, y se mantuvo para que la imagen Docker no necesite Node. Coolify construye la imagen desde el Dockerfile en un VPS y Traefik pone el HTTPS con Let’s Encrypt.',
					en: 'Flask with gunicorn (2 workers, 4 threads) serves both the API and the React build from the same image, based on python:3.12-slim and run as an unprivileged user. frontend/dist is committed on purpose: the decision dates from when the target was PythonAnywhere, which did not build the frontend, and was kept so the Docker image needs no Node. Coolify builds the image from the Dockerfile on a VPS and Traefik provides HTTPS with Let’s Encrypt.',
				},
			},
		],
		flow: [
			{ es: 'Elegir la entidad', en: 'Pick the insurer' },
			{ es: 'Soltar los ZIP', en: 'Drop in the ZIP files' },
			{ es: 'Revisar el valor y lo que falta', en: 'Check the value and what is missing' },
			{ es: 'Renombrar el lote', en: 'Rename the batch' },
			{ es: 'Descargar y radicar', en: 'Download and file' },
		],
		flowNote: {
			es: 'Al elegir la entidad se cargan sus reglas, que se pueden ajustar en pantalla. Al soltar los ZIP, el navegador lee el contenido de cada uno sin subirlo y muestra una tabla por factura con lo que trae, lo que le falta y su valor, junto a una vista previa de la descarga. Al renombrar, el servidor extrae cada ZIP, identifica la factura de cada archivo, clasifica soportes, RIPS y CUV y arma el paquete con la estructura de esa entidad. El resultado se puede volver a descargar desde el historial durante 24 horas. Aparte, una calculadora obtiene el porcentaje de copago en medicina prepagada.',
			en: 'Picking the insurer loads its rules, which can be adjusted on screen. When the ZIP files are dropped in, the browser reads the contents of each one without uploading it and shows a table by invoice with what it includes, what is missing and its value, next to a preview of the download. On renaming, the server extracts each ZIP, identifies each file’s invoice, sorts supports, RIPS and CUV and builds the package with that insurer’s structure. The result can be downloaded again from the history for 24 hours. Separately, a calculator works out the co-payment percentage for prepaid plans.',
		},
		stack: [
			{ label: { es: 'Cliente web', en: 'Web client' }, items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'oxlint'] },
			{ label: { es: 'API y procesamiento', en: 'API and processing' }, items: ['Python', 'Flask', 'Werkzeug', 'gunicorn'] },
			{ label: { es: 'Despliegue', en: 'Deployment' }, items: ['Docker', 'Coolify', 'Traefik', 'Let’s Encrypt'] },
			{ label: { es: 'Prototipo', en: 'Prototype' }, items: ['Jupyter Notebook', 'Google Colab'] },
		],
		pending: {
			es: '[AÑADIR: desde cuándo la usa la IPS, cuántos lotes o facturas se preparan con ella al mes y cuánto tardaba un lote a mano frente a hoy; también qué EPS se prevé añadir]',
			en: '[ADD: since when the provider has used it, how many batches or invoices it prepares per month and how long a batch took by hand versus today; also which EPS insurers are planned next]',
		},
		media: [
			{
				type: 'video',
				kind: 'cover',
				src: '/project-images/renombrador-eps/video-radi.mp4',
				poster: '/project-images/renombrador-eps/antes-y-ahora.webp',
				width: 1920,
				height: 1080,
				alt: {
					es: 'Video de Radi, de minuto y medio, con música y textos en pantalla. Muestra cómo era preparar una factura a mano, con archivos repetidos y mal nombrados, cómo queda ordenada para cada una de las cinco entidades y un lote completo de principio a fin, con datos simulados.',
					en: 'A minute-and-a-half video of Radi, with music and on-screen text in Spanish. It shows what preparing an invoice by hand was like, with repeated and misnamed files, how it ends up organised for each of the five insurers and a full batch from start to finish, with simulated data.',
				},
				caption: {
					es: 'Antes, todo a mano. Ahora, con Radi. Datos simulados.',
					en: 'Before, all by hand. Now, with Radi. Simulated data.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/renombrador-eps/cinco-formas-de-pedirla.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'El archivo SI80101.pdf se conecta con los cinco nombres que piden SOS, FOMAG, Seguros Bolívar, Coomeva y Seguros Sura. Debajo, tres problemas: hacerlo uno por uno, entregar todo por separado y que se rechace si falta un archivo.',
					en: 'The file SI80101.pdf connects to the five names that SOS, FOMAG, Seguros Bolívar, Coomeva and Seguros Sura ask for. Below, three problems: doing it one by one, delivering everything separately and being rejected if one file is missing.',
				},
				caption: {
					es: 'El problema: una factura, cinco formas de pedirla.',
					en: 'The problem: one invoice, five ways of asking for it.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/renombrador-eps/automatiza-tu-radicacion.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Pantalla de Radi con un lote de 24 facturas: el valor a radicar, el avance de facturas completas y la tabla por factura, con un aviso de que a una le falta el CUV.',
					en: 'Radi screen with a batch of 24 invoices: the value to file, the progress of complete invoices and the table by invoice, with a warning that one is missing its CUV.',
				},
				caption: {
					es: 'El valor a radicar y el estado de cada factura, antes de renombrar.',
					en: 'The value to file and the state of each invoice, before renaming.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/renombrador-eps/en-tres-pasos.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Los tres pasos de Radi: elegir la aseguradora, soltar los ZIP y ver qué factura está incompleta, y descargar todo en sus carpetas, listo para radicar.',
					en: 'The three steps in Radi: pick the insurer, drop in the ZIP files and see which invoice is incomplete, and download everything in its folders, ready to file.',
				},
				caption: {
					es: 'De los ZIP a la radicación, en tres pasos.',
					en: 'From the ZIP files to filing, in three steps.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/renombrador-eps/cada-entidad.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'A la izquierda, los archivos de una factura como salen del sistema; a la derecha, los mismos archivos en las carpetas que pide el portal de Seguros Sura. Arriba, las cinco entidades: SOS, FOMAG, Seguros Bolívar, Coomeva y Seguros Sura.',
					en: 'On the left, an invoice’s files as they come out of the system; on the right, the same files in the folders the Seguros Sura portal asks for. Above, the five insurers: SOS, FOMAG, Seguros Bolívar, Coomeva and Seguros Sura.',
				},
				caption: {
					es: 'La misma factura, organizada como la pide cada entidad.',
					en: 'The same invoice, organised the way each insurer asks for it.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/renombrador-eps/detecta-lo-que-falta.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Revisión de un lote en Radi: 23 de 24 facturas completas, el valor de la que falta por completar y la tabla, con la factura sin CUV en la primera fila.',
					en: 'Reviewing a batch in Radi: 23 of 24 invoices complete, the value of the one still incomplete and the table, with the invoice missing its CUV in the first row.',
				},
				caption: {
					es: 'Las facturas incompletas salen de primeras.',
					en: 'Incomplete invoices come first.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/renombrador-eps/listo-para-radicar.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Resultado de un lote en Radi: el mensaje Listo para radicar, el botón para descargar el ZIP, el valor listo para radicar y el resumen de archivos.',
					en: 'Result of a batch in Radi: the message Listo para radicar (ready to file), the button to download the ZIP, the value ready to file and the file summary.',
				},
				caption: {
					es: 'La descarga queda disponible 24 horas.',
					en: 'The download stays available for 24 hours.',
				},
			},
			{
				type: 'image',
				kind: 'cover',
				src: '/project-images/renombrador-eps/copagos.webp',
				width: 1600,
				height: 900,
				alt: {
					es: 'Calculadora de copagos de Radi: con un servicio de 386.309 pesos y un copago de 87.798, el paciente paga el 22,727 %.',
					en: 'Radi’s co-payment calculator: for a service of 386,309 pesos and a co-payment of 87,798, the patient pays 22.727%.',
				},
				caption: {
					es: 'Calculadora de copagos para medicina prepagada.',
					en: 'Co-payment calculator for prepaid plans.',
				},
			},
		],
		links: {
			live: 'https://renombrador.juliancaracas.dev',
			repo: 'https://github.com/julianandrescaracas0623/renombrador-eps',
		},
	},
];

export function getProject(slug: string): Project | undefined {
	return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
	const index = projects.findIndex((project) => project.slug === slug);
	return projects[(index + 1) % projects.length];
}

/* ------------------------------------------------------------------ */
/* Habilidades                                                         */
/* ------------------------------------------------------------------ */

export type SkillGroup = {
	id: string;
	label: LocalizedString;
	items: Term[];
};

export const skillGroups: SkillGroup[] = [
	{
		id: 'dev',
		label: { es: 'Desarrollo de software', en: 'Software development' },
		items: [
			'Python', 'Flask', 'React', 'TypeScript', 'JavaScript', 'Next.js', 'Vite',
			'PHP', 'HTML', 'Tailwind CSS', 'shadcn/ui', 'TanStack Query',
			'pytest', 'Vitest', 'Playwright',
		],
	},
	{
		id: 'data',
		label: { es: 'Bases de datos', en: 'Databases' },
		items: ['SQL', 'Microsoft SQL Server', 'MySQL', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'Supabase'],
	},
	{
		id: 'iam',
		label: { es: 'Identidad y acceso', en: 'Identity and access' },
		items: [
			'IAM', 'RBAC', { es: 'Gestión de usuarios, roles y permisos', en: 'User, role and permission management' },
			{ es: 'Arquitectura multi-tenant', en: 'Multi-tenant architecture' }, { es: 'Seguridad de la información', en: 'Information security' },
		],
	},
	{
		id: 'infra',
		label: { es: 'Infraestructura y despliegue', en: 'Infrastructure and deployment' },
		items: [
			'Docker', 'VPS', 'Coolify', 'Traefik', 'Nginx', { es: 'Dominios y HTTPS', en: 'Domains and HTTPS' },
			'Vercel', 'GitHub Pages', 'GitHub Actions', 'CI/CD', 'Linux', 'Windows',
			{ es: 'Redes LAN / WAN / VPN', en: 'LAN / WAN / VPN networking' }, 'Microsoft Azure', 'Microsoft 365',
		],
	},
	{
		id: 'ia',
		label: { es: 'IA aplicada al desarrollo', en: 'AI applied to development' },
		items: [
			'LLM', { es: 'RAG (fundamentos)', en: 'RAG (fundamentals)' }, { es: 'Agentes de IA', en: 'AI agents' }, { es: 'Orquestación de agentes', en: 'Agent orchestration' },
			'Claude Code', 'Cursor', 'Spec-Driven Development',
		],
	},
	{
		id: 'sys',
		label: { es: 'Sistemas y soporte', en: 'Systems and support' },
		items: [
			{ es: 'Soporte técnico', en: 'Technical support' }, { es: 'Administración de sistemas', en: 'Systems administration' }, 'Troubleshooting',
			{ es: 'Terminal Linux', en: 'Linux terminal' }, { es: 'Gestión de incidentes', en: 'Incident management' }, { es: 'Documentación técnica', en: 'Technical documentation' },
		],
	},
	{
		id: 'work',
		label: { es: 'Herramientas y transversales', en: 'Tools and transferable skills' },
		items: [
			'Git', 'GitHub', 'Jira', 'Notion', 'Trello', 'Google Workspace', 'Scrum', 'VS Code',
			{ es: 'Trabajo en equipo', en: 'Teamwork' }, { es: 'Comunicación', en: 'Communication' }, { es: 'Adaptabilidad', en: 'Adaptability' }, { es: 'Aprendizaje continuo', en: 'Continuous learning' },
			{ es: 'Español nativo', en: 'Spanish (native)' }, { es: 'Inglés A2', en: 'English A2' },
		],
	},
];

/** Una capa de la ruta del inicio. Cada habilidad debe existir en `skillGroups`. */
export type RouteLayer = {
	id: string;
	label: LocalizedString;
	skills: string[];
};

/**
 * La ruta de una aplicación, de lo que ve el usuario a lo que corre en el servidor. Los
 * proyectos y puestos de cada habilidad no se escriben aquí: salen de `lib/skills-index.ts`.
 */
export const routeLayers: RouteLayer[] = [
	{ id: 'ui', label: { es: 'Interfaz', en: 'Interface' }, skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'] },
	{ id: 'api', label: { es: 'API', en: 'API' }, skills: ['Python', 'Flask', 'SQLAlchemy'] },
	{ id: 'data', label: { es: 'Datos', en: 'Data' }, skills: ['PostgreSQL', 'Microsoft SQL Server', 'Supabase'] },
	{ id: 'deploy', label: { es: 'Despliegue', en: 'Deployment' }, skills: ['Vercel', 'Coolify', 'Docker', 'GitHub Actions'] },
];

/**
 * Cómo aparece escrita una habilidad en el stack de los proyectos o en las etiquetas de la
 * experiencia cuando el texto no coincide con el de `skillGroups`. Clave: texto en español de
 * la habilidad. Solo sinónimos literales que ya están en los datos; las relaciones que no están
 * en esas etiquetas van en `skillEvidence`.
 */
export const skillAliases: Record<string, string[]> = {
	'Microsoft SQL Server': ['SQL Server'],
	'Microsoft Azure': ['Azure'],
	'Arquitectura multi-tenant': ['Multi-tenant'],
	'Documentación técnica': ['Documentación'],
	'Soporte técnico': ['Soporte TI'],
	Supabase: ['Supabase Auth', 'Supabase Storage', 'Supabase Cloud', 'Supabase (PostgreSQL administrado)'],
	Python: ['Python 3.12'],
	PostgreSQL: ['PostgreSQL 17'],
};

/**
 * Proyectos donde se usó una habilidad que no aparece en su stack, comprobado en el código o en
 * los documentos de cada repositorio. Clave: texto en español de la habilidad; valor: slugs.
 * Solo entra lo que se puede señalar en un repositorio.
 */
export const skillEvidence: Record<string, string[]> = {
	JavaScript: ['gestion-documental'],
	HTML: ['gestion-documental'],
	SQL: ['assetcontrol', 'gestion-documental'],
	'Gestión de usuarios, roles y permisos': ['assetcontrol', 'gestion-documental'],
	'Arquitectura multi-tenant': ['assetcontrol'],
	'Seguridad de la información': ['assetcontrol', 'gestion-documental'],
	VPS: ['assetcontrol', 'renombrador-eps'],
	Nginx: ['renombrador-eps'],
	'Dominios y HTTPS': ['renombrador-eps'],
	Linux: ['assetcontrol', 'renombrador-eps'],
	Windows: ['assetcontrol'],
	'CI/CD': ['assetcontrol', 'gestion-documental'],
	'Agentes de IA': ['assetcontrol', 'gestion-documental'],
	'Orquestación de agentes': ['assetcontrol'],
	'Spec-Driven Development': ['assetcontrol'],
	'Claude Code': ['assetcontrol', 'gestion-documental', 'renombrador-eps'],
	Cursor: ['assetcontrol', 'gestion-documental', 'renombrador-eps'],
	'Administración de sistemas': ['renombrador-eps'],
	Troubleshooting: ['renombrador-eps'],
	'Terminal Linux': ['renombrador-eps'],
	'Documentación técnica': ['assetcontrol', 'gestion-documental', 'renombrador-eps'],
	Git: ['assetcontrol', 'gestion-documental', 'renombrador-eps'],
	GitHub: ['assetcontrol', 'gestion-documental', 'renombrador-eps'],
};

/* ------------------------------------------------------------------ */
/* Formación y certificados                                            */
/* ------------------------------------------------------------------ */

export type Education = {
	dates: LocalizedString;
	title: LocalizedString;
	detail: LocalizedString;
};

export const institution = 'Corporación de Estudios Tecnológicos del Norte del Valle · COTECNOVA, Cartago';

export const education: Education[] = [
	{
		dates: { es: '2021 — 2026', en: '2021 — 2026' },
		title: { es: 'Ingeniero de Sistemas', en: 'Systems Engineer' },
		detail: {
			es: 'Administración de sistemas, seguridad de la información, arquitectura de software y desarrollo.',
			en: 'Systems administration, information security, software architecture and development.',
		},
	},
	{
		dates: { es: '2024', en: '2024' },
		title: {
			es: 'Tecnólogo en Gestión de Sistemas de la Información',
			en: 'Information Systems Management Technologist',
		},
		detail: {
			es: 'Gestión y administración de sistemas.',
			en: 'Systems management and administration.',
		},
	},
	{
		dates: { es: '2021 — 2023', en: '2021 — 2023' },
		title: {
			es: 'Técnico Profesional en Programación de Aplicaciones Informáticas',
			en: 'Professional Technician in Software Application Programming',
		},
		detail: { es: 'Finalizado.', en: 'Completed.' },
	},
];

export type Certificate = {
	/** Identifica el certificado en los enlaces: `#certificado-<id>`. */
	id: string;
	title: LocalizedString;
	issuer: string;
	pdf: string;
	/** Imagen del diploma en `public/images/`. */
	thumbnail?: string;
	/** Se muestran solo si se conocen; no se inventan. */
	year?: string;
	hours?: number;
	credentialUrl?: string;
	/** Habilidades que respalda, con su texto en español de `skillGroups`. */
	skills?: string[];
};

export const certificates: Certificate[] = [
	{
		id: 'sena-scrum',
		title: {
			es: 'Aplicación del marco de trabajo Scrum para proyectos de desarrollo de software',
			en: 'Applying the Scrum framework to software development projects',
		},
		issuer: 'SENA',
		pdf: '/certificate-files/certificado-APLICACION_MARCO_SCRUM.pdf',
		thumbnail: '/images/sena-scrum.webp',
		year: '2026',
		hours: 48,
		skills: ['Scrum'],
	},
	{
		id: 'sena-redes',
		title: { es: 'Redes y seguridad', en: 'Networks and security' },
		issuer: 'SENA',
		pdf: '/certificate-files/certificado-REDES_SEGURIDAD.pdf',
		thumbnail: '/images/sena-redes.webp',
		year: '2024',
		hours: 40,
		skills: ['Redes LAN / WAN / VPN', 'Seguridad de la información'],
	},
	{
		id: 'sena-php',
		title: { es: 'Desarrollo web con PHP', en: 'Web development with PHP' },
		issuer: 'SENA',
		pdf: '/certificate-files/certificado-DESARROLLO_PHP.pdf',
		thumbnail: '/images/sena-php.webp',
		year: '2023',
		hours: 40,
		skills: ['PHP'],
	},
	{
		id: 'tinku-hackathon',
		title: {
			es: 'Primer Hackathon de Inteligencia Artificial en Cartago',
			en: 'First Artificial Intelligence Hackathon in Cartago',
		},
		issuer: 'Tinku',
		pdf: '/certificate-files/tinku.pdf',
		thumbnail: '/images/tinku.webp',
	},
	{
		id: 'certiprof-scrum',
		title: {
			es: 'Scrum Fundamentals Certified (SFPC)',
			en: 'Scrum Fundamentals Certified (SFPC)',
		},
		issuer: 'CertiProf',
		pdf: '/certificate-files/Certificate.pdf',
		thumbnail: '/images/scrum.webp',
		skills: ['Scrum'],
	},
	{
		id: 'platzi-supabase',
		title: {
			es: 'Supabase: bases de datos, autenticación y backend',
			en: 'Supabase: databases, authentication and backend',
		},
		issuer: 'Platzi',
		pdf: '/certificate-files/diploma-supabase.pdf',
		thumbnail: '/images/diploma-supabase.webp',
		skills: ['Supabase'],
	},
	{
		id: 'platzi-arquitectura',
		title: {
			es: 'Fundamentos de Arquitectura de Software',
			en: 'Software Architecture Fundamentals',
		},
		issuer: 'Platzi',
		pdf: '/certificate-files/diploma-fundamentos-arquitectura-software.pdf',
		thumbnail: '/images/arquitectura.jpg',
	},
	{
		id: 'platzi-ingenieria',
		title: {
			es: 'Fundamentos de Ingeniería de Software',
			en: 'Software Engineering Fundamentals',
		},
		issuer: 'Platzi',
		pdf: '/certificate-files/diploma-ingenieria.pdf',
		thumbnail: '/images/ing_de_software.webp',
	},
	{
		id: 'platzi-backend',
		title: {
			es: 'Introducción al Desarrollo Backend',
			en: 'Introduction to Backend Development',
		},
		issuer: 'Platzi',
		pdf: '/certificate-files/diploma-backend.pdf',
		thumbnail: '/images/desarrolla_backend.webp',
	},
	{
		id: 'cotecnova-proteccion',
		title: {
			es: 'Protección Integral de la Información',
			en: 'Comprehensive Information Protection',
		},
		issuer: 'COTECNOVA',
		pdf: '/certificate-files/proteccion_de_informacion.pdf',
		thumbnail: '/images/proteccion_de_informacion.jpeg',
		skills: ['Seguridad de la información'],
	},
];
