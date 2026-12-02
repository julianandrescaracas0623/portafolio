import {
	certificates,
	experiences,
	projects,
	routeLayers,
	skillAliases,
	skillEvidence,
	skillGroups,
	type Certificate,
	type Experience,
	type Project,
	type Term,
} from '@/lib/constants';
import type { Locale } from '@/lib/i18n/types';
import { localized, normalizeText, term } from '@/lib/i18n/utils';

/** Texto de una habilidad en su forma comparable; el español es el idioma fuente. */
export function normalizeTerm(value: Term): string {
	return normalizeText(term(value, 'es'));
}

/** Lo que respalda una habilidad: dónde se usó y qué certificados la cubren. */
export type SkillUsage = {
	projects: Project[];
	experiences: Experience[];
	certificates: Certificate[];
};

/** Un proyecto, un puesto o un certificado que respalda una habilidad, listo para enlazar. */
export type Place = { label: string; href: string };

/**
 * Dónde se ha usado cada habilidad. Se deduce cruzando su nombre (y sus alias de `skillAliases`)
 * con el stack y las etiquetas de cada proyecto y con las etiquetas de cada experiencia. A eso
 * se suma `skillEvidence`: lo comprobado en los repositorios que no aparece en esas etiquetas.
 * Los certificados que la respaldan salen de `skills`, en cada uno.
 */
export function buildSkillIndex(): Map<string, SkillUsage> {
	const index = new Map<string, SkillUsage>();

	const projectTerms = projects.map(
		(project) => new Set([...project.cardChips, ...project.stack.flatMap((group) => group.items)].map(normalizeTerm)),
	);
	const experienceTerms = experiences.map((experience) => new Set(experience.tags.map(normalizeTerm)));

	for (const group of skillGroups) {
		for (const skill of group.items) {
			const key = normalizeTerm(skill);
			if (index.has(key)) continue;

			const name = term(skill, 'es');
			const keys = [key, ...(skillAliases[name] ?? []).map(normalizeTerm)];
			const evidence = skillEvidence[name] ?? [];

			index.set(key, {
				projects: projects.filter(
					(project, i) => evidence.includes(project.slug) || keys.some((k) => projectTerms[i].has(k)),
				),
				experiences: experiences.filter((_, i) => keys.some((k) => experienceTerms[i].has(k))),
				certificates: certificates.filter((certificate) => certificate.skills?.includes(name)),
			});
		}
	}

	return index;
}

/** Índice calculado una vez: los datos son constantes. */
export const skillIndex = buildSkillIndex();

/*
 * Un nombre mal escrito no daría error: la habilidad saldría sin enlaces. Se comprueba aquí,
 * así el build falla y dice cuál es.
 */
for (const name of [
	...Object.keys(skillAliases),
	...Object.keys(skillEvidence),
	...routeLayers.flatMap((layer) => layer.skills),
	...certificates.flatMap((certificate) => certificate.skills ?? []),
]) {
	if (!skillIndex.has(normalizeTerm(name))) throw new Error(`La habilidad "${name}" no está en skillGroups`);
}
for (const slug of [
	...Object.values(skillEvidence).flat(),
	...experiences.flatMap((experience) => experience.projects ?? []),
]) {
	if (!projects.some((project) => project.slug === slug)) {
		throw new Error(`El proyecto "${slug}" no existe: revisa skillEvidence y experiences`);
	}
}

export function usageOf(skill: Term, index: Map<string, SkillUsage>): SkillUsage {
	return index.get(normalizeTerm(skill)) ?? { projects: [], experiences: [], certificates: [] };
}

/** Ancla de un puesto dentro de la sección de experiencia. */
export function experienceAnchor(experience: Experience): string {
	return `experiencia-${experience.id}`;
}

export function projectPlace(project: Project, locale: Locale): Place {
	return {
		label: localized(project.shortName ?? project.name, locale),
		href: `/projects/${project.slug}`,
	};
}

/** El nombre de la empresa va sin el sector ni la ciudad: lo que hay antes del primer ` · `. */
export function experiencePlace(experience: Experience, locale: Locale): Place {
	return {
		label: localized(experience.org, locale).split(' · ')[0],
		href: `#${experienceAnchor(experience)}`,
	};
}

/** Principio del enlace a un certificado: abre su emisor y lo muestra en grande. */
export const CERTIFICATE_ANCHOR = 'certificado-';

export function certificatePlace(certificate: Certificate, locale: Locale): Place {
	return {
		label: `${localized(certificate.title, locale)} · ${certificate.issuer}`,
		href: `#${CERTIFICATE_ANCHOR}${certificate.id}`,
	};
}

/** Proyectos y puestos donde se usó una habilidad, en ese orden. */
export function placesOf(usage: SkillUsage, locale: Locale): Place[] {
	return [
		...usage.projects.map((project) => projectPlace(project, locale)),
		...usage.experiences.map((experience) => experiencePlace(experience, locale)),
	];
}
