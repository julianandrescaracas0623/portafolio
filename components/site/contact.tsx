'use client';

import { useEffect, useRef, useState } from 'react';

import { useLanguage } from '@/components/language-provider';
import { ArrowUpRight, CheckIcon, CopyIcon } from '@/components/site/icons';
import { Facts, Section } from '@/components/site/primitives';
import { copyText } from '@/lib/clipboard';
import { profile, siteConfig } from '@/lib/constants';
import { getAssetUrl } from '@/lib/public-url';

/** Nombre de usuario de un perfil: la última parte de su dirección. */
const userOf = (url: string) => url.split('/').filter(Boolean).at(-1) ?? url;

/**
 * Abre un correo nuevo en Gmail, con el destinatario y el asunto puestos. No se usa `mailto:`
 * porque no hace nada si el equipo no tiene una aplicación de correo.
 */
function gmailLink(subject: string) {
	const to = encodeURIComponent(profile.email);
	return `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${encodeURIComponent(subject)}`;
}

/** Contacto: el correo a todo el ancho, que se copia al pulsarlo, el botón para escribir y los demás enlaces. */
export function Contact() {
	const { t } = useLanguage();
	const [result, setResult] = useState<'copied' | 'failed' | null>(null);
	const emailRef = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		if (!result) return;
		const id = window.setTimeout(() => setResult(null), 2500);
		return () => window.clearTimeout(id);
	}, [result]);

	async function copyEmail() {
		const copied = await copyText(profile.email);
		setResult(copied ? 'copied' : 'failed');
		// Si no se pudo, queda seleccionado para copiarlo a mano.
		if (!copied && emailRef.current) window.getSelection()?.selectAllChildren(emailRef.current);
	}

	const external = (href: string, label: string) => (
		<a href={href} target="_blank" rel="noreferrer" className="link">
			{label}
			<span className="sr-only"> {t.common.newTab}</span>
		</a>
	);

	return (
		<Section id="contacto" title={t.contact.title} lead={t.contact.subtitle}>
			<div className="email-box">
				<button
					type="button"
					onClick={copyEmail}
					aria-label={`${t.common.copyEmail}: ${profile.email}`}
					className="email block whitespace-nowrap transition-colors hover:text-accent"
				>
					<span ref={emailRef} className="select-text">
						{profile.email}
					</span>
				</button>
			</div>

			<div className="mt-8 flex flex-wrap gap-3">
				<a href={gmailLink(t.contact.subject)} target="_blank" rel="noreferrer" className="btn btn-solid">
					{t.contact.write}
					<ArrowUpRight />
					<span className="sr-only">{t.common.newTab}</span>
				</a>
				<button type="button" onClick={copyEmail} className="btn btn-ghost">
					{result === 'copied' ? <CheckIcon /> : <CopyIcon />}
					<span role="status">
						{result === 'copied' ? t.common.copied : result === 'failed' ? t.common.copyFailed : t.common.copyEmail}
					</span>
				</button>
			</div>

			<div className="mt-12 lg:mt-16">
				<Facts
					items={[
						{ label: 'LinkedIn', value: external(siteConfig.links.linkedin, userOf(siteConfig.links.linkedin)) },
						{ label: 'GitHub', value: external(siteConfig.links.github, userOf(siteConfig.links.github)) },
						{ label: 'WhatsApp', value: external(siteConfig.links.whatsapp, profile.phoneLabel) },
						{
							label: t.common.cv,
							value: (
								<a href={getAssetUrl(profile.cv)} download className="link">
									{t.common.downloadCv}
								</a>
							),
						},
					]}
				/>
			</div>
		</Section>
	);
}
