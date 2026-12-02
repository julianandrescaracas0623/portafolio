'use client';

import Link from 'next/link';

import { useLanguage } from '@/components/language-provider';
import { ArrowLeft } from '@/components/site/icons';
import { Comment, PageHead } from '@/components/site/primitives';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';

export function NotFoundContent() {
	const { t } = useLanguage();

	return (
		<>
			<SiteHeader away />
			<div className="shell flex min-h-screen flex-col">
				<main id="contenido" className="flex flex-1 items-center">
					<div className="wrap py-16">
						<PageHead
							top={<Comment text="404" />}
							title={t.notFound.title}
							text={t.notFound.body}
							actions={
								<Link href="/" className="btn btn-solid">
									<ArrowLeft />
									{t.common.back}
								</Link>
							}
						/>
					</div>
				</main>
				<SiteFooter />
			</div>
		</>
	);
}
