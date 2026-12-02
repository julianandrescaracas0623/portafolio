'use client';

import { useLanguage } from '@/components/language-provider';
import { useActiveSection } from '@/lib/hooks/use-active-section';

/** Una sección de la página: su ancla, su título y, si lo tiene, su nombre en la ruta del encabezado. */
export type IndexItem = { id: string; label: string; path?: string };

/**
 * Índice de un proyecto, al lado del texto y sin panel: la ruta de la portada, en vertical. La
 * línea avanza con la lectura hasta la sección que se está leyendo. Antes de `lg` no hay sitio
 * y el índice va en el menú.
 */
export function PageIndex({ name, items }: { name: string; items: IndexItem[] }) {
	const { t } = useLanguage();
	const active = useActiveSection(items.map((item) => item.id));
	const activeIndex = items.findIndex((item) => item.id === active);

	return (
		<nav aria-label={t.project.toc} className="sticky-col hidden lg:mt-24 lg:block">
			<p className="project-name mb-5 text-base">{name}</p>
			<ol role="list" className="m-0 list-none p-0">
				{items.map((item, index) => (
					<li
						key={item.id}
						data-state={index === activeIndex ? 'active' : index < activeIndex ? 'past' : 'next'}
						className="index-step"
					>
						<a
							href={`#${item.id}`}
							aria-current={index === activeIndex ? 'location' : undefined}
							className="index-link"
						>
							<span aria-hidden="true" className="node" />
							{item.label}
						</a>
					</li>
				))}
			</ol>
		</nav>
	);
}
