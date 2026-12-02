'use client';

import { useEffect, useState } from 'react';

import { useLanguage } from '@/components/language-provider';
import { ArrowUp } from '@/components/site/icons';

/** Desplazamiento mínimo, en píxeles, para dar por hecho que se cambió de dirección. */
const MIN_MOVE = 8;

/** `hidden` en la primera pantalla, `reading` al bajar y `shown` al subir o al final. */
type State = 'hidden' | 'reading' | 'shown';

/**
 * Vuelve al inicio de la página, desde la esquina inferior derecha de la ventana. Va justo antes
 * del pie y se pega al borde inferior, así que al final se queda encima del pie y no lo tapa.
 * Desde `xl` cabe en el margen; antes no, y se oculta mientras se lee hacia abajo (`.to-top` en
 * `globals.css`).
 */
export function BackToTop() {
	const { t } = useLanguage();
	const [state, setState] = useState<State>('hidden');

	useEffect(() => {
		let last = window.scrollY;
		let frame = 0;

		const update = () => {
			frame = 0;
			const y = window.scrollY;
			const moved = y - last;
			const atEnd = window.innerHeight + y >= document.documentElement.scrollHeight - 2;

			if (y < window.innerHeight) setState('hidden');
			else if (atEnd || moved <= -MIN_MOVE) setState('shown');
			else if (moved >= MIN_MOVE) setState('reading');
			else setState((current) => (current === 'hidden' ? 'reading' : current));

			if (Math.abs(moved) >= MIN_MOVE) last = y;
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
	}, []);

	return (
		<div className="sticky bottom-0 z-40 flex h-0 items-end justify-end">
			{/* `#top` es el inicio de cualquier página y también lleva allí el foco del teclado. */}
			<a
				href="#top"
				data-state={state}
				aria-label={t.nav.toTop}
				title={t.nav.toTop}
				className="to-top icon-btn"
			>
				<ArrowUp />
			</a>
		</div>
	);
}
