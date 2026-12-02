'use client';

import { useReducedMotion } from 'motion/react';
import {
	useEffect,
	useId,
	useRef,
	useState,
	type CSSProperties,
	type KeyboardEvent,
	type MouseEvent,
	type PointerEvent,
} from 'react';

import { useLanguage } from '@/components/language-provider';
import { Section } from '@/components/site/primitives';
import { ProjectSummary } from '@/components/site/project-summary';
import { projects } from '@/lib/constants';
import { useMediaQuery } from '@/lib/hooks/use-media-query';
import { localized } from '@/lib/i18n/utils';
import { cn } from '@/lib/utils';

/** Lo que tarda una carpeta en salir y volver al fondo; coincide con `deck-leave` en `app/globals.css`. */
const LEAVE_MS = 600;
/** Distancia de arrastre a partir de la cual se cambia de proyecto. */
const THROW_PX = 70;
/** Movimiento mínimo para considerar que el gesto es un arrastre y no un clic. */
const DRAG_START_PX = 6;

/** -1: la carpeta sale por la izquierda (siguiente). 1: sale por la derecha (anterior). */
type Direction = -1 | 1;
type Leaving = { index: number; fromX: number; dir: Direction };

const mod = (value: number, total: number) => ((value % total) + total) % total;

/** Giro de la carpeta según cuánto se ha arrastrado. */
const tilt = (dx: number) => Math.max(-5, Math.min(5, dx * 0.015));

/**
 * Pila de carpetas, una por proyecto, con el nombre de cada una a la vista. Un clic en la mitad
 * derecha pasa al siguiente y en la izquierda al anterior; arrastrar a un lado hace lo mismo, y
 * una pestaña trae su carpeta al frente. Con muchos proyectos, las pestañas van por grupos.
 */
