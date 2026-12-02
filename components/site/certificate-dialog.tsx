'use client';

import { motion } from 'motion/react';
import { useEffect, useId, useRef } from 'react';

import { useLanguage } from '@/components/language-provider';
import { CloseIcon } from '@/components/site/icons';
import { EASE_OUT } from '@/components/site/primitives';
import { certificateData } from '@/lib/certificates';
import type { Certificate } from '@/lib/constants';
import { localized } from '@/lib/i18n/utils';
import { getAssetUrl, getDownloadFilename } from '@/lib/public-url';

/**
 * Visor de un certificado en un diálogo modal nativo: el PDF se muestra en un `iframe` del
 * mismo origen, con botones para abrirlo en otra pestaña o descargarlo. Esc y el fondo cierran;
 * el foco vuelve al botón que lo abrió (lo gestiona quien lo monta).
 */
export function CertificateDialog({ certificate, onClose }: { certificate: Certificate; onClose: () => void }) {
	const { locale, t } = useLanguage();
	const ref = useRef<HTMLDialogElement>(null);
	const titleId = useId();
	const title = localized(certificate.title, locale);
	const url = getAssetUrl(certificate.pdf);

	useEffect(() => {
		const dialog = ref.current;
		if (dialog && !dialog.open) dialog.showModal();
	}, []);

	/** Se cierra el diálogo y él avisa con `onClose`: hasta que no está cerrado, el foco no puede volver. */
	const close = () => ref.current?.close();

	return (
		<dialog
			ref={ref}
			className="dialog w-[min(96vw,980px)]"
			aria-labelledby={titleId}
			onClose={onClose}
			onClick={(event) => {
				if (event.target === event.currentTarget) close();
			}}
		>
			<motion.div
				initial={{ opacity: 0, scale: 0.98, y: 8 }}
				animate={{ opacity: 1, scale: 1, y: 0 }}
				transition={{ duration: 0.22, ease: EASE_OUT }}
				className="flex max-h-[92vh] flex-col"
			>
				<header className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-4">
					<div className="min-w-0">
						<h3 id={titleId} className="font-medium">
							{title}
						</h3>
						<p className="label">{certificateData(certificate).join(' · ')}</p>
					</div>
					<div className="flex flex-wrap items-center gap-2">
						{certificate.credentialUrl ? (
							<a href={certificate.credentialUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-ghost">
								{t.certificates.credential}
							</a>
						) : null}
						<a href={url} target="_blank" rel="noreferrer" className="btn btn-sm btn-ghost">
							{t.certificates.openTab}
						</a>
						<a href={url} download={getDownloadFilename(certificate.pdf)} className="btn btn-sm btn-ghost">
							{t.certificates.download}
						</a>
						<button type="button" onClick={close} aria-label={t.common.close} className="icon-btn">
							<CloseIcon />
						</button>
					</div>
				</header>

				<iframe
					src={`${url}#toolbar=0&view=FitH`}
					title={`${t.certificates.preview}: ${title}`}
					className="h-[70vh] w-full bg-surface"
				/>
			</motion.div>
		</dialog>
	);
}
