/**
 * Genera los iconos de las tecnologías: `node scripts/build-icons.mjs`.
 *
 * Se ejecuta a mano al añadir una tecnología; el build del sitio no lo necesita. Descarga los
 * logotipos de versiones fijas y escribe:
 *
 * - `public/icons/tech.svg`: todos los dibujos en un archivo que el navegador descarga una vez.
 * - `lib/tech-icons.ts`: el icono de cada etiqueta y su color en cada tema.
 *
 * Para añadir uno: una línea en `BRANDS` con su nombre en https://simpleicons.org y las etiquetas
 * que lo usan, escritas como en `lib/constants.ts` (en español). Si la marca no está allí, va en
 * `DEVICON_BRANDS`. Si no tiene logotipo, o es un texto que no se lee en pequeño, va en
 * `GENERIC`. Una tecnología que no aparezca aquí no da error: en el stack de un proyecto lleva el
 * icono general de código.
 */
import { mkdirSync, writeFileSync } from 'node:fs';

import { contrast, fitContrast } from '../lib/color.ts';

const SIMPLE_ICONS = 'https://cdn.jsdelivr.net/npm/simple-icons@16.39.0';
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons';

/** Logotipos de Simple Icons (CC0): `nombre: [etiquetas]`. El color es el oficial de la marca. */
const BRANDS = {
	react: ['React'],
	typescript: ['TypeScript'],
	javascript: ['JavaScript'],
	nextdotjs: ['Next.js'],
	vite: ['Vite'],
	html5: ['HTML'],
	php: ['PHP'],
	tailwindcss: ['Tailwind CSS'],
	shadcnui: ['shadcn/ui'],
	reactquery: ['TanStack Query'],
	reacthookform: ['React Hook Form'],
	zod: ['Zod'],
	openapiinitiative: ['Tipos generados desde OpenAPI'],
	python: ['Python', 'Python 3.12'],
	flask: ['Flask'],
	gunicorn: ['gunicorn'],
	jsonwebtokens: ['JWT'],
	postgresql: ['PostgreSQL', 'PostgreSQL 17'],
	mysql: ['MySQL'],
	supabase: [
		'Supabase',
		'Supabase Auth',
		'Supabase Storage',
		'Supabase Cloud',
		'Supabase (PostgreSQL administrado)',
		'Almacenamiento S3 (Supabase Storage)',
	],
	drizzle: ['Drizzle ORM'],
	docker: ['Docker'],
	coolify: ['Coolify'],
	traefikproxy: ['Traefik'],
	nginx: ['Nginx'],
	letsencrypt: ['Let’s Encrypt'],
	vercel: ['Vercel'],
	githubactions: ['GitHub Actions'],
	linux: ['Linux'],
	uv: ['uv'],
	pytest: ['pytest'],
	vitest: ['Vitest'],
	testinglibrary: ['Testing Library'],
	ruff: ['ruff'],
	eslint: ['ESLint'],
	oxc: ['oxlint'],
	jupyter: ['Jupyter Notebook'],
	googlecolab: ['Google Colab'],
	claudecode: ['Claude Code'],
	cursor: ['Cursor'],
	git: ['Git'],
	github: ['GitHub', 'GitHub Pages'],
	jira: ['Jira'],
	notion: ['Notion'],
	trello: ['Trello'],
	google: ['Google Workspace'],
};

/** Marcas que no están en Simple Icons, de Devicon (MIT): `nombre: [archivo, color, etiquetas]`. */
const DEVICON_BRANDS = {
	playwright: ['playwright/playwright-plain', '#2ead33', ['Playwright']],
	sqlserver: ['microsoftsqlserver/microsoftsqlserver-plain', '#ee352c', ['Microsoft SQL Server', 'SQL Server']],
	azure: ['azure/azure-plain', '#0078d4', ['Microsoft Azure', 'Azure']],
	windows: ['windows11/windows11-original', '#0078d4', ['Windows']],
	vscode: ['vscode/vscode-plain', '#007acc', ['VS Code']],
};

