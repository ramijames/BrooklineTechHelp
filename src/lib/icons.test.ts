import { expect, test } from 'bun:test';
import { ICONS } from './icons';
import { ALSO, SERVICES } from './services';

test('each service has an icon', () => {
	for (const s of [...SERVICES, ...ALSO]) expect(ICONS[s.icon]).toBeTruthy();
});
