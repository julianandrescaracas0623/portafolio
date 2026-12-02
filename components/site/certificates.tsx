'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

import { useLanguage } from '@/components/language-provider';
import { ArrowUpRight } from '@/components/site/icons';
import { Picker } from '@/components/site/picker';
import { certificateData } from '@/lib/certificates';
import type { Certificate } from '@/lib/constants';
import { useMediaQuery } from '@/lib/hooks/use-media-query';
import { localized } from '@/lib/i18n/utils';
import { getAssetUrl } from '@/lib/public-url';
import { CERTIFICATE_ANCHOR } from '@/lib/skills-index';

const CertificateDialog = dynamic(
	() => import('@/components/site/certificate-dialog').then((m) => m.CertificateDialog),
	{ ssr: false },
);

/** Certificados de un emisor que se ven antes de «Ver todos». */
const PER_ISSUER = 8;

/** Desde aquí se ve el diploma elegido. */
const WIDE = '(min-width: 1024px)';

type Group = { issuer: string; items: Certificate[] };

/** Certificados por emisor: primero el que tiene más y, a igualdad, por orden alfabético. */
function groupByIssuer(items: Certificate[]): Group[] {
	const groups: Group[] = [];
	for (const item of items) {
		const group = groups.find(({ issuer }) => issuer === item.issuer);
		if (group) group.items.push(item);
		else groups.push({ issuer: item.issuer, items: [item] });
	}
	return groups.sort((a, b) => b.items.length - a.items.length || a.issuer.localeCompare(b.issuer));
}

/** `true` si el navegador muestra un PDF dentro de la página. */
function usePdfViewer(): boolean {
	const [available, setAvailable] = useState(false);
	useEffect(() => {
		setAvailable((navigator as Navigator & { pdfViewerEnabled?: boolean }).pdfViewerEnabled ?? true);
	}, []);
	return available;
}

/**
 * Certificados agrupados por emisor, con el diploma elegido en grande. La lista crece dentro de
 * su grupo y el diploma no cambia de tamaño, así que sirve igual para 7 que para 40. En
 * pantallas pequeñas no hay diploma: cada certificado abre su PDF. Un enlace a
 * `#certificado-<id>` abre su emisor y lo muestra.
 */
