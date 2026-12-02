'use client';

import { useLanguage } from '@/components/language-provider';
import type { Project, ProjectMedia } from '@/lib/constants';
import { localized } from '@/lib/i18n/utils';
import { getAssetUrl } from '@/lib/public-url';
import { cn } from '@/lib/utils';

type CoverProps = {
	/** `true` para la imagen que se ve al cargar la página: se descarga sin esperar. */
	priority?: boolean;
	/** `true` cuando el texto de al lado ya dice qué es: los lectores de pantalla la omiten. */
	decorative?: boolean;
	className?: string;
};

/**
 * Una captura, siempre en 16:9 y con el mismo marco. Una portada ya compuesta (`kind: 'cover'`)
 * llena el marco; una captura va recta y completa en una ventana, sobre el fondo azul. De un
 * video se muestra su póster.
 */
export function MediaFrame({
	media,
	priority = false,
	decorative = false,
	className,
}: CoverProps & { media: ProjectMedia }) {
	const { locale } = useLanguage();
	const src = media.type === 'image' ? media.src : media.poster;
	const composed = media.kind === 'cover';

	const picture = src ? (
		// eslint-disable-next-line @next/next/no-img-element -- export estático sin optimizador de imágenes
		<img
			src={getAssetUrl(src)}
			alt={decorative ? '' : localized(media.alt, locale)}
			width={media.width}
			height={media.height}
			loading={priority ? 'eager' : 'lazy'}
			decoding="async"
			draggable={false}
			className={cn('block w-full', composed ? 'h-full object-cover' : 'h-auto')}
		/>
	) : null;

	return (
		<span className={cn('frame cover block', className)} aria-hidden={decorative ? true : undefined}>
			{composed ? (
				picture
			) : (
				<span className="cover-stage">
					<span className="cover-window">
						<span aria-hidden="true" className="cover-bar">
							<span />
							<span />
							<span />
						</span>
						{picture}
					</span>
				</span>
			)}
		</span>
	);
}

/** Portada de un proyecto: su primera captura. */
export function ProjectCover({ project, ...props }: CoverProps & { project: Project }) {
	const media = project.media[0];
	return media ? <MediaFrame media={media} {...props} /> : null;
}
