'use client';

import { useEffect, useState } from 'react';

import { useLanguage } from '@/components/language-provider';
import { BackToTop } from '@/components/site/back-to-top';
import { profile } from '@/lib/constants';
import { localized } from '@/lib/i18n/utils';

const TIME_ZONE = 'America/Bogota';

/**
 * Hora local de Julián, para que quien mira desde otra zona horaria sepa cuándo es buen momento
 * para escribir. Se calcula solo en el navegador: en el HTML estático sale `--:--`.
 */
function LocalClock() {
	const { locale, t } = useLanguage();
	const [time, setTime] = useState<string | null>(null);

	useEffect(() => {
		const format = new Intl.DateTimeFormat(locale === 'es' ? 'es-CO' : 'en-GB', {
			timeZone: TIME_ZONE,
			hour: '2-digit',
			minute: '2-digit',
			hourCycle: 'h23',
		});
		const tick = () => setTime(format.format(new Date()));
		tick();
		const id = window.setInterval(tick, 30_000);
		return () => window.clearInterval(id);
	}, [locale]);

	return (
		<span className="tabular-nums">
			<time>{time ?? '--:--'}</time> {t.common.localTime}
		</span>
	);
}

/** Pie de todas las páginas, con el botón para volver arriba. */
export function SiteFooter() {
	const { locale } = useLanguage();

	return (
		<>
			<BackToTop />
			<footer className="border-t border-line">
				<div className="wrap label flex flex-wrap justify-between gap-x-8 gap-y-2 py-8">
					<p>
						<span aria-hidden="true">{'// '}</span>© {new Date().getFullYear()} {profile.fullName}
					</p>
					<p>
						{localized(profile.location, locale)} · <LocalClock />
					</p>
				</div>
			</footer>
		</>
	);
}
