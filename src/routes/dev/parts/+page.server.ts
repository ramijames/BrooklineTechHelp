import { error } from '@sveltejs/kit';
import { dev } from '$app/environment';

/** A page to look at all parts. It exists only in development. */
export const load = () => {
	if (!dev) error(404, 'Not found');
};
