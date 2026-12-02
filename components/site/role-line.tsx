'use client';

import { useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { useLanguage } from '@/components/language-provider';
import { PauseIcon, PlayIcon } from '@/components/site/icons';
import { Typed } from '@/components/site/typed';
import { profile } from '@/lib/constants';
import { useMediaQuery } from '@/lib/hooks/use-media-query';
import { localized } from '@/lib/i18n/utils';

/** Cuánto dura cada frase, contando lo que tarda en escribirse. El cargo se queda más tiempo. */
const PHRASE_MS = 4000;
const ROLE_MS = 5500;

/**
 * El cargo, que se escribe y se borra para alternar con los enfoques. Es el único movimiento
 * continuo del sitio, así que se puede pausar con el «>» y se detiene solo cuando no se ve. Con
 * movimiento reducido queda fijo. Los lectores de pantalla solo leen el cargo.
 *
 * Con otro idioma hay que darle otra `key`, para que vuelva a empezar por el cargo.
 */
export function RoleLine({ delay }: { delay: number }) {
	const { locale, t } = useLanguage();
	const ref = useRef<HTMLParagraphElement>(null);
	const visible = useInView(ref);
	const still = useMediaQuery('(prefers-reduced-motion: reduce)');
	const [paused, setPaused] = useState(false);
	const [index, setIndex] = useState(0);

	const role = localized(profile.role, locale);
	// El primer enfoque dice lo mismo que el cargo.
	const phrases = [role, ...localized(profile.focus, locale).split(' · ').slice(1)];
	const total = phrases.length;
	const running = visible && !paused && !still;

	useEffect(() => {
		if (!running) return;
		const id = window.setTimeout(
			() => setIndex((value) => (value + 1) % total),
			index === 0 ? ROLE_MS : PHRASE_MS,
		);
		return () => window.clearTimeout(id);
	}, [running, index, total]);

	const action = paused ? t.hero.resume : t.hero.pause;

	return (
		<p ref={ref} className="role mt-2">
			<span className="sr-only">{role}</span>
			{still ? (
				<span aria-hidden="true">&gt;</span>
			) : (
				// Se ve como un «>». Al apuntarle o llegar con el teclado muestra lo que hace.
				<button
					type="button"
					aria-label={action}
					title={action}
					onClick={() => setPaused((value) => !value)}
					className="role-toggle group"
				>
					{paused ? (
						<PlayIcon />
					) : (
						<>
							<span aria-hidden="true" className="group-hover:hidden group-focus-visible:hidden">
								&gt;
							</span>
							<PauseIcon className="hidden h-4 w-4 group-hover:block group-focus-visible:block" />
						</>
					)}
				</button>
			)}
			<span aria-hidden="true" className="flex">
				<Typed text={still ? role : phrases[index]} intro delay={delay} />
			</span>
		</p>
	);
}
