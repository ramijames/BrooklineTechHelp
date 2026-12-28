import { getContact } from '$lib/contact.server';

export const GET = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${getContact().siteUrl}/sitemap.xml\n`);
