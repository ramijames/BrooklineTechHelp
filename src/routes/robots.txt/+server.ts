import { env } from '$env/dynamic/public';
import { makeContact } from '$lib/site';

export const GET = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${makeContact(env).siteUrl}/sitemap.xml\n`);
