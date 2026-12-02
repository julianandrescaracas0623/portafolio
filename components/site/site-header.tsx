'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useCallback, useEffect, useId, useRef, useState } from 'react';

import { useLanguage } from '@/components/language-provider';
import { AccentDot, AccentOptions, AccentPicker } from '@/components/site/accent-picker';
import { ArrowLeft, CloseIcon, DownloadIcon, MenuIcon, SearchIcon } from '@/components/site/icons';
import { LanguageToggle } from '@/components/site/language-toggle';
import type { IndexItem } from '@/components/site/page-index';
import { ThemeToggle } from '@/components/site/theme-toggle';
import { Typed } from '@/components/site/typed';
import { profile, siteConfig } from '@/lib/constants';
import { useActiveSection } from '@/lib/hooks/use-active-section';
import { useMediaQuery } from '@/lib/hooks/use-media-query';
import { toSlug } from '@/lib/i18n/utils';
import { getAssetUrl } from '@/lib/public-url';
import { cn } from '@/lib/utils';

const CommandPalette = dynamic(() => import('@/components/site/command-palette').then((m) => m.CommandPalette), {
	ssr: false,
});

/** Sección de la portada a la que pertenece un caso de estudio. */
const PROJECTS_ID = 'proyectos';

/** Letras de la ruta que caben junto a la marca, desde `2xl` y antes. Acortada puede llegar a 16. */
const PATH_LIMIT = { wide: 22, normal: 15 };

/** Lo que el encabezado necesita de un proyecto: su nombre en la dirección y sus secciones. */
type ProjectHeader = { slug: string; toc: IndexItem[] };

function Brand({ href, onClick, className }: { href: string; onClick?: () => void; className?: string }) {
	return (
		<Link
			href={href}
			onClick={onClick}
			className={cn('whitespace-nowrap font-mono text-lg font-medium text-accent', className)}
		>
			<span aria-hidden="true">{'<jac />'}</span>
			<span className="sr-only">{profile.fullName}</span>
		</Link>
	);
}

/** Vuelta a la pila de proyectos. Solo donde el encabezado no muestra las secciones. */
function BackLink() {
	const { t } = useLanguage();
	return (
		<Link
			href={`/#${PROJECTS_ID}`}
			className="flex min-h-[44px] items-center gap-3 whitespace-nowrap text-sm text-muted transition-colors hover:text-accent lg:hidden"
		>
			<ArrowLeft />
			{t.nav.projects}
		</Link>
	);
}

/**
 * Dónde está el visitante, como en una terminal: `~/proyectos`. Se reescribe al cambiar de
 * sección. Si no cabe, se acorta: `~/…/decisiones`. Entre `lg` y `xl` no hay sitio para ella.
 */
function CurrentPath({ parts }: { parts: string[] }) {
	const { locale } = useLanguage();
	const limit = useMediaQuery('(min-width: 1440px)') ? PATH_LIMIT.wide : PATH_LIMIT.normal;

	const full = ['~', ...parts].join('/');
	let path = full;
	if (full.length > limit) {
		path = parts.length > 1 ? `~/…/${parts[parts.length - 1]}` : `${full.slice(0, limit - 1)}…`;
	}

	return (
		<span aria-hidden="true" className="label flex lg:hidden xl:flex">
			<Typed key={locale} text={path} />
		</span>
	);
}