export function Projects() {
	const { locale, t } = useLanguage();
	const reduced = useReducedMotion();
	const baseId = useId();
	const total = projects.length;
	const multiple = total > 1;

	const wide = useMediaQuery('(min-width: 640px)');
	const slots = Math.min(wide ? 4 : 3, total);

	const [active, setActive] = useState(0);
	const [leaving, setLeaving] = useState<Leaving | null>(null);
	const [dragX, setDragX] = useState<number | null>(null);
	const dragged = useRef(false);

	// Grupo de pestañas visible: el que contiene el proyecto del frente.
	const groupStart = Math.floor(active / slots) * slots;
	const shown = Math.min(slots, total - groupStart);

	useEffect(() => {
		if (!leaving) return;
		const timer = window.setTimeout(() => setLeaving(null), LEAVE_MS);
		return () => window.clearTimeout(timer);
	}, [leaving]);

	function goTo(target: number, dir: Direction, fromX = 0) {
		const next = mod(target, total);
		if (next === active) return;
		setLeaving(reduced ? null : { index: active, fromX, dir });
		setActive(next);
	}

	const goNext = (fromX = 0) => goTo(active + 1, -1, fromX);
	const goPrev = (fromX = 0) => goTo(active - 1, 1, fromX);

	const tabId = (index: number) => `${baseId}-tab-${index}`;

	function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
		if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
		event.preventDefault();
		const forward = event.key === 'ArrowRight';
		// Si el foco estaba en una pestaña, acompaña a la carpeta que pasa al frente.
		const onTab = (event.target as HTMLElement).id.startsWith(`${baseId}-tab-`);
		if (forward) goNext();
		else goPrev();
		if (onTab) {
			const next = mod(active + (forward ? 1 : -1), total);
			window.requestAnimationFrame(() => document.getElementById(tabId(next))?.focus({ preventScroll: true }));
		}
	}

	/** Quita los oyentes de la ventana del arrastre en curso, si lo hay. */
	const stopTracking = useRef<(() => void) | null>(null);
	useEffect(() => () => stopTracking.current?.(), []);

	/**
	 * Empieza a seguir un posible arrastre. El movimiento y la suelta se escuchan en la ventana,
	 * no en la carpeta: así el gesto no se pierde si el puntero sale de ella, aunque se mueva
	 * rápido o se suelte fuera.
	 */
	function onPointerDown(event: PointerEvent<HTMLElement>) {
		if (event.button !== 0) return;
		stopTracking.current?.();

		const startX = event.clientX;
		const startY = event.clientY;
		const touch = event.pointerType === 'touch';
		const pointerId = event.pointerId;
		dragged.current = false;

		const onMove = (move: globalThis.PointerEvent) => {
			if (move.pointerId !== pointerId) return;
			const dx = move.clientX - startX;
			const dy = move.clientY - startY;
			if (!dragged.current) {
				if (Math.abs(dx) < DRAG_START_PX && Math.abs(dy) < DRAG_START_PX) return;
				// En pantallas táctiles, un gesto vertical es scroll de la página: se suelta la carpeta.
				if (touch && Math.abs(dy) > Math.abs(dx)) {
					stop();
					return;
				}
				dragged.current = true;
			}
			setDragX(dx);
		};

		const onUp = (up: globalThis.PointerEvent) => {
			if (up.pointerId !== pointerId) return;
			const dx = up.clientX - startX;
			const wasDrag = dragged.current;
			stop();
			if (!wasDrag) return;
			if (dx < -THROW_PX) goNext(dx);
			else if (dx > THROW_PX) goPrev(dx);
		};

		const stop = () => {
			window.removeEventListener('pointermove', onMove);
			window.removeEventListener('pointerup', onUp);
			window.removeEventListener('pointercancel', stop);
			stopTracking.current = null;
			setDragX(null);
		};

		window.addEventListener('pointermove', onMove);
		window.addEventListener('pointerup', onUp);
		window.addEventListener('pointercancel', stop);
		stopTracking.current = stop;
	}

	/**
	 * Al soltar un arrastre el navegador dispara un clic, que volvería a cambiar de proyecto o
	 * abriría el caso. Se descarta en la pila, en fase de captura, antes de que llegue a nada.
	 */
	function onClickCapture(event: MouseEvent<HTMLElement>) {
		if (!dragged.current) return;
		dragged.current = false;
		event.preventDefault();
		event.stopPropagation();
	}

	/** Mitad izquierda: anterior. Mitad derecha: siguiente. Los enlaces conservan su función. */
	function onBodyClick(event: MouseEvent<HTMLElement>) {
		if ((event.target as HTMLElement).closest('a')) return;
		const box = event.currentTarget.getBoundingClientRect();
		if (event.clientX < box.left + box.width / 2) goPrev();
		else goNext();
	}

	return (
		<Section id="proyectos" title={t.projects.title} lead={t.projects.lead}>
			<div
				role="region"
				aria-roledescription={t.projects.carousel}
				aria-label={`${t.projects.title}. ${t.projects.keys}`}
				tabIndex={multiple ? 0 : undefined}
				onKeyDown={multiple ? onKeyDown : undefined}
				className="rounded outline-offset-8"
			>
				<div
					className="deck"
					style={{ '--slots': slots, '--shown': shown } as CSSProperties}
					onPointerDownCapture={() => {
						dragged.current = false;
					}}
					onClickCapture={onClickCapture}
				>
					{projects.map((project, index) => {
						const front = index === active;
						const slot = index - groupStart;
						const visible = slot >= 0 && slot < shown;
						const depth = visible ? mod(slot - (active - groupStart), shown) : shown - 1;
						const dragging = front && dragX !== null;
						const exit = leaving?.index === index && !front ? leaving : null;
						const name = localized(project.name, locale);

						const style = { '--slot': mod(index, slots), '--depth': depth } as Record<string, string | number>;
						if (dragging) style.transform = `translateX(${dragX}px) rotate(${tilt(dragX)}deg)`;
						if (exit) {
							style['--from-x'] = `${exit.fromX}px`;
							style['--from-r'] = `${tilt(exit.fromX)}deg`;
							style['--dir'] = exit.dir;
							style['--end'] = visible ? 1 : 0;
						}

						return (
							<div
								key={project.slug}
								role="group"
								aria-roledescription={t.projects.slide}
								aria-label={`${index + 1} ${t.projects.of} ${total}: ${name}`}
								data-front={front ? '' : undefined}
								data-first={slot % slots === 0 ? '' : undefined}
								data-hidden={visible ? undefined : ''}
								data-draggable={multiple ? '' : undefined}
								className={cn('deck-card', exit && 'is-leaving', dragging && 'is-dragging')}
								style={style as CSSProperties}
								onPointerDown={front && multiple ? onPointerDown : undefined}
							>
								<button
									id={tabId(index)}
									type="button"
									aria-current={front ? 'true' : undefined}
									onClick={() => goTo(index, index > active ? -1 : 1)}
									className="deck-tab"
								>
									{localized(project.shortName ?? project.name, locale)}
								</button>

								{/* Las carpetas de atrás solo ofrecen su pestaña: su contenido no recibe foco ni se lee. */}
								<div
									{...({ inert: !front } as object)}
									onClick={front && multiple ? onBodyClick : undefined}
									className="deck-body"
								>
									<ProjectSummary
										project={project}
										priority={index === 0}
										counter={multiple ? `${index + 1} / ${total}` : undefined}
									/>
								</div>
							</div>
						);
					})}
				</div>

				<p className="sr-only" aria-live="polite">
					{`${localized(projects[active].name, locale)} · ${active + 1} ${t.projects.of} ${total}`}
				</p>
			</div>
		</Section>
	);
}
