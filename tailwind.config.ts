import type { Config } from 'tailwindcss';

/*
 * Escalas cerradas: lo que no está aquí no existe como clase. Un color, un tamaño de letra, un
 * peso o un radio nuevo se decide en este archivo, no en un componente. Los títulos, las
 * etiquetas, los botones y las demás piezas comunes son clases de `app/globals.css`.
 */
const config: Config = {
	content: [
		'./app/**/*.{js,ts,jsx,tsx,mdx}',
		'./components/**/*.{js,ts,jsx,tsx,mdx}',
	],
	theme: {
		screens: {
			sm: '640px',
			md: '768px',
			/** Desde aquí el encabezado muestra las secciones; antes, un menú. */
			lg: '1024px',
			/** Desde aquí el encabezado incluye el CV. */
			xl: '1280px',
			/** Desde aquí el encabezado tiene sitio para una ruta más larga. */
			'2xl': '1440px',
		},
		colors: {
			transparent: 'transparent',
			current: 'currentColor',
			canvas: 'var(--bg)',
			surface: 'var(--surface)',
			line: 'var(--line)',
			fg: 'var(--fg)',
			muted: 'var(--muted)',
			soft: 'var(--soft)',
			accent: 'var(--accent)',
			'on-accent': 'var(--on-accent)',
		},
		fontFamily: {
			sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
			mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
		},
		fontSize: {
			/** Etiquetas de tecnología y atajos de teclado. */
			xs: ['0.75rem', '1.25rem'],
			/** Datos, menú y controles pequeños. */
			sm: ['0.875rem', '1.375rem'],
			/** Texto corriente y botones. */
			base: ['1rem', '1.65'],
			/** Entradillas. */
			lg: ['1.125rem', '1.65'],
		},
		fontWeight: {
			normal: '400',
			medium: '500',
			bold: '700',
		},
		borderRadius: {
			none: '0',
			/** Botones, campos, etiquetas e imágenes dentro de un panel. */
			sm: '4px',
			/** Paneles, diálogos e imágenes sueltas. */
			DEFAULT: '6px',
			full: '9999px',
		},
		extend: {},
	},
	plugins: [],
};

export default config;
