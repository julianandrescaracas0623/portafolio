import type { Certificate } from '@/lib/constants';

/** Datos de un certificado: quién lo emite, de qué año es y cuántas horas duró, si se conocen. */
export function certificateData({ issuer, year, hours }: Certificate): string[] {
	const data = [issuer];
	if (year) data.push(year);
	if (hours) data.push(`${hours} h`);
	return data;
}
