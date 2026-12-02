import type { Locale, LocalizedString } from './types';

export function localized(value: LocalizedString, locale: Locale): string {
	return value[locale];
}

/** Texto de una etiqueta: los nombres propios no se traducen, el resto sí. */
export function term(value: string | LocalizedString, locale: Locale): string {
	return typeof value === 'string' ? value : value[locale];
}

/** Texto como nombre de carpeta: en minúsculas, sin acentos y con guiones. */
export function toSlug(value: string): string {
	return normalizeText(value).replace(/[^a-z0-9]+/g, '-');
}

/** Texto comparable: en minúsculas, sin acentos y con los espacios colapsados. */
export function normalizeText(value: string): string {
	return value
		.toLowerCase()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.trim()
		.replace(/\s+/g, ' ');
}
