import './globals.css';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import type { CSSProperties } from 'react';

import { Providers } from '@/components/providers';
import { DEFAULT_ACCENT, accentVars } from '@/lib/accent';
import { profile, siteConfig } from '@/lib/constants';
import { getAssetUrl } from '@/lib/public-url';

/*
 * Fuentes variables: un archivo contiene todos los pesos. Con pesos sueltos, Google entrega
 * algunos archivos de Inter sin extensión y el build de Next.js 15.3 falla.
 */
const sans = Inter({
	subsets: ['latin'],
	variable: '--font-sans',
	display: 'swap',
});

const mono = JetBrains_Mono({
	subsets: ['latin'],
	variable: '--font-mono',
	display: 'swap',
});

const title = `${profile.fullName} — ${profile.role.es}`;
/** Lo que muestran los buscadores: la presentación completa no cabe. */
const description = `${profile.role.es}. ${profile.headline.es}`;

export const metadata: Metadata = {
	metadataBase: new URL(siteConfig.url),
	title,
	description,
	openGraph: {
		title,
		description,
		url: siteConfig.url,
		siteName: profile.fullName,
		locale: 'es_CO',
		type: 'website',
	},
	icons: {
		icon: getAssetUrl('/images/favicon.png'),
		shortcut: getAssetUrl('/images/favicon.png'),
	},
	other: {
		'color-scheme': 'dark light',
	},
};

/**
 * Aplica el tema claro y el color que eligió el visitante antes de que se pinte nada. El sitio
 * abre en oscuro y con `DEFAULT_ACCENT` (los atributos de <html>). Usa las mismas claves que
 * `components/theme-provider.tsx` y `lib/accent.ts`.
 */
const themeScript = `(function(){try{var d=document.documentElement,a=JSON.parse(localStorage.getItem('portfolio-accent')||'null');if(localStorage.getItem('portfolio-theme')==='light')d.dataset.theme='light';if(a&&a.vars)for(var k in a.vars)if(/^--(on-)?accent-(dark|light)$/.test(k)&&/^#[0-9a-f]{6}$/i.test(a.vars[k]))d.style.setProperty(k,a.vars[k])}catch(e){}})()`;

/** Sin JavaScript, los paneles que se abren con un clic se muestran abiertos. */
const noScriptStyle = `[data-panel]{display:block!important;visibility:visible!important;grid-row:auto!important;grid-column:1/-1!important}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="es" data-theme="dark" style={accentVars(DEFAULT_ACCENT) as CSSProperties} suppressHydrationWarning>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
				<noscript>
					<style dangerouslySetInnerHTML={{ __html: noScriptStyle }} />
				</noscript>
			</head>
			<body className={`${sans.variable} ${mono.variable}`}>
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
