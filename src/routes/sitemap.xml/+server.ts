import { getArticles } from '$lib/articles.server';
import { getContact } from '$lib/contact.server';
import { sitemap } from '$lib/seo';
import { NAV } from '$lib/site';

export const GET = () =>
	new Response(
		sitemap(getContact().siteUrl, [
			...['/', ...NAV.map((n) => n.href), '/terms', '/privacy'].map((path) => ({ path })),
			...getArticles().map((a) => ({ path: `/articles/${a.slug}`, lastmod: a.date }))
		]),
		{ headers: { 'content-type': 'application/xml' } }
	);
