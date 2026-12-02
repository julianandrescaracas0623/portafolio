'use client';

import dynamic from 'next/dynamic';
import { useRef, useState } from 'react';

import { useLanguage } from '@/components/language-provider';
import { MediaFrame } from '@/components/site/project-cover';
import type { ProjectMedia } from '@/lib/constants';
import { localized } from '@/lib/i18n/utils';
import { getAssetUrl } from '@/lib/public-url';
import { cn } from '@/lib/utils';

const Lightbox = dynamic(() => import('@/components/site/lightbox').then((m) => m.Lightbox), { ssr: false });

/**
 * Capturas y videos de un proyecto: una pieza grande y, si hay más de una, sus miniaturas. La
 * imagen grande se amplía en un visor. Los videos no se reproducen solos.
 */
export function ProjectGallery({ items }: { items: ProjectMedia[] }) {
	const { locale, t } = useLanguage();
	const [index, setIndex] = useState(0);
	const [open, setOpen] = useState(false);
	const trigger = useRef<HTMLButtonElement>(null);

	const current = items[index];
	const multiple = items.length > 1;
	const alt = localized(current.alt, locale);
	/** El visor recorre solo las imágenes. */
	const images = items.filter((item) => item.type === 'image');

	return (
		<div>
			<figure className="m-0">
				{current.type === 'video' ? (
					<video
						key={current.src}
						src={getAssetUrl(current.src)}
						poster={current.poster ? getAssetUrl(current.poster) : undefined}
						controls
						playsInline
						preload="metadata"
						width={current.width}
						height={current.height}
						aria-label={alt}
						className="frame swap block h-auto w-full"
					/>
				) : (
					<button
						ref={trigger}
						type="button"
						aria-label={`${t.lightbox.open}: ${alt}`}
						onClick={() => setOpen(true)}
						className="block w-full cursor-zoom-in rounded-sm"
					>
						<MediaFrame key={current.src} media={current} priority={index === 0} className="swap w-full" />
					</button>
				)}
				<figcaption className="label mt-4 flex items-baseline justify-between gap-6" aria-live="polite">
					<span>{current.caption ? localized(current.caption, locale) : null}</span>
					{multiple ? (
						<span className="shrink-0 tabular-nums">
							{index + 1} / {items.length}
						</span>
					) : null}
				</figcaption>
			</figure>

			{multiple ? (
				<ul role="list" className="m-0 mt-5 grid list-none grid-cols-3 gap-3 p-0 sm:grid-cols-4 xl:grid-cols-6">
					{items.map((item, i) => (
						<li key={item.src}>
							<button
								type="button"
								aria-pressed={i === index}
								aria-label={`${i + 1} / ${items.length}: ${localized(item.caption ?? item.alt, locale)}`}
								onClick={() => setIndex(i)}
								className="group block w-full rounded-sm"
							>
								<MediaFrame
									media={item}
									decorative
									className={cn(
										'w-full transition-colors',
										i === index ? 'border-accent' : 'opacity-60 group-hover:opacity-100',
									)}
								/>
							</button>
						</li>
					))}
				</ul>
			) : null}

			{open ? (
				<Lightbox
					items={images}
					index={Math.max(0, images.indexOf(current))}
					onIndexChange={(next) => setIndex(items.indexOf(images[next]))}
					onClose={() => {
						setOpen(false);
						trigger.current?.focus();
					}}
				/>
			) : null}
		</div>
	);
}