/**
 * Conceptos y herramientas sin logotipo: `nombre: [dibujo, etiquetas]`. Son propios, con el
 * mismo trazo que `components/site/icons.tsx`, y llevan el tono suave del color del sitio.
 */
const GENERIC = {
	code: ['<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>', ['Werkzeug']],
	shield: [
		'<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/>',
		[
			'Row Level Security',
			'RBAC',
			'IAM',
			'Argon2',
			'Gestión de accesos',
			'Gestión de usuarios, roles y permisos',
			'Seguridad de la información',
		],
	],
	layers: ['<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>', ['Multi-tenant', 'Arquitectura multi-tenant', 'Clisoft']],
	scan: [
		'<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 9v6M12 9v6M16 9v6"/>',
		['ZXing (escaneo en el navegador)'],
	],
	database: [
		'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
		['SQL', 'SQLAlchemy', 'Alembic'],
	],
	file: [
		'<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
		[
			'PDF y Excel (ReportLab, XlsxWriter)',
			'Excel',
			'Documentación',
			'Documentación técnica',
			'Spec-Driven Development',
		],
	],
	check: ['<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>', ['TDD']],
	server: [
		'<path d="M4 4h16v7H4zM4 13h16v7H4zM8 7.5h.01M8 16.5h.01"/>',
		['VPS', 'Administración de sistemas'],
	],
	globe: [
		'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.5 4.5 3.5 13.5 0 18M12 3c-3.5 4.5-3.5 13.5 0 18"/>',
		['Dominios y HTTPS'],
	],
	network: [
		'<path d="M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4"/>',
		['Redes LAN / WAN / VPN'],
	],
	terminal: ['<path d="M3 5h18v14H3zM7 10l3 2.5L7 15M12 15h5"/>', ['Terminal Linux']],
	cycle: [
		'<path d="M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9M18.5 2.5v4.8h-4.8M5.5 21.5v-4.8h4.8"/>',
		['CI/CD', 'Scrum'],
	],
	spark: [
		'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/>',
		['LLM', 'RAG (fundamentos)', 'Agentes de IA', 'Orquestación de agentes'],
	],
	tool: [
		'<path d="M15.5 4.5a5 5 0 0 0-6.2 6.6L3.5 17l3.5 3.5 5.9-5.8a5 5 0 0 0 6.6-6.2L16 12l-4-4z"/>',
		['Soporte técnico', 'Soporte TI', 'Soporte hardware', 'Troubleshooting', 'Gestión de incidentes'],
	],
	apps: ['<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>', ['Microsoft 365']],
};

/* Colores -------------------------------------------------------------- */

/** Los mismos fondos de referencia que `lib/accent.ts`: el caso más difícil de cada tema. */
const DARK_BACKGROUND = '#1d1f1d';
const LIGHT_BACKGROUND = '#dfe3e0';

/** Color de una marca en cada tema. Los logotipos negros o grises usan el color del texto. */
function colorsOf(hex) {
	const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
	if (Math.max(...channels) - Math.min(...channels) < 24) return ['var(--fg)', 'var(--fg)'];
	const dark = contrast(hex, DARK_BACKGROUND) >= 4.5 ? hex : fitContrast(hex, DARK_BACKGROUND, 4.5, 'lighten');
	const light = contrast(hex, LIGHT_BACKGROUND) >= 3.2 ? hex : fitContrast(hex, LIGHT_BACKGROUND, 3.2, 'darken');
	return [dark, light];
}

/* Descarga ------------------------------------------------------------- */

async function get(url) {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`${response.status} en ${url}`);
	return response.text();
}