export function Certificates({ items }: { items: Certificate[] }) {
	const { locale, t } = useLanguage();
	const groups = groupByIssuer(items);

	const [issuer, setIssuer] = useState<string | null>(groups[0].issuer);
	const [selected, setSelected] = useState(groups[0].items[0]);
	const [showAll, setShowAll] = useState(false);
	const [open, setOpen] = useState(false);

	const wide = useMediaQuery(WIDE);
	const pdfViewer = usePdfViewer();
	const trigger = useRef<HTMLButtonElement>(null);

	// Se atiende el clic, y no solo el cambio de dirección, para que el mismo enlace funcione
	// otra vez después de elegir otro diploma.
	useEffect(() => {
		let frame = 0;
		const show = (hash: string | null | undefined) => {
			const item = items.find(({ id }) => hash === `#${CERTIFICATE_ANCHOR}${id}`);
			if (!item) return;
			setIssuer(item.issuer);
			setSelected(item);
			setShowAll(true);
			// Al siguiente fotograma su grupo ya está abierto y se puede llegar hasta él.
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				frame = requestAnimationFrame(() => {
					const target = window.matchMedia(WIDE).matches ? 'certificados' : `${CERTIFICATE_ANCHOR}${item.id}`;
					document.getElementById(target)?.scrollIntoView();
				});
			});
		};
		const onClick = (event: MouseEvent) => {
			const link = (event.target as Element).closest?.(`a[href^="#${CERTIFICATE_ANCHOR}"]`);
			show(link?.getAttribute('href'));
		};
		const onHash = () => show(window.location.hash);

		onHash();
		document.addEventListener('click', onClick);
		window.addEventListener('hashchange', onHash);
		return () => {
			cancelAnimationFrame(frame);
			document.removeEventListener('click', onClick);
			window.removeEventListener('hashchange', onHash);
		};
	}, [items]);

	/**
	 * Al abrir un emisor se muestra su primer diploma: con un solo certificado basta un clic. Si
	 * el que se ve ya es suyo, no cambia. Al cerrarlo (`null`) tampoco.
	 */
	function toggleIssuer(next: string | null) {
		setIssuer(next);
		setShowAll(false);
		const group = groups.find((entry) => entry.issuer === next);
		if (group && selected.issuer !== next) setSelected(group.items[0]);
	}

	/** Una fila: elige el diploma en pantallas anchas y abre el PDF en las demás. */
	function renderRow(item: Certificate) {
		const active = wide && item === selected;
		const detail = certificateData(item).slice(1).join(' · ');
		const text = (
			<span className="min-w-0 flex-1">
				{localized(item.title, locale)}
				{detail ? <span className="label block">{detail}</span> : null}
			</span>
		);
		const className = `flex min-h-[44px] w-full items-center gap-4 py-2 text-left transition-colors hover:text-accent ${
			active ? 'text-accent' : 'text-fg'
		}`;

		return (
			<li key={item.id} id={`${CERTIFICATE_ANCHOR}${item.id}`}>
				{wide ? (
					<button type="button" aria-pressed={active} onClick={() => setSelected(item)} className={className}>
						<span aria-hidden="true" className={active ? 'node node-on' : 'node'} />
						{text}
					</button>
				) : (
					<a href={getAssetUrl(item.pdf)} target="_blank" rel="noreferrer" className={className}>
						{text}
						<ArrowUpRight />
						<span className="sr-only">{t.common.newTab}</span>
					</a>
				)}
			</li>
		);
	}

	const selectedTitle = localized(selected.title, locale);
	const selectedPdf = getAssetUrl(selected.pdf);

	return (
		<div className="grid-12">
			<figure className="sticky-col m-0 hidden lg:col-span-7 lg:block">
				<div className="frame flex aspect-[4/3] items-center justify-center">
					{/* Solo se descarga el diploma elegido, y solo donde se ve. */}
					{wide && selected.thumbnail ? (
						// eslint-disable-next-line @next/next/no-img-element -- export estático sin optimizador de imágenes
						<img
							key={selected.id}
							src={getAssetUrl(selected.thumbnail)}
							alt={`${t.certificates.preview}: ${selectedTitle}`}
							loading="lazy"
							decoding="async"
							className="swap block h-full w-full object-contain"
						/>
					) : null}
				</div>
				<figcaption className="mt-5 flex items-center justify-between gap-8">
					<span aria-live="polite">
						<span className="block font-medium">{selectedTitle}</span>
						<span className="label">{certificateData(selected).join(' · ')}</span>
					</span>
					{pdfViewer ? (
						<button
							ref={trigger}
							type="button"
							aria-haspopup="dialog"
							onClick={() => setOpen(true)}
							className="btn btn-ghost"
						>
							{t.certificates.view}
						</button>
					) : (
						<a href={selectedPdf} target="_blank" rel="noreferrer" className="btn btn-ghost">
							{t.certificates.view}
						</a>
					)}
				</figcaption>
			</figure>

			<div className="lg:col-span-5">
				<Picker
					label={t.certificates.title}
					heading="h4"
					value={issuer}
					onChange={toggleIssuer}
					items={groups.map((group) => {
						const visible = showAll && group.issuer === issuer ? group.items : group.items.slice(0, PER_ISSUER);
						return {
							id: group.issuer,
							title: group.issuer,
							count: group.items.length,
							content: (
								<>
									<ul role="list" className="m-0 list-none p-0">
										{visible.map((item) => renderRow(item))}
									</ul>
									{visible.length < group.items.length ? (
										<button type="button" onClick={() => setShowAll(true)} className="link mt-3 min-h-[40px] text-sm">
											{t.certificates.showAll.replace('{n}', String(group.items.length))}
										</button>
									) : null}
								</>
							),
						};
					})}
				/>
			</div>

			{open ? (
				<CertificateDialog
					certificate={selected}
					onClose={() => {
						setOpen(false);
						trigger.current?.focus();
					}}
				/>
			) : null}
		</div>
	);
}
