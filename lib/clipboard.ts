/** Copia un texto y dice si se pudo. Si el navegador no da permiso, prueba con un campo oculto. */
export async function copyText(text: string): Promise<boolean> {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		const focused = document.activeElement as HTMLElement | null;
		const field = document.createElement('textarea');
		field.value = text;
		field.style.cssText = 'position:fixed;top:0;opacity:0';
		// Con un diálogo abierto, lo que queda fuera de él no puede recibir el foco.
		(document.querySelector('dialog[open]') ?? document.body).append(field);
		field.select();
		try {
			return document.execCommand('copy');
		} catch {
			return false;
		} finally {
			field.remove();
			focused?.focus({ preventScroll: true });
		}
	}
}
