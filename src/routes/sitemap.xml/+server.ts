import { env } from '$env/dynamic/public';
import { getArticles } from '$lib/articles.server';
import { sitemap } from '$lib/seo';
import { makeContact, NAV } from '$lib/site';

export const GET = () =>
	new Response(
		sitemap(makeContact(env).siteUrl, [
			...['/', ...NAV.map((n) => n.href), '/terms', '/privacy'].map((path) => ({ path })),
			...getArticles().map((a) => ({ path: `/articles/${a.slug}`, lastmod: a.date }))
		]),
		{ headers: { 'content-type': 'application/xml' } }
	);
