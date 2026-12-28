import { expect, test } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';

const names = ['mouse-and-laptop', 'cable', 'mouse-waving', 'phone-with-magnifier', 'laptop-with-bug', 'two-phones', 'printer-and-router', 'clock', 'smartphone', 'padlock', 'unplugged-plug'];
for (const n of names)
	for (const v of ['desktop', 'mobile'])
		test(`${n}-${v}`, () => {
			const s = readFileSync(`static/drawings/${n}-${v}.svg`, 'utf8');
			expect(s).toContain('viewBox');
			// The pages show these two smaller than the files (70% and 91%), so that their lines are also 6 px wide.
			const line = v === 'mobile' ? '4' : ({ 'mouse-and-laptop': '8.571', 'printer-and-router': '6.6' }[n] ?? '6');
			expect(s).toContain(`stroke-width="${line}"`);
			expect(s).not.toMatch(/<image|href="http/);
			expect(s).not.toMatch(/"(white|black|#fff|#ffffff|#000|#000000)"/i);
		});
test('eight ripped edges', () => {
	for (let i = 1; i <= 8; i++) expect(readFileSync(`static/paper/edge-${i}.svg`, 'utf8')).toContain('<path');
});
test('photo, tab icon and share image', () => {
	for (const f of ['static/photos/rami.webp', 'static/favicon.svg', 'static/og.png']) expect(existsSync(f)).toBe(true);
});
