export type Contact = {
	phone: string;
	/** Null while the number is not set, so that no broken link appears. */
	phoneHref: string | null;
	email: string;
	emailHref: string | null;
	siteUrl: string;
};

type PublicEnv = { PUBLIC_PHONE?: string; PUBLIC_EMAIL?: string; PUBLIC_SITE_URL?: string };

export function makeContact(env: PublicEnv): Contact {
	const digits = (env.PUBLIC_PHONE ?? '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
	const phoneOk = digits.length === 10;
	const email = (env.PUBLIC_EMAIL ?? '').trim();
	return {
		phone: phoneOk ? `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}` : '[phone]',
		phoneHref: phoneOk ? `tel:+1${digits}` : null,
		email: email || '[email]',
		emailHref: email ? `mailto:${email}` : null,
		siteUrl: (env.PUBLIC_SITE_URL ?? '').trim().replace(/\/+$/, '') || 'http://localhost:5275'
	};
}

export const NAME = 'Brookline Tech Help';

/** When we answer the phone. */
export const HOURS = 'Monday to Friday, 9 am to 6 pm';

export const NAV = [
	{ href: '/services', label: 'Services' },
	{ href: '/prices', label: 'Prices' },
	{ href: '/security', label: 'Security' },
	{ href: '/articles', label: 'Articles' },
	{ href: '/parents', label: 'Families' },
	{ href: '/contact', label: 'Contact' }
];
