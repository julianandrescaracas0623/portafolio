/**
 * Comprueba que el sitio siga sus propias reglas (`npm run check`):
 *
 * 1. Diseño: los componentes solo usan las escalas de `tailwind.config.ts` y las clases de
 *    `app/globals.css`. Una clase que no existe, como `text-xl`, no da error en Tailwind:
 *    simplemente no hace nada. Por eso se busca aquí.
 * 2. Textos: `es` y `en` tienen las mismas claves y todas se usan.
 * 3. Archivos: cada ruta de `lib/constants.ts` existe en `public/`.
 * 4. Pendientes: un hueco `[AÑADIR: …]` o `[ADD: …]` solo puede ir en el campo `pending`, que no
 *    se muestra; en cualquier otro lo vería el visitante.
 * 5. Iconos: cada uno de `lib/tech-icons.ts` tiene su dibujo en `public/icons/tech.svg`. Una
 *    tecnología sin icono no es un error: lleva el general.
 *
 * Termina con código 1 si encuentra algo.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const problems = [];
const read = (file) => readFileSync(file, 'utf8').replace(/\r\n/g, '\n');

function filesIn(dir) {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) return filesIn(path);
		return /\.tsx?$/.test(entry.name) ? [path] : [];
	});
}

const sources = [...filesIn('app'), ...filesIn('components')].map((file) => ({ file, text: read(file) }));

/* 1. Diseño ------------------------------------------------------------ */

/** Principio de una clase: tras una comilla, un espacio o una variante como `hover:`. */
const START = '(?<=[\\s"\'`:])-?';
const PALETTE =
	'black|white|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';

const RULES = [
	[`${START}(?:text|leading|tracking|font)-\\[`, 'tamaño o estilo de letra a mano: usa la escala o una clase de título'],
	[`${START}(?:text-(?:[2-9]?xl)|font-(?:thin|extralight|light|semibold|extrabold|black))(?![\\w-])`, 'tamaño o peso que no existe en la escala'],
	[`${START}rounded(?:-[trblse]{1,2})?-(?:\\[|md|lg|xl|2xl|3xl)`, 'radio fuera de la escala: usa rounded-sm, rounded o rounded-full'],
	[`${START}(?:bg|text|border|fill|stroke|ring|from|via|to)-(?:(?:${PALETTE})(?![\\w]))`, 'color fuera del tema: usa canvas, surface, line, fg, muted, soft, accent u on-accent'],
	[`${START}(?:bg|border|fill|stroke)-\\[`, 'color o fondo a mano: usa los del tema'],
	[`${START}(?:[mp][trblxy]?|gap(?:-[xy])?|space-[xy])-\\[`, 'espacio a mano: usa la escala de Tailwind'],
	[`${START}max-w-\\[`, 'ancho a mano: usa max-w-prose, max-w-3xl o max-w-4xl'],
	[`${START}shadow(?![\\w])`, 'el diseño no lleva sombras'],
	['#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![\\w-])|rgba?\\(', 'color a mano: va como variable en app/globals.css'],
];

for (const { file, text } of sources) {
	text.split('\n').forEach((line, index) => {
		// Los comentarios pueden mencionar clases sin usarlas.
		if (/^\s*(?:\/\/|\/?\*)/.test(line)) return;
		for (const [pattern, message] of RULES) {
			for (const match of line.matchAll(new RegExp(pattern, 'g'))) {
				problems.push(`${file}:${index + 1}  «${line.slice(match.index).split(/[\s"'`]/)[0]}»  ${message}`);
			}
		}
	});
}

/* 2. Textos ------------------------------------------------------------ */

const translations = read('lib/i18n/translations.ts');

/** Claves `grupo.clave` de un idioma. */
function keysOf(locale) {
	const start = translations.indexOf(`\n\t${locale}: {`);
	const block = translations.slice(start, translations.indexOf('\n\t},', start));
	const keys = [];
	let group = '';
	for (const line of block.split('\n')) {
		const [, newGroup] = line.match(/^\t\t(\w+): \{/) ?? [];
		const [, key] = line.match(/^\t\t\t(\w+):/) ?? [];
		if (newGroup) group = newGroup;
		else if (key) keys.push(`${group}.${key}`);
	}
	return keys;
}

const [es, en] = [keysOf('es'), keysOf('en')];
const code = sources.map(({ text }) => text).join('\n');
const constants = read('lib/constants.ts');

for (const key of es.filter((k) => !en.includes(k))) problems.push(`translations.ts  ${key} falta en inglés`);
for (const key of en.filter((k) => !es.includes(k))) problems.push(`translations.ts  ${key} falta en español`);
for (const key of es) {
	// Las secciones del menú se leen como `t.nav[item.key]`, con las claves de `siteConfig.nav`.
	const inMenu = key.startsWith('nav.') && constants.includes(`key: '${key.slice(4)}'`);
	if (!inMenu && !new RegExp(`\\bt\\.${key.replace('.', '\\.')}\\b`).test(code)) {
		problems.push(`translations.ts  ${key} no se usa`);
	}
}

/* 3. Archivos ---------------------------------------------------------- */

const paths = new Set([...constants.matchAll(/'(\/[^'\s]+\.\w{2,5})'/g)].map((match) => match[1]));
for (const path of paths) {
	if (!existsSync(join('public', path))) problems.push(`constants.ts  ${path} no existe en public/`);
}

/* 4. Pendientes -------------------------------------------------------- */

for (const [file, text] of [['constants.ts', constants], ['translations.ts', translations]]) {
	let field = '';
	text.split('\n').forEach((line, index) => {
		field = line.match(/^\t+(\w+): [{[]/)?.[1] ?? field;
		if (/\[(?:AÑADIR|ADD):/.test(line) && field !== 'pending' && !/^\s*(?:\/\/|\/?\*)/.test(line)) {
			problems.push(`${file}:${index + 1}  hueco a la vista en «${field}»: pásalo a «pending»`);
		}
	});
}

/* 5. Iconos ------------------------------------------------------------- */

const drawings = new Set([...read('public/icons/tech.svg').matchAll(/<symbol id="([^"]+)"/g)].map((match) => match[1]));
const termIcons = read('lib/tech-icons.ts').split('export const termIcons')[1];
const icons = new Set(['code', ...[...termIcons.matchAll(/: '([^']+)',$/gm)].map((match) => match[1])]);
for (const icon of icons) {
	if (!drawings.has(icon)) problems.push(`tech-icons.ts  falta el dibujo de ${icon}: ejecuta scripts/build-icons.mjs`);
}

/* Resultado ------------------------------------------------------------ */

if (problems.length > 0) {
	console.error(`${problems.length} por corregir:\n\n${problems.join('\n')}`);
	process.exit(1);
}
console.log(
	`Todo en orden: ${sources.length} archivos, ${es.length} textos en dos idiomas, ${paths.size} archivos públicos y ${icons.size} iconos.`,
);
