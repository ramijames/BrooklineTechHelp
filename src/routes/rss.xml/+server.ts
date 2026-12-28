import { getArticles } from '$lib/articles.server';
import { getContact } from '$lib/contact.server';
import { rss } from '$lib/seo';

export const GET = () =>
	new Response(rss(getContact().siteUrl, getArticles()), { headers: { 'content-type': 'application/rss+xml' } });
