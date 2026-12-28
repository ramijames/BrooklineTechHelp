import { makeContact } from '../src/lib/site';

/** The names of the public settings that are empty or not ready for launch. */
export function missingSettings(env: Record<string, string | undefined>): string[] {
	const c = makeContact(env);
	return [
		!c.phoneHref && 'PUBLIC_PHONE',
		!c.emailHref && 'PUBLIC_EMAIL',
		(!c.siteUrl.startsWith('https://') || c.siteUrl.includes('localhost')) && 'PUBLIC_SITE_URL'
	].filter((s) => s !== false);
}
