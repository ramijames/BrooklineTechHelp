import { expect, test } from 'bun:test';
import { missingSettings } from '../scripts/settings';

const good = { PUBLIC_PHONE: '5083607982', PUBLIC_EMAIL: 'support@brooklinetechhelp.com', PUBLIC_SITE_URL: 'https://brooklinetechhelp.com' };

test('accepts complete settings', () => {
	expect(missingSettings(good)).toEqual([]);
});
test('names each setting that is empty or wrong', () => {
	expect(missingSettings({})).toEqual(['PUBLIC_PHONE', 'PUBLIC_EMAIL', 'PUBLIC_SITE_URL']);
	expect(missingSettings({ ...good, PUBLIC_PHONE: '360-7982' })).toEqual(['PUBLIC_PHONE']);
	expect(missingSettings({ ...good, PUBLIC_SITE_URL: 'http://localhost:5275' })).toEqual(['PUBLIC_SITE_URL']);
});
