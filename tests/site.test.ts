import { afterAll, beforeAll, expect, test } from 'bun:test';
import { NAMES_CHANGED } from '../src/lib/reviews';
import { SERVICES } from '../src/lib/services';
import { HOURS } from '../src/lib/site';
import { startSite } from './server';

let site: Awaited<ReturnType<typeof startSite>>;
beforeAll(async () => {
	site = await startSite();
}, 20_000);
afterAll(() => site?.stop());

test('each page has the menu, the number and the footer in the HTML', async () => {
	const { html, status } = await site.get('/');
	expect(status).toBe(200);
	expect(html).toContain('href="tel:+15083607982"');
	expect(html).toContain('Let’s talk');
	for (const h of ['/services', '/prices', '/security', '/articles', '/parents', '/contact', '/terms', '/privacy'])
		expect(html).toContain(`href="${h}"`);
});
test('only one strip is a link', async () => {
	const { html } = await site.get('/');
	expect(html.match(/<a[^>]*class="[^"]*strip/g)?.length).toBe(1);
});
test('no broken links when the contact details are not set', async () => {
	const empty = await startSite({ PUBLIC_PHONE: '', PUBLIC_EMAIL: '' });
	try {
		const { html } = await empty.get('/');
		expect(html).toContain('[phone]');
		expect(html).not.toMatch(/href="(tel:|mailto:|null|undefined|")/);
	} finally {
		empty.stop();
	}
});

const pages: [string, string, string[]][] = [
	['/', 'Computer help in your home', ['$75 an hour', 'Fully insured', 'Happy to help!', 'Have annoying tech? We can help.']],
	['/services', 'Help with your devices', ['Tablets', 'Even fax', 'Online forms']],
	['/prices', '$75 an hour', ['$37.50', '$112.50', 'You pay for the first hour only.', 'By card, check or cash.']],
	['/contact', 'Let’s talk', ['Brookline, Massachusetts', 'mailto:support@brooklinetechhelp.com']],
	['/parents', 'Computer help for your parents', ['And my screen looks different today.', 'Yes! Talk to you at 7.', 'What families ask us']],
	['/security', 'Your security comes first', ['We never ask for gift cards', 'Print this note', 'Hang up.', 'ReportFraud.ftc.gov']],
	['/terms', 'Terms and conditions', ['The short version', '9. Law and changes to these terms']],
	['/privacy', 'Privacy policy', ['The short version', 'We don’t sell your information']]
];
const plain = (s: string) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
for (const [path, h1, texts] of pages)
	test(path, async () => {
		const { html, status } = await site.get(path);
		expect(status).toBe(200);
		const heads = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => plain(m[1]));
		expect(heads).toEqual([h1]);
		for (const t of texts) expect(html + plain(html)).toContain(t);
		expect(html).toContain(`<link rel="canonical" href="https://brooklinetechhelp.com${path}"`);
		expect(html).toMatch(/<meta name="description" content="[^"]{50,160}"/);
		expect(html).not.toMatch(/<form|<script[^>]+src="http/);
	});
test('chat text is visible without JavaScript', async () => {
	const { html } = await site.get('/parents');
	expect(html).not.toMatch(/class="[^"]*\b(hidden|is-waiting)\b/);
});
test('articles list and advisory', async () => {
	const list = await site.get('/articles');
	expect(list.html).toContain('href="/articles/fire-inspector-scam"');
	expect(list.html).not.toContain('Small things that you can do yourself');
	const { html } = await site.get('/articles/fire-inspector-scam');
	expect(html).toContain('"@type":"Article"');
	expect(html).toContain('We are not part of the police or the fire department.');
	expect(html).toContain('mspnews.org/post/psa-impersonation');
	expect(html).toContain('December 17, 2026');
	expect(html).toContain('Hang up.');
	expect(html).not.toContain('Ask for ID.');
});
test('an unknown address gives the friendly page', async () => {
	for (const p of ['/articles/nothing', '/nothing', '/dev/parts']) {
		const { status, html } = await site.get(p);
		expect(status).toBe(404);
		expect(html).toContain('You did nothing wrong.');
	}
});
test('search files', async () => {
	expect((await site.get('/sitemap.xml')).html).toContain('/articles/fire-inspector-scam');
	expect((await site.get('/robots.txt')).html).toContain('Sitemap: https://brooklinetechhelp.com/sitemap.xml');
	expect((await site.get('/rss.xml')).html).toContain('Fire inspector scam');
});

test('each device on the home page opens and has its text in the HTML', async () => {
	const { html } = await site.get('/');
	expect(html.match(/<details/g)?.length).toBe(7);
	expect(html).toContain('Move contacts and photos to a new phone');
	expect(html.replace(/<br[^>]*>/g, '')).toContain('Think you have malware on your computer?');
	expect(html).not.toContain('Until you can read it');
	const services = (await site.get('/services')).html;
	for (const s of SERVICES) for (const page of [html, services]) expect(page).toContain(`>${s.title}</h2>`);
});

test('reviews always say that the names are changed', async () => {
	for (const path of ['/', '/parents']) {
		const { html } = await site.get(path);
		expect(html).toContain('<blockquote');
		expect(html).toContain(NAMES_CHANGED);
	}
});
test('the opening hours are on the contact page and in the footer', async () => {
	expect((await site.get('/contact')).html.split(HOURS).length).toBeGreaterThan(2);
	expect((await site.get('/terms')).html).toContain(HOURS);
});
