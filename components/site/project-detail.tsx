'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { useState } from 'react';

import { useLanguage } from '@/components/language-provider';
import { Flow } from '@/components/site/flow';
import { ArrowRight, ArrowUpRight } from '@/components/site/icons';
import { PageIndex, type IndexItem } from '@/components/site/page-index';
import { Picker } from '@/components/site/picker';
import { Chips, Comment, Facts, PageHead, Row, Section } from '@/components/site/primitives';
import { ProjectGallery } from '@/components/site/project-gallery';
import { ProjectSummary } from '@/components/site/project-summary';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { getNextProject, getProject, type Architecture, type Decision } from '@/lib/constants';
import type { LocalizedString } from '@/lib/i18n/types';
import { localized } from '@/lib/i18n/utils';

/** Columnas de la rejilla de 12 que ocupan los títulos de las decisiones. */
const DECISION_COLUMNS = 5;

/** Cada sección en la ruta del encabezado: `~/assetcontrol/stack`. El resumen es el propio proyecto. */
const PATHS: Record<string, LocalizedString> = {
	problema: { es: 'problema', en: 'problem' },
	decisiones: { es: 'decisiones', en: 'decisions' },
	flujo: { es: 'flujo', en: 'flow' },
	arquitectura: { es: 'arquitectura', en: 'architecture' },
	stack: { es: 'stack', en: 'stack' },
	siguiente: { es: 'siguiente', en: 'next' },
};

/** Decisiones técnicas: los títulos a un lado y la explicación de la elegida al otro. */
function Decisions({ items }: { items: Decision[] }) {
	const { locale, t } = useLanguage();
	const [open, setOpen] = useState<string | null>(items[0].n);

	return (
		<Picker
			label={t.project.decisions}
			tabs={DECISION_COLUMNS}
			even
			value={open}
			onChange={setOpen}
			items={items.map((decision) => ({
				id: decision.n,
				marker: decision.n,
				title: localized(decision.title, locale),
				content: <p className="max-w-prose lg:pt-2 lg:text-lg">{localized(decision.body, locale)}</p>,
			}))}
		/>
	);
}

/** Las capas del proyecto con la misma ruta de la portada, y las piezas de cada una debajo. */
function ArchitectureMap({ architecture }: { architecture: Architecture }) {
	const { locale } = useLanguage();

	return (
		<Flow
			large
			steps={architecture.layers.map((layer) => ({
				title: localized(layer.label, locale),
				detail: (
					<ul role="list" className="m-0 mt-4 grid list-none gap-3 p-0">
						{layer.parts.map((part) => (
							<li key={part.name.es} className="card p-4">
								<p className="font-medium">{localized(part.name, locale)}</p>
								<p className="mt-1 text-sm text-muted">{localized(part.detail, locale)}</p>
							</li>
						))}
					</ul>
				),
			}))}
		/>
	);
}

export function ProjectDetail({ slug }: { slug: string }) {
	const { locale, t } = useLanguage();
	const project = getProject(slug);

	if (!project) {
		notFound();
	}

	const { architecture, links } = project;

	// El índice usa los mismos títulos que las secciones.
	const entry = (id: string, label: string): IndexItem => ({ id, label, path: PATHS[id]?.[locale] });
	const toc = [
		entry('resumen', t.project.overview),
		entry('problema', t.project.problem),
		entry('decisiones', t.project.decisions),
		entry('flujo', t.project.flow),
		...(architecture ? [entry('arquitectura', t.project.architecture)] : []),
		entry('stack', t.project.stack),
		entry('siguiente', t.project.next),
	];

	/** El primer enlace es el botón principal; los demás, secundarios. */
	const actions = [
		{ href: links.live, label: t.common.viewLive },
		{ href: links.repo, label: t.common.viewCode },
		{ href: links.presentation, label: t.common.viewPresentation },
	].filter((action) => action.href);

	return (
		<>
			<SiteHeader project={{ slug: project.slug, toc }} />

			<div className="shell">
				<main id="contenido">
					<section id="resumen" className="wrap grid gap-10 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:gap-12 lg:pb-24">
						<PageHead
							top={
								<Comment text={`${localized(project.tagline, locale)} · ${localized(project.meta.year, locale)}`} />
							}
							title={localized(project.name, locale)}
							project
							text={localized(project.lead, locale)}
							actions={
								actions.length > 0
									? actions.map((action, index) => (
											<a
												key={action.href}
												href={action.href}
												target="_blank"
												rel="noreferrer"
												className={index === 0 ? 'btn btn-solid' : 'btn btn-ghost'}
											>
												{action.label}
												{index === 0 ? <ArrowUpRight /> : null}
												<span className="sr-only">{t.common.newTab}</span>
											</a>
										))
									: null
							}
						/>

						{project.media.length > 0 ? <ProjectGallery items={project.media} /> : null}

						<Facts
							items={[
								{
									label: localized(project.meta.clientLabel, locale),
									value: localized(project.meta.client, locale),
								},
								{ label: t.project.role, value: localized(project.meta.role, locale) },
								{ label: t.project.status, value: localized(project.meta.status, locale) },
								{ label: t.project.deploy, value: localized(project.meta.deploy, locale) },
							]}
						/>
					</section>

					<div className="band border-t border-line">
						<div className="wrap case">
							<div className="min-w-0">
								<Section nested id="problema" title={t.project.problem}>
									<Row label={t.project.context}>
										<p className="max-w-prose">{localized(project.problem, locale)}</p>
									</Row>
									<Row label={t.project.principle}>
										<p className="statement max-w-3xl">{localized(project.principleTitle, locale)}</p>
										<p className="mt-4 max-w-prose">{localized(project.principleBody, locale)}</p>
									</Row>
									<Row label={t.project.goal}>
										<p className="max-w-prose">{localized(project.goal, locale)}</p>
										<ol role="list" className="list-numbered mt-8 max-w-prose">
											{project.criteria.map((item) => (
												<li key={item.es}>{localized(item, locale)}</li>
											))}
										</ol>
									</Row>
								</Section>

								<Section nested id="decisiones" title={t.project.decisions} lead={localized(project.decisionsNote, locale)}>
									<Decisions items={project.decisions} />
								</Section>

								<Section nested id="flujo" title={t.project.flow}>
									<Flow steps={project.flow.map((step) => ({ title: localized(step, locale) }))} />
									<p className="mt-10 max-w-prose lg:mt-12">{localized(project.flowNote, locale)}</p>
								</Section>

								{architecture ? (
									<Section nested id="arquitectura" title={t.project.architecture} lead={localized(architecture.note, locale)}>
										<ArchitectureMap architecture={architecture} />
									</Section>
								) : null}

								<Section nested id="stack" title={t.project.stack}>
									{project.stack.map((group) => (
										<Row key={group.label.es} label={localized(group.label, locale)}>
											<Chips items={group.items} large />
										</Row>
									))}
								</Section>
							</div>

							<PageIndex name={localized(project.shortName ?? project.name, locale)} items={toc} />
						</div>
					</div>

					<Section id="siguiente" title={t.project.next}>
						<div className="card transition-colors hover:border-accent">
							<ProjectSummary project={getNextProject(slug)} stretched />
						</div>
						<div className="mt-10 flex flex-wrap items-center justify-between gap-6 lg:mt-12">
							<p className="statement">{t.project.close}</p>
							<Link href="/#contacto" className="btn btn-ghost">
								{t.nav.contact}
								<ArrowRight />
							</Link>
						</div>
					</Section>
				</main>

				<SiteFooter />
			</div>
		</>
	);
}
