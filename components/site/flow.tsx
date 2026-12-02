'use client';

import { useInView } from 'motion/react';
import { useRef, type CSSProperties, type ReactNode } from 'react';

import { STEP_MS } from '@/components/site/primitives';

export type FlowStep = { title: string; detail?: ReactNode };

/**
 * La ruta de la portada, sin elegir pasos: el flujo de un proyecto o las capas de su
 * arquitectura. La línea se traza una sola vez, cuando aparece en pantalla.
 */
export function Flow({
	steps,
	large = false,
}: {
	steps: FlowStep[];
	/** `true` si cada paso lleva contenido debajo: título mayor y la separación de la rejilla. */
	large?: boolean;
}) {
	const ref = useRef<HTMLOListElement>(null);
	const visible = useInView(ref, { once: true, amount: 0.3 });
	const last = steps.length - 1;
	/** Con muchos pasos, si su columna no es muy ancha, van en dos filas. */
	const cols = steps.length > 4 ? Math.ceil(steps.length / 2) : steps.length;

	return (
		<div className="route-box">
			<ol
				ref={ref}
				role="list"
				className="route route-static m-0 list-none p-0"
				style={{ '--n': steps.length, '--cols': cols, '--gap': large ? '32px' : '24px' } as CSSProperties}
			>
				{steps.map((step, index) => (
					<li
						key={step.title}
						data-state={visible ? (index === last ? 'active' : 'past') : 'next'}
						data-last={index === last ? '' : undefined}
						className="route-step"
						style={{ '--delay': `${index * STEP_MS}ms` } as CSSProperties}
					>
						<span aria-hidden="true" className="node" />
						<span aria-hidden="true" className="route-seg">
							<span className="route-fill" />
						</span>
						<div className="min-w-0">
							<p className={large ? 'title-3' : 'font-medium'}>{step.title}</p>
							{step.detail}
						</div>
					</li>
				))}
			</ol>
		</div>
	);
}
