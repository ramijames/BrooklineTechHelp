import { env } from '$env/dynamic/public';
import { getArticles } from '$lib/articles.server';
import { rss } from '$lib/seo';
import { makeContact } from '$lib/site';

export const GET = () =>
	new Response(rss(makeContact(env).siteUrl, getArticles()), { headers: { 'content-type': 'application/rss+xml' } });
