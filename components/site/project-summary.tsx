'use client';

import Link from 'next/link';

import { useLanguage } from '@/components/language-provider';
import { ArrowRight } from '@/components/site/icons';
import { Chips, Parts } from '@/components/site/primitives';
import { ProjectCover } from '@/components/site/project-cover';
import type { Project } from '@/lib/constants';
import { localized } from '@/lib/i18n/utils';
import { cn } from '@/lib/utils';

/**
 * Resumen de un proyecto: texto a la izquierda y captura a la derecha. Es el contenido de cada
 * carpeta de la portada y del "siguiente proyecto" al final de un caso.
 */
export function ProjectSummary({
	project,
	priority = false,
	counter,
	stretched = false,
}: {
	project: Project;
	priority?: boolean;
	/** Posición en la pila, por ejemplo `1 / 3`. */
	counter?: string;
	/** `true` si el enlace cubre todo el panel, que debe tener la clase `card`. */
	stretched?: boolean;
}) {
	const { locale, t } = useLanguage();

	return (
		<div className="grid h-full lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
			<div className="order-2 flex flex-col p-5 sm:p-8 lg:order-1 lg:pr-4">
				<h3 className="title-3 project-name">{localized(project.name, locale)}</h3>
				<p className="mt-4">{localized(project.card, locale)}</p>
				<Chips items={project.cardChips} className="mt-6" />

				<div className="mt-auto pt-8">
					<div className="border-t border-line pt-4">
						<p className="font-mono text-sm text-accent">
							<span aria-hidden="true">{'// '}</span>
							<Parts text={localized(project.meta.status, locale)} />
						</p>
						{/* Solo la plataforma; el resto del despliegue está en el caso. */}
						<p className="label mt-1">{localized(project.meta.deploy, locale).split(' · ')[0]}</p>
					</div>
					<div className="mt-5 flex items-center justify-between gap-4">
						<Link
							href={`/projects/${project.slug}`}
							draggable={false}
							className={cn('btn btn-solid', stretched && "after:absolute after:inset-0 after:content-['']")}
						>
							{t.projects.open}
							<ArrowRight />
						</Link>
						{counter ? (
							<span aria-hidden="true" className="label tabular-nums">
								{counter}
							</span>
						) : null}
					</div>
				</div>
			</div>

			<div className="order-1 flex items-center p-3 pb-0 sm:p-4 sm:pb-0 lg:order-2 lg:p-5">
				<ProjectCover project={project} priority={priority} decorative className="w-full" />
			</div>
		</div>
	);
}
