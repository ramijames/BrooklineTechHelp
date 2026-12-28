import { error } from '@sveltejs/kit';
import { getArticles } from '$lib/articles.server';

export const load = ({ params }) => {
	const article = getArticles().find((a) => a.slug === params.slug);
	if (!article) error(404, 'Not found');
	return { article };
};
