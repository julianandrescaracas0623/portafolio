import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type IconProps = { className?: string };

/** Base de todos los iconos: mismo trazo y 16 px, salvo que se pida otro tamaño. */
function Icon({ className = 'h-4 w-4', children }: IconProps & { children: ReactNode }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			aria-hidden="true"
			className={cn('shrink-0', className)}
		>
			{children}
		</svg>
	);
}

/** Flecha de las acciones: se mueve un poco al pasar por el botón o panel que la contiene. */
export function ArrowRight({ className = 'arrow h-4 w-4' }: IconProps) {
	return (
		<Icon className={className}>
			<path d="M5 12h14M13 6l6 6-6 6" />
		</Icon>
	);
}

export function ArrowLeft(props: IconProps) {
	return (
		<Icon {...props}>
			<path d="M19 12H5M11 18l-6-6 6-6" />
		</Icon>
	);
}

export function ArrowUp(props: IconProps) {
	return (
		<Icon {...props}>
			<path d="M12 19V5M6 11l6-6 6 6" />
		</Icon>
	);
}

/** Enlace que se abre en otra pestaña. */
export function ArrowUpRight(props: IconProps) {
	return (
		<Icon {...props}>
			<path d="M7 17L17 7M8 7h9v9" />
		</Icon>
	);
}

export function PlusIcon(props: IconProps) {
	return (
		<Icon {...props}>
			<path d="M12 5v14M5 12h14" />
		</Icon>
	);
}

export function MinusIcon(props: IconProps) {
	return (
		<Icon {...props}>
			<path d="M5 12h14" />
		</Icon>
	);
}

export function CloseIcon(props: IconProps) {
	return (
		<Icon {...props}>
			<path d="M6 6l12 12M18 6L6 18" />
		</Icon>
	);
}

export function MenuIcon(props: IconProps) {
	return (
		<Icon {...props}>
			<path d="M4 8h16M4 16h16" />
		</Icon>
	);
}

export function SearchIcon(props: IconProps) {
	return (
		<Icon {...props}>
			<circle cx="11" cy="11" r="7" />
			<path d="M20 20l-3.5-3.5" />
		</Icon>
	);
}

/** Lupa de acercar (`+`) o alejar (`-`). */
export function ZoomIcon({ out, ...props }: IconProps & { out: boolean }) {
	return (
		<Icon {...props}>
			<circle cx="11" cy="11" r="7" />
			<path d={out ? 'M20 20l-3.5-3.5M8 11h6' : 'M20 20l-3.5-3.5M8 11h6M11 8v6'} />
		</Icon>
	);
}

export function PlayIcon(props: IconProps) {
	return (
		<Icon {...props}>
			<path d="M8 5l11 7-11 7z" />
		</Icon>
	);
}

export function PauseIcon(props: IconProps) {
	return (
		<Icon {...props}>
			<path d="M8 5v14M16 5v14" />
		</Icon>
	);
}

export function DownloadIcon(props: IconProps) {
	return (
		<Icon {...props}>
			<path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
		</Icon>
	);
}

export function CopyIcon(props: IconProps) {
	return (
		<Icon {...props}>
			<rect x="9" y="9" width="11" height="11" />
			<path d="M5 15V4h11" />
		</Icon>
	);
}

export function CheckIcon(props: IconProps) {
	return (
		<Icon {...props}>
			<path d="M5 13l4 4L19 7" />
		</Icon>
	);
}

export function SunIcon(props: IconProps) {
	return (
		<Icon {...props}>
			<circle cx="12" cy="12" r="4" />
			<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
		</Icon>
	);
}

export function MoonIcon(props: IconProps) {
	return (
		<Icon {...props}>
			<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
		</Icon>
	);
}
