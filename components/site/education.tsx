'use client';

import { useLanguage } from '@/components/language-provider';
import { Certificates } from '@/components/site/certificates';
import { Parts, Section } from '@/components/site/primitives';
import { certificates, education, institution } from '@/lib/constants';
import { localized } from '@/lib/i18n/utils';

/** Formación: los estudios en una fila y, debajo, los certificados. */
export function Education() {
	const { locale, t } = useLanguage();

	return (
		<Section band id="formacion" title={t.education.title} lead={t.education.lead}>
			<p className="label mb-6">
				<Parts text={institution} />
			</p>
			<ol role="list" className="grid-12 m-0 list-none p-0">
				{education.map((item) => (
					<li key={item.title.es} className="border-t border-line pt-5 lg:col-span-4">
						<p className="label text-fg">{localized(item.dates, locale)}</p>
						<h3 className="title-3 mt-3">{localized(item.title, locale)}</h3>
						<p className="mt-3 text-muted">{localized(item.detail, locale)}</p>
					</li>
				))}
			</ol>

			{/* `#certificados` se enlaza desde el buscador y desde fuera del sitio. */}
			<div id="certificados" className="mt-14 scroll-mt-10 lg:mt-16">
				<h3 className="title-3 mb-6">
					{t.certificates.title} <span className="label ml-2">{certificates.length}</span>
				</h3>
				<Certificates items={certificates} />
			</div>
		</Section>
	);
}
