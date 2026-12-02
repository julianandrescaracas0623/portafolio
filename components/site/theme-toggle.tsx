'use client';

import { AnimatePresence, motion } from 'motion/react';

import { useLanguage } from '@/components/language-provider';
import { MoonIcon, SunIcon } from '@/components/site/icons';
import { EASE_OUT } from '@/components/site/primitives';
import { useTheme } from '@/components/theme-provider';

/** Botón claro/oscuro. El icono gira al cambiar; con movimiento reducido solo se intercambia. */
export function ThemeToggle() {
	const { theme, toggle } = useTheme();
	const { t } = useLanguage();
	const dark = theme === 'dark';

	return (
		<button
			type="button"
			onClick={toggle}
			aria-pressed={dark}
			aria-label={dark ? t.nav.themeLight : t.nav.themeDark}
			title={dark ? t.nav.themeLight : t.nav.themeDark}
			className="icon-btn"
		>
			<AnimatePresence mode="wait" initial={false}>
				<motion.span
					key={theme}
					initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
					animate={{ rotate: 0, opacity: 1, scale: 1 }}
					exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
					transition={{ duration: 0.22, ease: EASE_OUT }}
					className="flex"
				>
					{dark ? <SunIcon /> : <MoonIcon />}
				</motion.span>
			</AnimatePresence>
		</button>
	);
}
