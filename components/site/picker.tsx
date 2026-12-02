'use client';

import { Fragment, useId, type CSSProperties, type ReactNode } from 'react';

import { ArrowRight, MinusIcon, PlusIcon } from '@/components/site/icons';
import { useKeepInPlace } from '@/lib/hooks/use-keep-in-place';
import { useMediaQuery } from '@/lib/hooks/use-media-query';
import { cn } from '@/lib/utils';

export type PickerItem = {
	id: string;
	title: string;
	/** Antes del título: el número de una decisión. */
	marker?: string;
	/** Después del título: cuántos elementos hay dentro. */
	count?: number;
	disabled?: boolean;
	content: ReactNode;
};

/** Desde aquí, las opciones con `tabs` van a un lado y su panel al otro. */
const SPLIT = '(min-width: 1024px)';

/**
 * Opciones con su panel. La usan las decisiones de un proyecto, las áreas de habilidades y los
 * emisores de certificados. Apiladas, el + abre una (y cierra la anterior) y el − la cierra.
 * Partidas siempre hay una abierta: si no, el lado del panel quedaría vacío. Todos los paneles
 * quedan en el HTML, así los buscadores y la lectura sin JavaScript ven el texto completo.
 */
export function Picker({
	items,
	value,
	onChange,
	label,
	tabs,
	even = false,
	heading: Heading = 'h3',
}: {
	items: PickerItem[];
	/** La opción abierta, o `null` si están todas cerradas. */
	value: string | null;
	onChange: (id: string | null) => void;
	/** Qué se está eligiendo, para los lectores de pantalla. */
	label: string;
	/** Columnas (de 12) de las opciones en pantallas anchas. Sin valor, la lista va apilada. */
	tabs?: number;
	/** `true` si todos los paneles deben medir lo mismo, para que la página no salte al elegir. */
	even?: boolean;
	heading?: 'h3' | 'h4';
}) {
	const baseId = useId();
	const keepInPlace = useKeepInPlace();
	const split = useMediaQuery(SPLIT) && tabs !== undefined;
	const current = value ?? (split ? items.find((item) => !item.disabled)?.id : null);

	return (
		<div
			role="group"
			aria-label={label}
			data-even={even ? '' : undefined}
			className={cn('picker', tabs && 'picker-split')}
			style={{ '--n': items.length, '--tabs': tabs } as CSSProperties}
		>
			{items.map((item) => {
				const open = item.id === current;
				const tabId = `${baseId}-tab-${item.id}`;
				const panelId = `${baseId}-panel-${item.id}`;
				return (
					<Fragment key={item.id}>
						<Heading className="picker-head">
							<button
								id={tabId}
								type="button"
								aria-expanded={open}
								aria-controls={panelId}
								disabled={item.disabled}
								onClick={(event) => {
									if (open && split) return;
									keepInPlace(event.currentTarget);
									onChange(open ? null : item.id);
								}}
								className="picker-tab"
							>
								{item.marker ? <span className="label">{item.marker}</span> : null}
								<span className="min-w-0 flex-1">{item.title}</span>
								{item.count !== undefined ? <span className="label">{item.count}</span> : null}
								<span className="picker-icon">{open ? <MinusIcon /> : <PlusIcon />}</span>
								<ArrowRight className="picker-icon picker-icon-split h-4 w-4" />
							</button>
						</Heading>
						<div
							id={panelId}
							role="region"
							aria-labelledby={tabId}
							data-panel
							data-open={open ? '' : undefined}
							className="picker-panel"
						>
							{item.content}
						</div>
					</Fragment>
				);
			})}
		</div>
	);
}
