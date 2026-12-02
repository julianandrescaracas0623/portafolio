'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';

import { cn } from '@/lib/utils';

/** Lo que tarda en escribirse y en borrarse una letra. En CSS, la primera es `--type`. */
const TYPE_MS = 45;
const ERASE_MS = 20;

/**
 * El texto que se ve mientras se pasa de uno a otro: se borra hasta el comienzo que comparten y
 * se escribe el resto. Si cambia a mitad de camino, sigue desde donde va.
 */
function useTyped(text: string): string {
	const [shown, setShown] = useState(text);
	const current = useRef(text);

	useEffect(() => {
		const show = (value: string) => {
			current.current = value;
			setShown(value);
		};
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			show(text);
			return;
		}

		let timer = 0;
		const step = () => {
			const before = current.current;
			if (before === text) return;
			const typing = text.startsWith(before);
			show(typing ? text.slice(0, before.length + 1) : before.slice(0, -1));
			timer = window.setTimeout(step, typing ? TYPE_MS : ERASE_MS);
		};
		step();
		return () => window.clearTimeout(timer);
	}, [text]);

	return shown;
}

/**
 * Texto con efecto de terminal. Al cambiar `text`, se borra y se escribe el nuevo. Con `intro`
 * también se escribe al cargar; eso lo hace el CSS, así que el texto está en el HTML desde el
 * principio y no parpadea. Nunca cambia por su cuenta: lo decide quien lo usa.
 *
 * Va en la fuente de código: la animación cuenta con que todas las letras miden lo mismo. Con
 * otro idioma hay que darle otra `key`, para que empiece de nuevo.
 */
export function Typed({
	text,
	intro = false,
	delay = 0,
	brief = false,
	className,
}: {
	text: string;
	intro?: boolean;
	/** Espera antes de la primera escritura, en milisegundos. */
	delay?: number;
	/** `true` si el cursor desaparece al terminar de escribir. */
	brief?: boolean;
	className?: string;
}) {
	const shown = useTyped(text);
	const [first] = useState(text);

	return (
		<span
			className={cn('typed', className)}
			style={{ '--chars': first.length, '--wait': `${delay}ms` } as CSSProperties}
		>
			<span className="typed-text" data-intro={intro ? '' : undefined}>
				{shown}
			</span>
			{/* Con cada texto nuevo, el cursor vuelve a parpadear. */}
			<span key={text} aria-hidden="true" className="caret" data-brief={brief ? '' : undefined} />
		</span>
	);
}
