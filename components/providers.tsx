'use client';

import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

import { LanguageProvider } from '@/components/language-provider';
import { ThemeProvider } from '@/components/theme-provider';

/**
 * Proveedores de cliente del sitio. `reducedMotion="user"` hace que toda animación de `motion`
 * respete `prefers-reduced-motion` sin que cada componente tenga que comprobarlo.
 */
export function Providers({ children }: { children: ReactNode }) {
	return (
		<ThemeProvider>
			<LanguageProvider>
				<MotionConfig reducedMotion="user">{children}</MotionConfig>
			</LanguageProvider>
		</ThemeProvider>
	);
}
