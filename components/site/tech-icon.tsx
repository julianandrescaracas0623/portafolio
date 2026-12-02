import type { CSSProperties } from 'react';

import type { Term } from '@/lib/constants';
import { normalizeText, term } from '@/lib/i18n/utils';
import { getAssetUrl } from '@/lib/public-url';
import { iconColors, termIcons } from '@/lib/tech-icons';
import { cn } from '@/lib/utils';

/** Icono de una tecnología sin logotipo propio. */
const FALLBACK = 'code';

/**
 * Icono de una etiqueta, con el color de su marca. Siempre acompaña a su nombre, así que los
 * lectores de pantalla no lo leen. Si la etiqueta no tiene icono no muestra nada, salvo con
 * `required`: entonces usa el general.
 */
export function TechIcon({
	name,
	required = false,
	className = 'h-4 w-4',
}: {
	name: Term;
	required?: boolean;
	className?: string;
}) {
	const id = termIcons[normalizeText(term(name, 'es'))] ?? (required ? FALLBACK : null);
	if (!id) return null;

	const color = iconColors[id];
	return (
		<svg
			aria-hidden="true"
			className={cn('tech-icon shrink-0', className)}
			style={color ? ({ '--icon-dark': color[0], '--icon-light': color[1] } as CSSProperties) : undefined}
		>
			<use href={`${getAssetUrl('/icons/tech.svg')}#${id}`} />
		</svg>
	);
}
