'use client';

import { useEffect, useState } from 'react';

/** `true` si la pantalla cumple la consulta. En el HTML estático y hasta montar vale `false`. */
export function useMediaQuery(query: string): boolean {
	const [matches, setMatches] = useState(false);

	useEffect(() => {
		const media = window.matchMedia(query);
		const update = () => setMatches(media.matches);
		update();
		media.addEventListener('change', update);
		return () => media.removeEventListener('change', update);
	}, [query]);

	return matches;
}
