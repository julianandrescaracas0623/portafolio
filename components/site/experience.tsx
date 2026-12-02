'use client';

import Link from 'next/link';

import { useLanguage } from '@/components/language-provider';
import { ArrowRight } from '@/components/site/icons';
import { Chips, Parts, Section } from '@/components/site/primitives';
import { experiences, getProject } from '@/lib/constants';
import { localized } from '@/lib/i18n/utils';
import { experienceAnchor, projectPlace } from '@/lib/skills-index';

/**
 * Experiencia en tres columnas: cuándo y en qué sector, qué hizo y con qué. Todo está a la
 * vista. Cada puesto tiene su ancla, a la que llegan los enlaces de la ruta y las habilidades,
 * y enlaza a los proyectos que salieron de él.
 */
export function Experience() {
	const { locale, t } = useLanguage();

	return (
		<Section band id="experiencia" title={t.experience.title} lead={t.experience.lead}>
			<ol role="list" className="m-0 list-none p-0">
				{experiences.map((item) => (
					<li key={item.id} id={experienceAnchor(item)} className="row">
						<div className="sticky-col label lg:col-span-3">
							<p className="text-fg">{localized(item.dates, locale)}</p>
							<p className="mt-1">{localized(item.sector, locale)}</p>
						</div>

						<div className="lg:col-span-6">
							<h3 className="title-3">{localized(item.role, locale)}</h3>
							<p className="label mt-2">
								<Parts text={localized(item.org, locale)} />
							</p>
							<ul role="list" className="list mt-6 max-w-prose">
								{item.bullets.map((bullet) => (
									<li key={bullet.es}>{localized(bullet, locale)}</li>
								))}
							</ul>
							{item.projects?.map((slug) => {
								const project = getProject(slug);
								if (!project) return null;
								const { href, label } = projectPlace(project, locale);
								return (
									<Link key={slug} href={href} className="btn btn-sm btn-ghost mt-6 whitespace-normal py-2 text-left">
										{t.projects.open}: {label}
										<ArrowRight />
									</Link>
								);
							})}
						</div>

						<Chips items={item.tags} className="lg:col-span-3 lg:self-start" />
					</li>
				))}
			</ol>
		</Section>
	);
}
