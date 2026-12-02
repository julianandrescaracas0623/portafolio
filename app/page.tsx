import { About } from '@/components/site/about';
import { Contact } from '@/components/site/contact';
import { Education } from '@/components/site/education';
import { Experience } from '@/components/site/experience';
import { Hero } from '@/components/site/hero';
import { Projects } from '@/components/site/projects';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { Skills } from '@/components/site/skills';

/**
 * Portada. Las pruebas van primero: tras el inicio, los casos de estudio; después quién los
 * hizo, el recorrido, las habilidades, la formación y el contacto.
 */
export default function HomePage() {
	return (
		<>
			<SiteHeader />
			<div className="shell">
				<main id="contenido">
					<Hero />
					<Projects />
					<About />
					<Experience />
					<Skills />
					<Education />
					<Contact />
				</main>
				<SiteFooter />
			</div>
		</>
	);
}
