'use client';

import { Fragment, type ReactNode } from 'react';

import { useLanguage } from '@/components/language-provider';
import { TechIcon } from '@/components/site/tech-icon';
import type { Term } from '@/lib/constants';
import { term } from '@/lib/i18n/utils';
import { cn } from '@/lib/utils';

/** Curva común de las animaciones de `motion`; en CSS es `--ease`. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Lo que tarda la línea de la ruta en cruzar un tramo; en CSS es `--step`. */
export const STEP_MS = 220;

/**
 * Datos separados por ` · `. La línea solo se corta entre un dato y el siguiente, con el punto al
 * final: un dato solo se parte si no cabe entero en una línea.
 */
export function Parts({ text }: { text: string }) {
	const parts = text.split(' · ');
	return (
		<>
			{parts.map((part, index) => (
				<Fragment key={part}>
					<span className="inline-block">{index < parts.length - 1 ? `${part} ·` : part}</span>{' '}
				</Fragment>
			))}
		</>
	);
}

/** Texto entre marcas de comentario de código, que los lectores de pantalla no leen. */
export function Comment({ text }: { text: string }) {
	return (
		<p className="label">
			<span aria-hidden="true">{'/* '}</span>
			<Parts text={text} />
			<span aria-hidden="true">{'*/'}</span>
		</p>
	);
}

/**
 * Cabecera de una página: una línea de arriba, título, texto y acciones. La usan el inicio, los
 * proyectos y la página 404. Es un contenedor: los títulos se miden con el ancho del contenido
 * (`cqw`).
 */
export function PageHead({
	top,
	title,
	project = false,
	role,
	headline,
	text,
	actions,
}: {
	/** Lo que va sobre el título: un `Comment` o, en el inicio, el comando. */
	top: ReactNode;
	title: string;
	/** `true` si el título es el nombre de un proyecto. */
	project?: boolean;
	role?: ReactNode;
	headline?: string;
	text: string;
	actions?: ReactNode;
}) {
	return (
		<header className="[container-type:inline-size]">
			{top}
			<h1 className={cn('title-1 mt-4', project && 'project-name')}>{title}</h1>
			{role}
			{headline ? <p className="headline mt-5 text-muted">{headline}</p> : null}
			<div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
				<p className="max-w-prose text-lg">{text}</p>
				{actions ? <div className="flex flex-wrap gap-3 lg:max-w-sm lg:justify-end">{actions}</div> : null}
			</div>
		</header>
	);
}

/** Sección con línea arriba. Todas tienen el mismo título, los mismos márgenes y el mismo ancho. */
export function Section({
	id,
	title,
	lead,
	band = false,
	nested = false,
	children,
}: {
	id?: string;
	title?: string;
	lead?: string;
	/** `true` si va sobre una franja. */
	band?: boolean;
	/** `true` si va dentro de una columna, que ya pone el ancho y la primera línea. */
	nested?: boolean;
	children: ReactNode;
}) {
	return (
		<section
			id={id}
			className={cn('border-t border-line py-16 sm:py-20 lg:py-24', band && 'band', nested && 'first:border-t-0')}
		>
			<div className={nested ? undefined : 'wrap'}>
				{title ? (
					<header className="mb-10 lg:mb-12">
						<h2 className="title-2 max-w-4xl">{title}</h2>
						{lead ? <p className="mt-4 max-w-prose text-lg text-muted [text-wrap:balance]">{lead}</p> : null}
					</header>
				) : null}
				{children}
			</div>
		</section>
	);
}

/** Fila con un nombre a la izquierda y el contenido a la derecha. */
export function Row({ label, children }: { label: string; children: ReactNode }) {
	return (
		<div className="row">
			<h3 className="label lg:col-span-3">{label}</h3>
			<div className="min-w-0 lg:col-span-9">{children}</div>
		</div>
	);
}

/** Datos cortos en columnas: nombre del campo y valor. */
export function Facts({ items }: { items: { label: string; value: ReactNode }[] }) {
	return (
		<dl className="m-0 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
			{items.map((item) => (
				<div key={item.label} className="border-t border-line pt-4">
					<dt className="label">{item.label}</dt>
					<dd className="m-0 mt-1">
						{typeof item.value === 'string' ? <Parts text={item.value} /> : item.value}
					</dd>
				</div>
			))}
		</dl>
	);
}

/** Etiquetas con su icono: tecnologías, herramientas o habilidades. */
export function Chips({
	items,
	large = false,
	className,
}: {
	items: Term[];
	/** Para el stack de un proyecto: más grandes y todas con icono. */
	large?: boolean;
	className?: string;
}) {
	const { locale } = useLanguage();
	return (
		<ul role="list" className={cn('m-0 flex list-none flex-wrap gap-2 p-0', className)}>
			{items.map((item) => (
				<li key={term(item, 'es')} className={cn('tag', large && 'tag-lg')}>
					<TechIcon name={item} required={large} className={large ? 'h-5 w-5' : 'h-3.5 w-3.5'} />
					{term(item, locale)}
				</li>
			))}
		</ul>
	);
}
