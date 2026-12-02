'use client';

import { useState } from 'react';

import { useLanguage } from '@/components/language-provider';
import { ArrowRight } from '@/components/site/icons';
import { PageHead } from '@/components/site/primitives';
import { RoleLine } from '@/components/site/role-line';
import { Route } from '@/components/site/route';
import { Typed } from '@/components/site/typed';
import { profile, type RouteLayer } from '@/lib/constants';
import { localized, toSlug } from '@/lib/i18n/utils';
import { getAssetUrl } from '@/lib/public-url';

/** Cuándo empieza a escribirse cada línea al cargar, en milisegundos: el cargo, tras el comando. */
const COMMAND_DELAY = 300;
const ROLE_DELAY = 900;

/**
 * Inicio: quién es y qué hace, a todo el ancho, y la ruta con las pruebas debajo. Al cargar se
 * escriben el comando y el cargo, que después alterna con los enfoques. Al elegir una capa de la
 * ruta, se escribe su comando.
 */
export function Hero() {
	const { locale, t } = useLanguage();
	const [layer, setLayer] = useState<RouteLayer | null>(null);
	const command = layer ? `cd ${t.hero.folder}/${toSlug(localized(layer.label, locale))}` : 'whoami';

	return (
		<section id="inicio" className="grid-bg">
			<div className="wrap flex flex-col justify-center gap-10 pb-16 pt-10 lg:min-h-[min(calc(100vh-var(--bar)),980px)]">
				<PageHead
					top={
						<p aria-hidden="true" className="label flex whitespace-pre">
							<span className="hidden sm:inline">{t.hero.prompt}:</span>
							{'~$ '}
							<Typed key={locale} text={command} intro delay={COMMAND_DELAY} brief />
						</p>
					}
					title={profile.fullName}
					role={<RoleLine key={locale} delay={ROLE_DELAY} />}
					headline={localized(profile.headline, locale)}
					text={localized(profile.bio, locale)}
					actions={
						<>
							<a href="#proyectos" className="btn btn-solid">
								{t.common.viewProjects}
								<ArrowRight />
							</a>
							<a href={getAssetUrl(profile.cv)} download className="btn btn-ghost">
								{t.common.downloadCv}
							</a>
						</>
					}
				/>

				<Route onSelect={setLayer} />
			</div>
		</section>
	);
}
