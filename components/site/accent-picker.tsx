'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { useLanguage } from '@/components/language-provider';
import { CheckIcon } from '@/components/site/icons';
import { useTheme } from '@/components/theme-provider';
import { ACCENTS, DEFAULT_ACCENT, accentVars } from '@/lib/accent';
import { localized } from '@/lib/i18n/utils';
import { cn } from '@/lib/utils';

/** Colores del sitio, cualquier otro color y la vuelta al original. Con `wide`, en dos filas. */
export function AccentOptions({ wide = false }: { wide?: boolean }) {
	const { locale, t } = useLanguage();
	const { theme, accent, setAccent } = useTheme();
	const isCustom = ACCENTS.every(({ hex }) => hex !== accent);

	return (
		<div role="group" aria-label={t.accent.title}>
			<div className={cn('grid gap-2', wide ? 'grid-cols-8' : 'grid-cols-4')}>
				{ACCENTS.map(({ hex, label }) => {
					// Cada muestra lleva el color como se verá en este tema, no el original.
					const vars = accentVars(hex);
					const name = localized(label, locale);
					return (
						<button
							key={hex}
							type="button"
							aria-pressed={hex === accent}
							aria-label={name}
							title={name}
							onClick={() => setAccent(hex)}
							className="swatch"
							style={{ background: vars[`--accent-${theme}`], color: vars[`--on-accent-${theme}`] }}
						>
							{hex === accent ? <CheckIcon /> : null}
						</button>
					);
				})}
			</div>

			<div className={cn('mt-2 grid gap-2', wide && 'grid-cols-2')}>
				{/* El selector de color del navegador, con el aspecto de los demás controles. */}
				<label className="field relative cursor-pointer hover:text-fg">
					<span aria-hidden="true" className={isCustom ? 'node node-on' : 'node'} />
					{t.accent.custom}
					<input
						type="color"
						value={accent}
						onChange={(event) => setAccent(event.target.value, { animate: false })}
						className="absolute inset-0 h-full cursor-pointer opacity-0"
					/>
				</label>

				<button
					type="button"
					onClick={() => setAccent(DEFAULT_ACCENT)}
					className="btn btn-sm btn-ghost"
				>
					{t.accent.reset}
				</button>
			</div>
		</div>
	);
}

/** El color actual, para el botón que abre las opciones. */
export function AccentDot() {
	return <span aria-hidden="true" className="h-4 w-4 rounded-full bg-accent" />;
}

/**
 * Botón del encabezado con el color actual, que abre las opciones. Se cierra con Escape, al
 * pulsar fuera o cuando el foco sale del panel.
 */
export function AccentPicker() {
	const { t } = useLanguage();
	const [open, setOpen] = useState(false);
	const rootRef = useRef<HTMLDivElement>(null);
	const buttonRef = useRef<HTMLButtonElement>(null);
	const panelId = useId();

	useEffect(() => {
		if (!open) return;
		const onPointerDown = (event: PointerEvent) => {
			if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
		};
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') return;
			setOpen(false);
			buttonRef.current?.focus();
		};
		document.addEventListener('pointerdown', onPointerDown);
		document.addEventListener('keydown', onKeyDown);
		return () => {
			document.removeEventListener('pointerdown', onPointerDown);
			document.removeEventListener('keydown', onKeyDown);
		};
	}, [open]);

	return (
		<div
			ref={rootRef}
			className="relative"
			onBlur={(event) => {
				// Sin destino (por ejemplo, al abrir el selector del navegador) el panel sigue abierto.
				if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
			}}
		>
			<button
				ref={buttonRef}
				type="button"
				aria-expanded={open}
				aria-controls={panelId}
				aria-label={t.accent.title}
				title={t.accent.title}
				onClick={() => setOpen((value) => !value)}
				className="icon-btn"
			>
				<AccentDot />
			</button>

			<div id={panelId} hidden={!open} className="card swap absolute right-0 top-full mt-3 w-56 bg-canvas p-3">
				<AccentOptions />
			</div>
		</div>
	);
}
