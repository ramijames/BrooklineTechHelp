import { groupArticles } from '$lib/articles';
import { getArticles } from '$lib/articles.server';
import { longDate } from '$lib/dates';

export const load = () => ({
	groups: groupArticles(getArticles()).map(({ type, articles }) => ({
		...type,
		items: articles.map((a) => ({
			icon: a.icon,
			title: a.title,
			href: `/articles/${a.slug}`,
			text: type.id === 'advisory' ? `${longDate(a.date)}. ${a.summary}` : a.summary
		}))
	}))
});
