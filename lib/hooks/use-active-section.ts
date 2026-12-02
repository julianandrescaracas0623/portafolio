'use client';

import { useEffect, useState } from 'react';

/** Altura de lectura: una sección cuenta como activa cuando su inicio pasa de aquí hacia arriba. */
const READING_LINE = 0.35;

/**
 * Id de la sección que se está leyendo: la última cuyo inicio ya cruzó la línea de lectura. Al
 * llegar al final de la página gana siempre la última, aunque sea corta y no alcance esa línea.
 */
export function useActiveSection(ids: string[]): string | null {
	const [active, setActive] = useState<string | null>(null);
	const key = ids.join('|');

	useEffect(() => {
		const list = key.split('|');
		let frame = 0;

		const update = () => {
			frame = 0;
			const line = window.innerHeight * READING_LINE;
			const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
			let current: string | null = null;
			for (const id of list) {
				const top = document.getElementById(id)?.getBoundingClientRect().top;
				if (top !== undefined && (atEnd || top <= line)) current = id;
			}
			setActive(current);
		};
		const schedule = () => {
			if (!frame) frame = window.requestAnimationFrame(update);
		};

		update();
		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', schedule);
		return () => {
			window.cancelAnimationFrame(frame);
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', schedule);
		};
	}, [key]);

	return active;
}
