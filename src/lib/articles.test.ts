import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { groupArticles, parseArticle } from './articles';

const guide = (over = '') => `---\ntitle: T\nsummary: S\ndate: 2026-01-02\ntype: guide\nicon: lock\n${over}---\n\nHello **you**\n`;

test('parses a guide', () => {
	const a = parseArticle('/src/content/articles/my-guide.md', guide());
	expect(a.slug).toBe('my-guide');
	expect(a.date).toBe('2026-01-02');
	expect(a.html).toContain('<strong>you</strong>');
});
test('names the file and the field when a field is missing', () => {
	expect(() => parseArticle('/x/bad.md', '---\ntitle: T\n---\n')).toThrow(/bad\.md.*summary/);
});
test('refuses a wrong type, a wrong date and an unknown icon', () => {
	expect(() => parseArticle('/x/a.md', guide().replace('type: guide', 'type: news'))).toThrow(/a\.md.*type/);
	expect(() => parseArticle('/x/a.md', guide().replace('2026-01-02', 'soon'))).toThrow(/a\.md.*date/);
	expect(() => parseArticle('/x/a.md', guide().replace('2026-01-02', '2026-02-31'))).toThrow(/a\.md.*date/);
	expect(() => parseArticle('/x/a.md', guide().replace('icon: lock', 'icon: nothing'))).toThrow(/a\.md.*icon/);
});
test('refuses a file without front matter', () => {
	expect(() => parseArticle('/x/a.md', 'Hello')).toThrow(/a\.md/);
});
test('an advisory must have a source, signs and steps', () => {
	expect(() => parseArticle('/x/a.md', guide().replace('type: guide', 'type: advisory'))).toThrow(/a\.md.*source/);
});
test('groups are newest first and hide empty types', () => {
	const a = parseArticle('/x/a.md', guide());
	const b = { ...a, slug: 'b', date: '2026-05-01' };
	const g = groupArticles([a, b]);
	expect(g.map((x) => x.type.id)).toEqual(['guide']);
	expect(g[0].articles.map((x) => x.slug)).toEqual(['b', 'a']);
});
test('the fire inspector advisory is complete', () => {
	const p = 'src/content/articles/fire-inspector-scam.md';
	const a = parseArticle(p, readFileSync(p, 'utf8'));
	expect(a.title).toBe('Fire inspector scam');
	expect(a.date).toBe('2026-12-17');
	expect(a.signs?.length).toBe(5);
	expect(a.todo?.steps).toEqual(['Hang up.', 'Don’t pay.', 'Call the fire station. (617)\u00a0730-2272']);
	expect(a.source?.url).toBe('https://www.mspnews.org/post/psa-impersonation-of-fire-department-officials-to-facilitate-fraud');
});
test('names the file when the YAML is wrong', () => {
	expect(() => parseArticle('/x/colon.md', guide().replace('title: T', 'title: Scam: be careful'))).toThrow(/colon\.md/);
});
