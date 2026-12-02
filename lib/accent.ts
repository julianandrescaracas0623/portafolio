import { contrast, fitContrast } from '@/lib/color';
import type { LocalizedString } from '@/lib/i18n/types';

/** Color del sitio en la primera visita. Para cambiarlo para todos, basta con cambiarlo aquí. */
export const DEFAULT_ACCENT = '#00ff2b';

/** Colores del selector. Además, se puede elegir cualquier otro. */
export const ACCENTS: { hex: string; label: LocalizedString }[] = [
	{ hex: DEFAULT_ACCENT, label: { es: 'Verde', en: 'Green' } },
	{ hex: '#22d3ee', label: { es: 'Cian', en: 'Cyan' } },
	{ hex: '#4f8cff', label: { es: 'Azul', en: 'Blue' } },
	{ hex: '#a07bff', label: { es: 'Violeta', en: 'Violet' } },
	{ hex: '#ff5fa8', label: { es: 'Rosa', en: 'Pink' } },
	{ hex: '#ff6b57', label: { es: 'Coral', en: 'Coral' } },
	{ hex: '#ff9a1f', label: { es: 'Naranja', en: 'Orange' } },
	{ hex: '#ffd60a', label: { es: 'Amarillo', en: 'Yellow' } },
];

/** Dónde se guarda la elección: `{ hex, vars }`. La lee también el script de `app/layout.tsx`. */
export const ACCENT_STORAGE_KEY = 'portfolio-accent';

export const isHex = (value: unknown): value is string => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);

/*
 * El color se ajusta contra el caso más difícil de cada tema: un panel algo más claro que los
 * oscuros y un fondo algo más oscuro que los claros. Así queda margen con cualquier color.
 */
const DARK_BACKGROUND = '#1d1f1d';
const LIGHT_BACKGROUND = '#dfe3e0';
const INK = '#0a0a0a';
const PAPER = '#ffffff';

/** Texto que mejor se lee sobre un color. */
const textOn = (color: string) => (contrast(color, INK) >= contrast(color, PAPER) ? INK : PAPER);

export type AccentVars = Record<
	'--accent-dark' | '--on-accent-dark' | '--accent-light' | '--on-accent-light',
	string
>;

/**
 * Variables CSS de un color, legible en los dos temas: se conserva su tono y se ajusta su
 * claridad. El resto de la paleta sale de ellas en `app/globals.css`.
 */
export function accentVars(hex: string): AccentVars {
	const dark = fitContrast(hex, DARK_BACKGROUND, 7, 'lighten');
	const light = fitContrast(hex, LIGHT_BACKGROUND, 5.5, 'darken');
	return {
		'--accent-dark': dark,
		'--on-accent-dark': textOn(dark),
		'--accent-light': light,
		'--on-accent-light': textOn(light),
	};
}
