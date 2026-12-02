'use client';

import { useLanguage } from '@/components/language-provider';
import type { Locale } from '@/lib/i18n/types';

export function LanguageToggle() {
	const { locale, setLocale, t } = useLanguage();

	const option = (value: Locale, label: string) => {
		const active = locale === value;
		return (
			<button
				key={value}
				type="button"
				onClick={() => setLocale(value)}
				aria-pressed={active}
				className={`h-full flex-1 rounded-sm px-2.5 font-mono text-sm transition-colors ${
					active ? 'bg-line text-fg' : 'text-muted hover:text-accent'
				}`}
			>
				{label}
			</button>
		);
	};

	return (
		<div role="group" aria-label={t.nav.language} className="flex h-10 flex-1 rounded-sm border border-line bg-surface p-1">
			{option('es', 'ES')}
			{option('en', 'EN')}
		</div>
	);
}
