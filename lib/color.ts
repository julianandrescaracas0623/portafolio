/*
 * Cálculos de color, sin dependencias. Los usan el selector de color (`lib/accent.ts`) y
 * `scripts/build-icons.mjs`, que carga este archivo directamente con Node: por eso no importa nada.
 */

type Triple = [number, number, number];

const toLinear = (value: number) => {
	const channel = value / 255;
	return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
};

const toByte = (value: number) => {
	const channel = value <= 0.0031308 ? 12.92 * value : 1.055 * value ** (1 / 2.4) - 0.055;
	return Math.round(255 * Math.min(1, Math.max(0, channel)));
};

const linearRgb = (hex: string) => [1, 3, 5].map((i) => toLinear(parseInt(hex.slice(i, i + 2), 16))) as Triple;

/** OKLab: claridad (0 a 1) y dos ejes de tono. Cambiar la claridad no cambia el tono. */
function toLab(hex: string): Triple {
	const [r, g, b] = linearRgb(hex);
	const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
	const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
	const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
	return [
		0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
		1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
		0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
	];
}

function fromLab([lightness, a, b]: Triple): string {
	const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
	const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
	const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
	const channels = [
		4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
		-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
		-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
	];
	return `#${channels.map((value) => toByte(value).toString(16).padStart(2, '0')).join('')}`;
}

function luminance(hex: string): number {
	const [r, g, b] = linearRgb(hex);
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Contraste entre dos colores según WCAG: de 1 a 21. */
export function contrast(first: string, second: string): number {
	const [light, dark] = [luminance(first), luminance(second)].sort((x, y) => y - x);
	return (light + 0.05) / (dark + 0.05);
}

/**
 * El mismo tono, aclarado u oscurecido lo justo para llegar al contraste pedido. Cerca de los
 * extremos pierde saturación poco a poco, porque ahí los colores intensos no existen.
 */
export function fitContrast(hex: string, background: string, min: number, direction: 'lighten' | 'darken'): string {
	const step = direction === 'lighten' ? 0.005 : -0.005;
	let [lightness, a, b] = toLab(hex);
	while (lightness >= 0 && lightness <= 1) {
		const color = fromLab([lightness, a, b]);
		if (contrast(color, background) >= min) return color;
		lightness += step;
		if (lightness > 0.9 || lightness < 0.35) {
			a *= 0.985;
			b *= 0.985;
		}
	}
	return direction === 'lighten' ? '#ffffff' : '#000000';
}
