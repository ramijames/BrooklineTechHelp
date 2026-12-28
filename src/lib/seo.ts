import type { Article } from './articles';
import { NAME } from './site';

const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** JSON for a script tag. "<" is escaped, so the text cannot close the tag. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');

export const sitemap = (siteUrl: string, items: { path: string; lastmod?: string }[]) =>
	`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items
		.map((i) => `<url><loc>${xml(siteUrl + i.path)}</loc>${i.lastmod ? `<lastmod>${i.lastmod}</lastmod>` : ''}</url>`)
		.join('\n')}\n</urlset>\n`;

export const rss = (siteUrl: string, articles: Article[]) =>
	`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${NAME}</title><link>${xml(siteUrl)}/articles</link><description>Short articles about scams, computers and phones.</description><language>en-us</language>\n${[...articles]
		.sort((a, b) => b.date.localeCompare(a.date))
		.map((a) => {
			const url = xml(`${siteUrl}/articles/${a.slug}`);
			const date = new Date(`${a.date}T12:00:00Z`).toUTCString();
			return `<item><title>${xml(a.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${date}</pubDate><description>${xml(a.summary)}</description></item>`;
		})
		.join('\n')}\n</channel></rss>\n`;