/** Un grupo de enlaces del menú, en dos columnas. Si hay dos grupos, llevan título y letra más pequeña. */
function MenuLinks({
	label,
	titled = false,
	items,
	active,
	onSelect,
}: {
	label: string;
	titled?: boolean;
	items: { id: string; label: string; href: string }[];
	active: string | null;
	onSelect: () => void;
}) {
	return (
		<nav aria-label={label}>
			{titled ? (
				<p aria-hidden="true" className="label mb-1">
					{label}
				</p>
			) : null}
			<ul role="list" className={cn('m-0 grid list-none grid-cols-2 gap-x-4 p-0 sm:grid-cols-3', titled && 'text-sm')}>
				{items.map((item) => {
					// Dentro de la página, el salto lo hace el navegador en cuanto se cierra el menú.
					const Anchor = item.href.startsWith('#') ? 'a' : Link;
					const current = item.id === active;
					return (
						<li key={item.id}>
							<Anchor
								href={item.href}
								onClick={onSelect}
								aria-current={current ? 'location' : undefined}
								className="flex min-h-[44px] items-center gap-3 font-medium leading-5 transition-colors hover:text-accent aria-[current]:text-accent"
							>
								<span aria-hidden="true" className={current ? 'node node-on' : 'node'} />
								{item.label}
							</Anchor>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}

/** Los controles del menú en una fila. Los colores se muestran al pulsar el círculo. */
function MenuControls({ onSearch }: { onSearch: () => void }) {
	const { t } = useLanguage();
	const [colors, setColors] = useState(false);
	const colorsId = useId();

	return (
		<div className="border-t border-line pt-4">
			<div className="flex flex-wrap gap-2">
				<button
					type="button"
					onClick={onSearch}
					aria-label={t.nav.search}
					title={t.nav.search}
					className="icon-btn"
				>
					<SearchIcon />
				</button>
				<div className="flex">
					<LanguageToggle />
				</div>
				<ThemeToggle />
				<button
					type="button"
					aria-expanded={colors}
					aria-controls={colorsId}
					aria-label={t.accent.title}
					title={t.accent.title}
					onClick={() => setColors((value) => !value)}
					className="icon-btn"
				>
					<AccentDot />
				</button>
				<a
					href={getAssetUrl(profile.cv)}
					download
					aria-label={t.common.downloadCv}
					title={t.common.downloadCv}
					className="btn btn-sm btn-ghost grow sm:ml-auto sm:grow-0"
				>
					CV
					<DownloadIcon />
				</a>
			</div>

			<div id={colorsId} hidden={!colors} className="swap mt-2">
				<AccentOptions wide />
			</div>
		</div>
	);
}

/** Atajo del buscador: Ctrl+K o ⌘K. Devuelve la etiqueta de la tecla modificadora. */
function useSearchShortcut(onToggle: () => void) {
	const [modifier, setModifier] = useState('Ctrl');

	useEffect(() => {
		if (/Mac|iPhone|iPad/.test(navigator.platform)) setModifier('⌘');
		const onKeyDown = (event: KeyboardEvent) => {
			if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
				event.preventDefault();
				onToggle();
			}
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, [onToggle]);

	return modifier;
}

/**
 * Encabezado fijo de todas las páginas, siempre en una línea. Desde `lg` lleva la marca, las
 * secciones y los controles; antes, la marca y un menú que se despliega debajo. En un proyecto,
 * el menú empieza con su índice.
 *
 * La marca y la ruta ocupan el espacio libre: el menú no se mueve mientras la ruta se escribe.
 * El CV aparece en `xl`. Si se añade una sección o un control, hay que medirlo otra vez.
 */
export function SiteHeader({
	project,
	away = false,
}: {
	/** El proyecto que se está viendo. */
	project?: ProjectHeader;
	/** `true` en una página que no es la portada ni un proyecto (la 404). */
	away?: boolean;
}) {
	const { t } = useLanguage();
	/** Fuera de la portada, las secciones se enlazan con la ruta completa. */
	const base = project || away ? '/' : '';

	const sections = siteConfig.nav.map((item) => ({
		id: item.href.slice(1),
		label: t.nav[item.key],
		path: toSlug(t.nav[item.key]),
		href: `${base}${item.href}`,
	}));
	const pageItems = project?.toc ?? sections;
	const visible = useActiveSection(pageItems.map((item) => item.id));
	const activeSection = project ? PROJECTS_ID : visible;
	const path = [project?.slug, pageItems.find((item) => item.id === visible)?.path].filter(
		(part): part is string => part !== undefined,
	);

	const [menuOpen, setMenuOpen] = useState(false);
	const [searchOpen, setSearchOpen] = useState(false);
	const menuRef = useRef<HTMLDialogElement>(null);

	const toggleSearch = useCallback(() => setSearchOpen((value) => !value), []);
	const modifier = useSearchShortcut(toggleSearch);

	function openMenu() {
		menuRef.current?.showModal();
		setMenuOpen(true);
	}

	/** Se cierra en el momento, no tras el siguiente render: con el diálogo abierto la página no se desplaza. */
	function closeMenu() {
		menuRef.current?.close();
	}

	// Si la ventana crece hasta mostrar las secciones en el encabezado, el menú sobra.
	useEffect(() => {
		const wide = window.matchMedia('(min-width: 1024px)');
		const onChange = () => {
			if (wide.matches) menuRef.current?.close();
		};
		wide.addEventListener('change', onChange);
		return () => wide.removeEventListener('change', onChange);
	}, []);

	const home = base || '#inicio';

	return (
		<header>
			<a
				href="#contenido"
				className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
			>
				{t.nav.skipToContent}
			</a>

			<div className="band fixed inset-x-0 top-0 z-50 border-b border-line">
				<div className="wrap flex h-[calc(var(--bar)-1px)] items-center gap-6">
					<div className="flex min-w-0 flex-1 items-center gap-2">
						{project ? <BackLink /> : null}
						<Brand href={home} className={cn(project && 'hidden lg:block')} />
						<CurrentPath parts={away ? ['404'] : path} />
					</div>

					<nav aria-label={t.nav.primary} className="hidden h-full lg:block">
						<ul className="m-0 flex h-full list-none gap-5 p-0">
							{sections.map((item) => (
								<li key={item.id}>
									<Link
										href={item.href}
										aria-current={item.id === activeSection ? 'true' : undefined}
										className="nav-link"
									>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<div className="hidden shrink-0 gap-2 lg:flex">
						<button
							type="button"
							onClick={() => setSearchOpen(true)}
							aria-label={t.nav.search}
							title={`${t.nav.search} (${modifier} K)`}
							className="icon-btn"
						>
							<SearchIcon />
						</button>
						<LanguageToggle />
						<ThemeToggle />
						<AccentPicker />
						<a
							href={getAssetUrl(profile.cv)}
							download
							aria-label={t.common.downloadCv}
							title={t.common.downloadCv}
							className="btn btn-sm btn-ghost hidden xl:inline-flex"
						>
							CV
							<DownloadIcon />
						</a>
					</div>

					<button
						type="button"
						onClick={openMenu}
						aria-haspopup="dialog"
						aria-expanded={menuOpen}
						aria-label={t.nav.menuOpen}
						className="-mr-3 flex h-11 w-11 shrink-0 items-center justify-center text-fg transition-colors hover:text-accent lg:hidden"
					>
						<MenuIcon className="h-5 w-5" />
					</button>
				</div>
			</div>

			{/* Menú, por debajo de `lg`: se despliega desde el encabezado y deja ver la página. */}
			<dialog
				ref={menuRef}
				aria-label={t.nav.primary}
				onClose={() => setMenuOpen(false)}
				onClick={(event) => {
					if (event.target === event.currentTarget) closeMenu();
				}}
				className="dialog dialog-menu band"
			>
				<div className="wrap sticky top-0 z-10 flex h-[var(--bar)] items-center justify-between border-b border-line bg-canvas">
					<Brand href={home} onClick={closeMenu} />
					<button
						type="button"
						onClick={closeMenu}
						aria-label={t.nav.menuClose}
						className="-mr-3 flex h-11 w-11 items-center justify-center text-fg transition-colors hover:text-accent"
					>
						<CloseIcon className="h-5 w-5" />
					</button>
				</div>

				<div className="wrap grid gap-4 py-4">
					{project ? (
						<MenuLinks
							label={t.project.toc}
							titled
							items={project.toc.map((item) => ({ ...item, href: `#${item.id}` }))}
							active={visible}
							onSelect={closeMenu}
						/>
					) : null}
					<MenuLinks
						label={project ? t.palette.sections : t.nav.primary}
						titled={project !== undefined}
						items={sections}
						active={activeSection}
						onSelect={closeMenu}
					/>
					{/* Con otra `key` al abrir y al cerrar, los colores siempre empiezan ocultos. */}
					<MenuControls
						key={menuOpen ? 'open' : 'closed'}
						onSearch={() => {
							closeMenu();
							setSearchOpen(true);
						}}
					/>
				</div>
			</dialog>

			<CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
		</header>
	);
}
