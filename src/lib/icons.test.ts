import { expect, test } from 'bun:test';
import { ICONS } from './icons';
import { ALSO, DEVICES, SERVICES } from './services';

test('each service has an icon', () => {
	for (const s of [...SERVICES, ...ALSO, ...DEVICES]) expect(ICONS[s.icon]).toBeTruthy();
});
