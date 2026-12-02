'use client';

import { AnimatePresence, motion } from 'motion/react';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';

import { useLanguage } from '@/components/language-provider';
import { useTheme } from '@/components/theme-provider';
import { CloseIcon, SearchIcon } from '@/components/site/icons';
import { EASE_OUT } from '@/components/site/primitives';
import { copyText } from '@/lib/clipboard';
import { profile, projects, siteConfig } from '@/lib/constants';
import { localized, normalizeText } from '@/lib/i18n/utils';
import { getAssetUrl } from '@/lib/public-url';
import { cn } from '@/lib/utils';

type Group = 'sections' | 'projects' | 'actions';
type After = 'notice' | 'stay';

type Command = {
	id: string;
	group: Group;
	label: string;
	hint?: string;
	keywords: string;
	/** Qué hace el buscador después: cerrarse (por defecto), mostrar un aviso antes o quedarse abierto. */
	run: () => After | void | Promise<After | void>;
};

/**
 * Buscador (Ctrl/⌘ + K). Al abrirse muestra solo las secciones. Lo demás aparece al escribirlo:
 * abrir un proyecto o una red, descargar el CV, copiar el correo, cambiar idioma o tema. Todo
 * sale de los datos del sitio.
 */
export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
	const { locale, setLocale, t } = useLanguage();
	const { theme, setTheme } = useTheme();
	const router = useRouter();
	const pathname = usePathname();
	const dialogRef = useRef<HTMLDialogElement>(null);
	const listId = useId();
	const [query, setQuery] = useState('');
	const [cursor, setCursor] = useState(0);
	const [notice, setNotice] = useState<string | null>(null);

	const commands = useMemo<Command[]>(() => {
		const goToSection = (hash: string) => {
			if (pathname === '/') {
				window.location.hash = hash;
			} else {
				router.push(`/${hash}`);
			}
		};

		const openExternal = (url: string) => {
			window.open(url, '_blank', 'noopener,noreferrer');
		};

		const sections: Command[] = siteConfig.nav.map((item) => ({
			id: `section-${item.key}`,
			group: 'sections',
			label: t.nav[item.key],
			keywords: item.href,
			run: () => goToSection(item.href),
		}));

		sections.push({
			id: 'section-certificates',
			group: 'sections',
			label: t.certificates.title,
			keywords: '#certificados certificados certificates',
			run: () => goToSection('#certificados'),
		});

		const cases: Command[] = projects.map((project) => ({
			id: `project-${project.slug}`,
			group: 'projects',
			label: localized(project.name, locale),
			hint: localized(project.tagline, locale),
			keywords: `${project.slug} ${project.cardChips.join(' ')}`,
			run: () => router.push(`/projects/${project.slug}`),
		}));

		const actions: Command[] = [
			{
				id: 'cv',
				group: 'actions',
				label: t.common.downloadCv,
				hint: 'PDF',
				keywords: 'cv resume curriculum pdf',
				run: () => {
					const anchor = document.createElement('a');
					anchor.href = getAssetUrl(profile.cv);
					anchor.download = '';
					anchor.click();
				},
			},
			{
				id: 'email',
				group: 'actions',
				label: t.common.copyEmail,
				hint: profile.email,
				keywords: 'email correo mail contacto contact',
				run: async () => {
					const copied = await copyText(profile.email);
					setNotice(copied ? t.common.copied : `${t.common.copyFailed}: ${profile.email}`);
					return copied ? 'notice' : 'stay';
				},
			},
			{
				id: 'linkedin',
				group: 'actions',
				label: 'LinkedIn',
				keywords: 'linkedin perfil profile red',
				run: () => openExternal(siteConfig.links.linkedin),
			},
			{
				id: 'github',
				group: 'actions',
				label: 'GitHub',
				keywords: 'github codigo code repositorios',
				run: () => openExternal(siteConfig.links.github),
			},
			{
				id: 'whatsapp',
				group: 'actions',
				label: `WhatsApp ${profile.phoneLabel}`,
				keywords: 'whatsapp telefono phone chat',
				run: () => openExternal(siteConfig.links.whatsapp),
			},
			{
				id: 'language',
				group: 'actions',
				label: `${t.palette.language} · ${locale === 'es' ? 'English' : 'Español'}`,
				keywords: 'idioma language english espanol ingles spanish',
				run: () => setLocale(locale === 'es' ? 'en' : 'es'),
			},
			{
				id: 'theme',
				group: 'actions',
				label: theme === 'dark' ? t.nav.themeLight : t.nav.themeDark,
				keywords: 'tema theme oscuro claro dark light',
				run: () => setTheme(theme === 'dark' ? 'light' : 'dark'),
			},
		];

		return [...sections, ...cases, ...actions];
	}, [locale, pathname, router, setLocale, setTheme, t, theme]);

	const results = useMemo(() => {
		const needle = normalizeText(query);
		if (!needle) return commands.filter((command) => command.group === 'sections');
		return commands.filter((command) => normalizeText(`${command.label} ${command.hint ?? ''} ${command.keywords}`).includes(needle));
	}, [commands, query]);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;
		if (open && !dialog.open) {
			setQuery('');
			setCursor(0);
			setNotice(null);
			dialog.showModal();
		} else if (!open && dialog.open) {
			dialog.close();
		}
	}, [open]);

	useEffect(() => {
		setCursor(0);
	}, [query]);

	useEffect(() => {
		document.getElementById(`${listId}-${cursor}`)?.scrollIntoView({ block: 'nearest' });
	}, [cursor, listId]);

	async function run(command: Command) {
		const after = await command.run();
		if (after === 'notice') window.setTimeout(onClose, 1100);
		else if (after !== 'stay') onClose();
	}

	function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
		if (event.key === 'ArrowDown') {
			event.preventDefault();
			setCursor((value) => Math.min(value + 1, Math.max(results.length - 1, 0)));
		} else if (event.key === 'ArrowUp') {
			event.preventDefault();
			setCursor((value) => Math.max(value - 1, 0));
		} else if (event.key === 'Enter') {
			event.preventDefault();
			const command = results[cursor];
			if (command) void run(command);
		}
	}

	const groups: { key: Group; label: string }[] = [
		{ key: 'sections', label: t.palette.sections },
		{ key: 'projects', label: t.palette.projects },
		{ key: 'actions', label: t.palette.actions },
	];

	return (
		<dialog
			ref={dialogRef}
			className="dialog w-[min(92vw,580px)]"
			aria-label={t.palette.title}
			onClose={onClose}
			onClick={(event) => {
				if (event.target === event.currentTarget) onClose();
			}}
		>
			{open ? (
				<motion.div
					initial={{ opacity: 0, y: -10, scale: 0.98 }}
					animate={{ opacity: 1, y: 0, scale: 1 }}
					transition={{ duration: 0.2, ease: EASE_OUT }}
				>
					<div className="flex items-center gap-3 border-b border-line px-4">
						<SearchIcon />
						<input
							type="text"
							role="combobox"
							aria-expanded="true"
							aria-controls={listId}
							aria-activedescendant={results[cursor] ? `${listId}-${cursor}` : undefined}
							aria-autocomplete="list"
							autoComplete="off"
							spellCheck={false}
							placeholder={t.palette.title}
							value={query}
							onChange={(event) => setQuery(event.target.value)}
							onKeyDown={onKeyDown}
							className="h-14 w-full bg-transparent text-fg outline-none placeholder:text-muted"
						/>
						<button
							type="button"
							onClick={onClose}
							aria-label={t.common.close}
							className="icon-btn"
						>
							<CloseIcon />
						</button>
					</div>

					<ul id={listId} role="listbox" aria-label={t.palette.title} className="m-0 max-h-[min(60vh,440px)] list-none overflow-y-auto p-0 py-2">
						{results.length === 0 ? <li className="label px-4 py-6">{t.common.noResults}</li> : null}
						{groups.map((group) => {
							const items = results.filter((command) => command.group === group.key);
							if (items.length === 0) return null;
							return [
								<li key={`${group.key}-head`} role="presentation" className="label px-4 pb-1 pt-3">
									{group.label}
								</li>,
								...items.map((command) => {
									const index = results.indexOf(command);
									const selected = index === cursor;
									return (
										<li
											key={command.id}
											id={`${listId}-${index}`}
											role="option"
											aria-selected={selected}
											onMouseEnter={() => setCursor(index)}
											onClick={() => void run(command)}
											className={cn(
												'flex min-h-[44px] cursor-pointer items-center justify-between gap-4 px-4 py-2',
												selected ? 'bg-accent text-on-accent' : 'text-fg',
											)}
										>
											<span>{command.label}</span>
											{command.hint ? (
												<span className={cn('label', selected && 'text-on-accent')}>
													{command.hint}
												</span>
											) : null}
										</li>
									);
								}),
							];
						})}
					</ul>

					<div className="flex justify-end px-4">
						<AnimatePresence>
							{notice ? (
								<motion.span
									key="notice"
									role="status"
									initial={{ opacity: 0, y: 4 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0 }}
									className="label pb-3 text-accent"
								>
									{notice}
								</motion.span>
							) : null}
						</AnimatePresence>
					</div>
				</motion.div>
			) : null}
		</dialog>
	);
}
