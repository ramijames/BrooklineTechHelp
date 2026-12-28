import { expect, test } from 'bun:test';
import { jsonLd, rss, sitemap } from './seo';

test('a closing script tag cannot end the JSON-LD', () => {
	expect(jsonLd({ a: '</script>' })).not.toContain('</script>');
});
test('escapes XML', () => {
	expect(sitemap('https://x.com', [{ path: '/a&b' }])).toContain('<loc>https://x.com/a&amp;b</loc>');
	const a = { slug: 's', title: 'A & B', summary: '<b>', date: '2026-12-17', type: 'guide', icon: 'lock', html: '' } as const;
	const xml = rss('https://x.com', [a]);
	expect(xml).toContain('<title>A &amp; B</title>');
	expect(xml).toContain('<pubDate>Thu, 17 Dec 2026');
});
