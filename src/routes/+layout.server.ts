import { getContact } from '$lib/contact.server';

export const load = ({ setHeaders }) => {
	// Netlify keeps each page until the next deploy, so visitors do not wait for the server.
	setHeaders({ 'netlify-cdn-cache-control': 'public, durable, max-age=31536000' });
	return { contact: getContact() };
};
