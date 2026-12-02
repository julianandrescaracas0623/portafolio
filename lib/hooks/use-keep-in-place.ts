'use client';

import { useCallback, useLayoutEffect, useRef } from 'react';

/**
 * Al abrir una opción se cierra la anterior, y si estaba más arriba la página sube y la opción
 * pulsada se escapa de la vista. La función devuelta se llama con el botón pulsado, antes de
 * cambiar el estado: tras el siguiente render, el botón sigue en el mismo punto de la pantalla.
 */
export function useKeepInPlace(): (element: HTMLElement) => void {
	const target = useRef<{ element: HTMLElement; top: number } | null>(null);

	useLayoutEffect(() => {
		if (!target.current) return;
		const { element, top } = target.current;
		target.current = null;
		const moved = element.getBoundingClientRect().top - top;
		if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: 'instant' });
	});

	return useCallback((element: HTMLElement) => {
		target.current = { element, top: element.getBoundingClientRect().top };
	}, []);
}
