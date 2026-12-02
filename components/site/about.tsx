'use client';

import { useLanguage } from '@/components/language-provider';
import { Facts, Section } from '@/components/site/primitives';
import { profile } from '@/lib/constants';
import { localized } from '@/lib/i18n/utils';
import { getAssetUrl } from '@/lib/public-url';

/**
 * Sobre mí: el avatar ilustrado en su escritorio, que se funde con el texto, y los datos
 * debajo. La escena es oscura en los dos temas, como la ilustración.
 */
export function About() {
	const { locale, t } = useLanguage();
	const [intro, ...rest] = profile.about[locale];

	return (
		<Section id="sobre-mi" title={t.about.title} lead={t.about.lead}>
			<div data-theme="dark" className="card grid overflow-hidden bg-canvas text-fg lg:grid-cols-12 lg:gap-x-8">
				<div className="relative z-10 order-2 flex flex-col justify-center gap-6 p-5 pt-0 sm:p-8 sm:pt-0 lg:order-1 lg:col-span-6 lg:p-12 lg:pr-0">
					<p className="statement">{intro}</p>
					{rest.map((text) => (
						<p key={text}>{text}</p>
					))}
				</div>

				<div className="order-1 lg:order-2 lg:col-span-6 lg:-ml-16">
					{/* eslint-disable-next-line @next/next/no-img-element -- export estático sin optimizador de imágenes */}
					<img
						src={getAssetUrl(profile.avatar)}
						alt={localized(profile.avatarAlt, locale)}
						width={1254}
						height={1254}
						loading="lazy"
						decoding="async"
						className="scene-art block aspect-square h-full w-full object-cover"
					/>
				</div>
			</div>

			<div className="mt-10 lg:mt-12">
				<Facts
					items={[
						{ label: t.about.location, value: localized(profile.location, locale) },
						{ label: t.about.languages, value: localized(profile.languages, locale) },
						{ label: t.about.focus, value: localized(profile.focus, locale) },
						{ label: t.about.status, value: localized(profile.availability, locale) },
					]}
				/>
			</div>
		</Section>
	);
}
