'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';

import { useLanguage } from '@/components/language-provider';
import { ArrowLeft, ArrowRight, CloseIcon, ZoomIcon } from '@/components/site/icons';
import { EASE_OUT } from '@/components/site/primitives';
import type { ProjectMedia } from '@/lib/constants';
import { localized } from '@/lib/i18n/utils';
import { getAssetUrl } from '@/lib/public-url';
import { cn } from '@/lib/utils';

const ZOOM = 1.8;

/**
 * Visor de capturas a pantalla completa, en un diálogo nativo (foco atrapado, Esc cierra).
 * ← y → cambian de imagen; un clic en la imagen la acerca y, acercada, se puede arrastrar.
 * Es oscuro en los dos temas.
 */
export function Lightbox({
	items,
	index,
	onClose,
	onIndexChange,
}: {
	items: ProjectMedia[];
	index: number;
	onClose: () => void;
	onIndexChange: (index: number) => void;
}) {
	const { locale, t } = useLanguage();
	const ref = useRef<HTMLDialogElement>(null);
	const [zoom, setZoom] = useState(false);
	const [direction, setDirection] = useState(0);
	const item = items[index];
	const multiple = items.length > 1;

	useEffect(() => {
		const dialog = ref.current;
		if (dialog && !dialog.open) dialog.showModal();
	}, []);

	/** Se cierra el diálogo y él avisa con `onClose`: hasta que no está cerrado, el foco no puede volver. */
	const close = () => ref.current?.close();

	function go(delta: number) {
		if (!multiple) return;
		setDirection(delta);
		setZoom(false);
		onIndexChange((index + delta + items.length) % items.length);
	}

	function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
		if (event.key === 'ArrowRight') go(1);
		else if (event.key === 'ArrowLeft') go(-1);
	}

	const alt = localized(item.alt, locale);
	const closeOnSelf = (event: MouseEvent<HTMLElement>) => {
		if (event.target === event.currentTarget) close();
	};

	return (
		<dialog
			ref={ref}
			data-theme="dark"
			className="dialog dialog-lightbox"
			aria-label={alt}
			onClose={onClose}
			onKeyDown={onKeyDown}
			onClick={closeOnSelf}
		>
			<div className="flex h-full w-full flex-col" onClick={closeOnSelf}>
				<div className="flex items-center justify-between gap-4 px-4 py-4">
					<span className="label tabular-nums" aria-live="polite">
						{multiple ? `${index + 1} / ${items.length}` : null}
					</span>
					<div className="flex gap-2">
						<button
							type="button"
							onClick={() => setZoom((value) => !value)}
							aria-pressed={zoom}
							aria-label={zoom ? t.lightbox.zoomOut : t.lightbox.zoomIn}
							className="icon-btn"
						>
							<ZoomIcon out={zoom} />
						</button>
						<button type="button" onClick={close} aria-label={t.common.close} className="icon-btn">
							<CloseIcon />
						</button>
					</div>
				</div>

				<div
					className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4 sm:px-16"
					onClick={closeOnSelf}
				>
					<AnimatePresence mode="wait" initial={false}>
						<motion.img
							key={item.src}
							src={getAssetUrl(item.src)}
							alt={alt}
							width={item.width}
							height={item.height}
							initial={{ opacity: 0, x: direction * 28, scale: 0.96 }}
							animate={{ opacity: 1, x: 0, scale: zoom ? ZOOM : 1 }}
							exit={{ opacity: 0, x: -direction * 28 }}
							transition={{ duration: 0.25, ease: EASE_OUT }}
							drag={zoom}
							dragConstraints={{ left: -480, right: 480, top: -360, bottom: 360 }}
							dragElastic={0.12}
							onClick={() => setZoom((value) => !value)}
							draggable={false}
							className={cn(
								'max-h-full w-auto max-w-full select-none object-contain',
								zoom ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in',
							)}
						/>
					</AnimatePresence>

					{multiple ? (
						<>
							<button
								type="button"
								onClick={() => go(-1)}
								aria-label={t.lightbox.prev}
								className="icon-btn absolute left-3 top-1/2 z-10 -translate-y-1/2 bg-canvas"
							>
								<ArrowLeft />
							</button>
							<button
								type="button"
								onClick={() => go(1)}
								aria-label={t.lightbox.next}
								className="icon-btn absolute right-3 top-1/2 z-10 -translate-y-1/2 bg-canvas"
							>
								<ArrowRight className="h-4 w-4" />
							</button>
						</>
					) : null}
				</div>

				<p className="label min-h-[54px] px-4 py-4 text-center">
					{item.caption ? localized(item.caption, locale) : null}
				</p>
			</div>
		</dialog>
	);
}