/** Medidas y trazos de un SVG. Solo se aceptan trazos: nada de scripts, estilos ni enlaces. */
function shapesOf(svg, name) {
	const viewBox = svg.match(/viewBox="([\d\s.-]+)"/)?.[1];
	const paths = [...svg.matchAll(/<path\b[^>]*?\sd="([^"]+)"[^>]*>/g)].map(([tag, d]) => {
		if (!/^[\d\s.,a-zA-Z+-]+$/.test(d)) throw new Error(`Trazo no válido en ${name}`);
		return `<path${/fill-rule="evenodd"/.test(tag) ? ' fill-rule="evenodd"' : ''} d="${d}"/>`;
	});
	if (!viewBox || paths.length === 0) throw new Error(`No hay dibujo en ${name}`);
	return { viewBox, body: paths.join('') };
}

const normalize = (value) =>
	value
		.toLowerCase()
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.trim()
		.replace(/\s+/g, ' ');

const data = JSON.parse(await get(`${SIMPLE_ICONS}/data/simple-icons.json`));
const symbols = [];
const colors = {};
const terms = {};

function add(id, labels, symbol, color) {
	symbols.push(symbol);
	if (color) colors[id] = color;
	for (const label of labels) {
		const key = normalize(label);
		if (terms[key]) throw new Error(`"${label}" tiene dos iconos: ${terms[key]} y ${id}`);
		terms[key] = id;
	}
}

const brands = await Promise.all(
	Object.entries(BRANDS).map(async ([id, labels]) => {
		const entry = data.find((icon) => icon.slug === id);
		if (!entry) throw new Error(`"${id}" no está en Simple Icons`);
		const { viewBox, body } = shapesOf(await get(`${SIMPLE_ICONS}/icons/${id}.svg`), id);
		return { id, labels, viewBox, body, hex: `#${entry.hex.toLowerCase()}` };
	}),
);
const others = await Promise.all(
	Object.entries(DEVICON_BRANDS).map(async ([id, [file, hex, labels]]) => {
		const { viewBox, body } = shapesOf(await get(`${DEVICON}/${file}.svg`), id);
		return { id, labels, viewBox, body, hex };
	}),
);

for (const { id, labels, viewBox, body, hex } of [...brands, ...others]) {
	add(id, labels, `<symbol id="${id}" viewBox="${viewBox}" fill="currentColor">${body}</symbol>`, colorsOf(hex));
}
for (const [id, [body, labels]] of Object.entries(GENERIC)) {
	const symbol = `<symbol id="${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${body}</symbol>`;
	add(id, labels, symbol);
}

/* Archivos ------------------------------------------------------------- */

mkdirSync('public/icons', { recursive: true });
writeFileSync(
	'public/icons/tech.svg',
	`<svg xmlns="http://www.w3.org/2000/svg">
<!--
Generado por scripts/build-icons.mjs. Los logotipos son marcas de sus dueños.
Simple Icons 16.39.0: CC0 1.0. https://github.com/simple-icons/simple-icons
Devicon 2.17.0 (${Object.keys(DEVICON_BRANDS).join(', ')}): MIT, Copyright (c) 2015 konpa.
El texto completo de la licencia de Devicon está en public/icons/LICENSE-devicon.txt
-->
${symbols.join('\n')}
</svg>
`,
);
writeFileSync('public/icons/LICENSE-devicon.txt', await get(`${DEVICON.replace('/icons', '')}/LICENSE`));

const quote = (value) => `'${value}'`;
const lines = [
	'// Generado por `node scripts/build-icons.mjs`: no lo edites a mano.',
	'',
	'/** Color de cada logotipo en el tema oscuro y en el claro. Los iconos generales no tienen. */',
	'export const iconColors: Record<string, [dark: string, light: string]> = {',
	...Object.entries(colors).map(([id, [dark, light]]) => `\t${id}: [${quote(dark)}, ${quote(light)}],`),
	'};',
	'',
	'/** Icono de cada etiqueta. La clave es su texto en español, sin mayúsculas ni acentos. */',
	'export const termIcons: Record<string, string> = {',
	...Object.entries(terms).map(([key, id]) => `\t${quote(key)}: ${quote(id)},`),
	'};',
	'',
];
writeFileSync('lib/tech-icons.ts', lines.join('\r\n'));

console.log(`${symbols.length} iconos para ${Object.keys(terms).length} etiquetas.`);
