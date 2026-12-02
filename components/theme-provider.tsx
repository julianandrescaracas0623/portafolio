'use client';

import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
	type ReactNode,
} from 'react';

import { ACCENT_STORAGE_KEY, DEFAULT_ACCENT, accentVars, isHex } from '@/lib/accent';

export type Theme = 'light' | 'dark';

type ThemeContextValue = {
	theme: Theme;
	setTheme: (theme: Theme) => void;
	toggle: () => void;
	/** Color principal elegido, antes de ajustarlo a cada tema. */
	accent: string;
	/** `animate: false` mientras se mueve el selector libre: cambia muchas veces por segundo. */
	setAccent: (hex: string, options?: { animate?: boolean }) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

/** Misma clave que lee el script anti-parpadeo de `app/layout.tsx`. */
export const THEME_STORAGE_KEY = 'portfolio-theme';

type DocumentWithViewTransition = Document & {
	startViewTransition?: (update: () => void) => unknown;
};

/** Cambia algo de toda la página con un fundido corto, si el navegador y el visitante lo permiten. */
function withFade(update: () => void) {
	const doc = document as DocumentWithViewTransition;
	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (doc.startViewTransition && !reduced) doc.startViewTransition(update);
	else update();
}

/** Guarda una preferencia. Con el almacenamiento bloqueado, dura lo que dure la visita. */
function store(key: string, value: string | null) {
	try {
		if (value === null) localStorage.removeItem(key);
		else localStorage.setItem(key, value);
	} catch {
		/* almacenamiento bloqueado */
	}
}

function paintAccent(hex: string) {
	for (const [name, value] of Object.entries(accentVars(hex))) {
		document.documentElement.style.setProperty(name, value);
	}
}

/**
 * Tema (oscuro en la primera visita) y color principal. Si el visitante eligió otros, un script
 * en `<head>` los aplica antes de React, sin parpadeo; aquí se leen al montar y se cambian.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
	const [theme, setThemeState] = useState<Theme>('dark');
	const [accent, setAccentState] = useState(DEFAULT_ACCENT);

	useEffect(() => {
		const current = document.documentElement.dataset.theme;
		if (current === 'dark' || current === 'light') setThemeState(current);

		try {
			const saved = JSON.parse(localStorage.getItem(ACCENT_STORAGE_KEY) ?? 'null');
			if (isHex(saved?.hex)) {
				// Se calcula otra vez: lo guardado puede ser de una versión anterior del sitio.
				setAccentState(saved.hex);
				paintAccent(saved.hex);
			}
		} catch {
			/* almacenamiento bloqueado o dato dañado: se queda el color del sitio */
		}
	}, []);

	const setTheme = useCallback((next: Theme) => {
		withFade(() => {
			document.documentElement.dataset.theme = next;
			setThemeState(next);
			store(THEME_STORAGE_KEY, next);
		});
	}, []);

	const toggle = useCallback(() => setTheme(theme === 'dark' ? 'light' : 'dark'), [theme, setTheme]);

	const setAccent = useCallback((hex: string, { animate = true }: { animate?: boolean } = {}) => {
		const update = () => {
			paintAccent(hex);
			setAccentState(hex);
			store(ACCENT_STORAGE_KEY, hex === DEFAULT_ACCENT ? null : JSON.stringify({ hex, vars: accentVars(hex) }));
		};
		if (animate) withFade(update);
		else update();
	}, []);

	const value = useMemo(
		() => ({ theme, setTheme, toggle, accent, setAccent }),
		[theme, setTheme, toggle, accent, setAccent],
	);

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error('useTheme must be used within a ThemeProvider');
	}
	return context;
}
