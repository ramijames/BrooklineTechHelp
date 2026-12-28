import { expect, test } from 'bun:test';
import { makeContact, NAV } from './site';

test('formats the phone number and its link', () => {
	const c = makeContact({ PUBLIC_PHONE: '5083607982', PUBLIC_EMAIL: 'support@brooklinetechhelp.com', PUBLIC_SITE_URL: 'https://brooklinetechhelp.com/' });
	expect(c.phone).toBe('(508) 360-7982');
	expect(c.phoneHref).toBe('tel:+15083607982');
	expect(c.emailHref).toBe('mailto:support@brooklinetechhelp.com');
	expect(c.siteUrl).toBe('https://brooklinetechhelp.com');
});
test('accepts a number that is already formatted', () => {
	expect(makeContact({ PUBLIC_PHONE: '+1 (508) 360-7982' }).phoneHref).toBe('tel:+15083607982');
});
test('shows a placeholder and no link when a value is empty', () => {
	const c = makeContact({ PUBLIC_PHONE: '', PUBLIC_EMAIL: ' ' });
	expect([c.phone, c.phoneHref, c.email, c.emailHref]).toEqual(['[phone]', null, '[email]', null]);
	expect(c.siteUrl).toBe('http://localhost:5275');
});
test('menu order', () => {
	expect(NAV.map((n) => n.label)).toEqual(['Services', 'Prices', 'Security', 'Articles', 'Families', 'Contact']);
});
