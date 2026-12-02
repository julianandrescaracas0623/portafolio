'use client';

import Link from 'next/link';
import { useState, type CSSProperties } from 'react';

import { useLanguage } from '@/components/language-provider';
import { Picker } from '@/components/site/picker';
import { Chips, Section } from '@/components/site/primitives';
import { TechIcon } from '@/components/site/tech-icon';
import { projects, skillGroups } from '@/lib/constants';
import { localized, term } from '@/lib/i18n/utils';
import {
	certificatePlace,
	experiencePlace,
	normalizeTerm,
	projectPlace,
	skillIndex,
	usageOf,
	type Place,
	type SkillUsage,
} from '@/lib/skills-index';
import { cn } from '@/lib/utils';

/** Columnas de los puestos de trabajo y de los certificados; las demás llevan el slug de su proyecto. */
const EXPERIENCE = 'experiencia';
const CERTIFICATES = 'certificados';
/** Con más columnas no caben: se queda la versión con nombres, que sirve para cualquier número. */
const MAX_COLUMNS = 6;
/** Columnas de la rejilla de 12 que ocupan las áreas. */
const AREA_COLUMNS = 3;

/** Si la habilidad tiene pruebas en una columna o, sin columna, en alguna. */
function isProven({ projects: used, experiences, certificates }: SkillUsage, column: string | null) {
	if (column === EXPERIENCE) return experiences.length > 0;
	if (column === CERTIFICATES) return certificates.length > 0;
	if (column) return used.some((project) => project.slug === column);
	return used.length + experiences.length + certificates.length > 0;
}

/** Áreas con el uso de cada habilidad ya resuelto: los datos son constantes. */
const areas = skillGroups.map((group) => ({
	...group,
	skills: group.items.map((skill) => ({ key: normalizeTerm(skill), skill, usage: usageOf(skill, skillIndex) })),
}));

/** Habilidades de un área: todas o solo las de una columna. */
const countOf = (area: (typeof areas)[number], column: string | null) =>
	column ? area.skills.filter(({ usage }) => isProven(usage, column)).length : area.skills.length;

/**
 * Matriz de habilidades: una fila por habilidad y una columna por proyecto, más otras dos para
 * la experiencia y los certificados. Cada nodo enlaza a lo que la respalda. Los botones de arriba
 * dejan solo las habilidades de una columna; las que no tienen enlaces van como etiquetas.
 */
export function Skills() {
	const { locale, t } = useLanguage();
	const [areaId, setAreaId] = useState<string | null>(areas[0].id);
	const [column, setColumn] = useState<string | null>(null);

	const columns = [
		...projects.map((project) => ({ id: project.slug, label: projectPlace(project, locale).label })),
		{ id: EXPERIENCE, label: t.nav.experience },
		{ id: CERTIFICATES, label: t.certificates.title },
	];
	const asMatrix = columns.length <= MAX_COLUMNS;

	function toggleColumn(id: string) {
		const next = column === id ? null : id;
		setColumn(next);
		// Si el área abierta se queda sin habilidades, se abre la primera que tenga.
		const current = areas.find((area) => area.id === areaId);
		if (current && countOf(current, next) === 0) {
			setAreaId((areas.find((area) => countOf(area, next) > 0) ?? areas[0]).id);
		}
	}

	function placesIn(usage: SkillUsage, id: string): Place[] {
		if (id === EXPERIENCE) return usage.experiences.map((experience) => experiencePlace(experience, locale));
		if (id === CERTIFICATES) return usage.certificates.map((certificate) => certificatePlace(certificate, locale));
		return usage.projects.filter((project) => project.slug === id).map((project) => projectPlace(project, locale));
	}

	return (
		<Section id="habilidades" title={t.skills.title} lead={t.skills.lead}>
			<div className={cn(asMatrix && 'matrix')} style={{ '--cols': columns.length } as CSSProperties}>
				<div className="grid-12 mb-6">
					<div role="group" aria-label={t.skills.backedBy} className="matrix-head lg:col-span-9 lg:col-start-4">
						<span aria-hidden="true" className="label">
							{t.skills.backedBy}
						</span>
						{columns.map(({ id, label }) => (
							<button
								key={id}
								type="button"
								aria-pressed={column === id}
								onClick={() => toggleColumn(id)}
								className="toggle md:h-full"
							>
								{label}
							</button>
						))}
					</div>
				</div>

				<Picker
					label={t.skills.areas}
					tabs={AREA_COLUMNS}
					value={areaId}
					onChange={setAreaId}
					items={areas.map((area) => {
						const count = countOf(area, column);
						const proven = area.skills.filter(({ usage }) => isProven(usage, column));
						const others = column ? [] : area.skills.filter(({ usage }) => !isProven(usage, null));
						return {
							id: area.id,
							title: localized(area.label, locale),
							count,
							disabled: count === 0,
							content: (
								<>
									<ul role="list" className="m-0 list-none p-0">
										{proven.map(({ key, skill, usage }) => (
											<li key={key} className="matrix-row">
												<span className="matrix-name">
												<TechIcon name={skill} />
												{term(skill, locale)}
											</span>
												{columns.map(({ id }) => (
													<span key={id} className="matrix-cell">
														{placesIn(usage, id).map((place) => {
															// `Link` se desplaza más tarde y desharía el salto a un certificado.
															const Mark = place.href.startsWith('#') ? 'a' : Link;
															return (
																<Mark key={place.href} href={place.href} title={place.label} className="mark">
																	<span aria-hidden="true" className="node node-on" />
																	<span className="mark-text link">{place.label}</span>
																</Mark>
															);
														})}
													</span>
												))}
											</li>
										))}
									</ul>
									{others.length > 0 ? (
										<Chips
											items={others.map(({ skill }) => skill)}
											className={cn('pt-5', proven.length > 0 && 'border-t border-line')}
										/>
									) : null}
								</>
							),
						};
					})}
				/>
			</div>
		</Section>
	);
}
