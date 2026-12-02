'use client';

import Link from 'next/link';
import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';

import { useLanguage } from '@/components/language-provider';
import { STEP_MS } from '@/components/site/primitives';
import { TechIcon } from '@/components/site/tech-icon';
import { routeLayers, type RouteLayer } from '@/lib/constants';
import { useKeepInPlace } from '@/lib/hooks/use-keep-in-place';
import { localized, term } from '@/lib/i18n/utils';
import { placesOf, skillIndex, usageOf } from '@/lib/skills-index';

/** Capas con el uso de cada tecnología ya resuelto: los datos son constantes. */
const layers = routeLayers.map((layer) => ({
	...layer,
	source: layer,
	skills: layer.skills.map((skill) => ({ skill, usage: usageOf(skill, skillIndex) })),
}));

/**
 * La ruta de una aplicación, de la interfaz al despliegue. Al elegir una capa, la línea
 * avanza o retrocede tramo a tramo hasta ella y el panel muestra sus tecnologías y los
 * proyectos y puestos donde se usaron. Siempre hay una capa abierta y no cambia sola.
 */
export function Route({ onSelect }: { onSelect: (layer: RouteLayer) => void }) {
	const { locale, t } = useLanguage();
	const baseId = useId();
	const keepInPlace = useKeepInPlace();
	const [active, setActive] = useState(0);
	/** Desde qué capa se llegó a la actual: de ahí sale el orden en que se encienden los tramos. */
	const [from, setFrom] = useState(0);
	const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);

	function select(index: number) {
		const step = stepRefs.current[index];
		if (index === active || !step) return;
		keepInPlace(step);
		setFrom(active);
		setActive(index);
		onSelect(layers[index].source);
	}

	function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
		const focused = stepRefs.current.indexOf(document.activeElement as HTMLButtonElement);
		if (focused < 0) return;
		let next: number;
		if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = Math.min(focused + 1, layers.length - 1);
		else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = Math.max(focused - 1, 0);
		else return;
		event.preventDefault();
		select(next);
		stepRefs.current[next]?.focus({ preventScroll: true });
	}

	/** Retardo con el que reacciona cada tramo, según su distancia al punto de partida. */
	function delayOf(index: number) {
		const distance = active > from ? index - from : from - 1 - index;
		return Math.min(Math.max(distance, 0), layers.length) * STEP_MS;
	}

	return (
		<div
			role="group"
			aria-label={t.hero.route}
			onKeyDown={onKeyDown}
			className="route"
			style={{ '--cols': layers.length } as CSSProperties}
		>
			{layers.map((layer, index) => {
				const state = index === active ? 'active' : index < active ? 'past' : 'next';
				const last = index === layers.length - 1 ? '' : undefined;
				const panelId = `${baseId}-${layer.id}`;
				return [
					<button
						key={layer.id}
						ref={(el) => {
							stepRefs.current[index] = el;
						}}
						type="button"
						aria-expanded={state === 'active'}
						aria-controls={panelId}
						onClick={() => select(index)}
						data-state={state}
						data-last={last}
						className="route-step"
						style={{ '--i': index, '--delay': `${delayOf(index)}ms` } as CSSProperties}
					>
						<span aria-hidden="true" className="node" />
						<span aria-hidden="true" className="route-seg">
							<span className="route-fill" />
							<span className="route-pulse" />
						</span>
						<span className="title-3">{localized(layer.label, locale)}</span>
					</button>,

					<div
						key={`${layer.id}-panel`}
						id={panelId}
						data-panel
						data-open={state === 'active' ? '' : undefined}
						data-last={last}
						className="route-panel"
					>
						<dl className="m-0">
							{layer.skills.map(({ skill, usage }) => (
								<div
									key={skill}
									className="grid gap-x-8 border-t border-line py-3 sm:grid-cols-[208px_minmax(0,1fr)]"
								>
									<dt className="flex items-center gap-3 self-start font-mono text-sm leading-7 sm:leading-6">
									<TechIcon name={skill} />
									{term(skill, locale)}
								</dt>
									<dd className="m-0 flex flex-wrap gap-x-5 text-sm leading-7 text-muted sm:leading-6">
										{placesOf(usage, locale).map((place) => (
											<Link key={place.href} href={place.href} className="link">
												{place.label}
											</Link>
										))}
									</dd>
								</div>
							))}
						</dl>
					</div>,
				];
			})}
		</div>
	);
}
