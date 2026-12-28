import { marked } from 'marked';
import { parse } from 'yaml';
import { ICONS, type IconName } from './icons';

export const ARTICLE_TYPES = [
	{ id: 'advisory', title: 'Security advisories', intro: '' },
	{ id: 'guide', title: 'Guides', intro: 'Small things that you can do yourself, one step at a time.' }
] as const;

export type ArticleType = (typeof ARTICLE_TYPES)[number]['id'];
export type Row = { icon: IconName; title: string; text: string };

export type Article = {
	slug: string;
	title: string;
	summary: string;
	/** YYYY-MM-DD, kept as text so that a time zone cannot change the day. */
	date: string;
	type: ArticleType;
	icon: IconName;
	html: string;
	source?: { name: string; url: string };
	signs?: Row[];
	real?: { title: string; intro: string; items: Row[] };
	todo?: { text: string; noteTitle: string; steps: string[] };
};

const isText = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const isIcon = (v: unknown): v is IconName => typeof v === 'string' && Object.hasOwn(ICONS, v);
const isRows = (v: unknown): v is Row[] =>
	Array.isArray(v) && v.length > 0 && v.every((r) => isIcon(r?.icon) && isText(r?.title) && isText(r?.text));
const isDate = (v: unknown): v is string => {
	if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
	const d = new Date(`${v}T00:00:00Z`);
	return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(v);
};

/** Reads one article file. Throws an error that names the file and the field. */
export function parseArticle(path: string, raw: string): Article {
	const file = path.split('/').pop() ?? path;
	const need = (ok: boolean, field: string) => {
		if (!ok) throw new Error(`Article ${file}: the field "${field}" is missing or wrong.`);
	};
	const parts = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
	if (!parts) throw new Error(`Article ${file}: the block between the "---" lines is missing.`);

	// The core schema keeps dates as text.
	const f = (parse(parts[1], { schema: 'core' }) ?? {}) as Record<string, any>;
	need(isText(f.title), 'title');
	need(isText(f.summary), 'summary');
	need(isDate(f.date), 'date');
	need(ARTICLE_TYPES.some((t) => t.id === f.type), 'type');
	need(isIcon(f.icon), 'icon');
	if (f.source !== undefined || f.type === 'advisory') need(isText(f.source?.name) && /^https:\/\//.test(f.source?.url ?? ''), 'source');
	if (f.type === 'advisory') {
		need(isRows(f.signs), 'signs');
		need(isText(f.real?.title) && isText(f.real?.intro) && isRows(f.real?.items), 'real');
		need(isText(f.todo?.text) && isText(f.todo?.noteTitle) && Array.isArray(f.todo?.steps) && f.todo.steps.length > 0 && f.todo.steps.every(isText), 'todo');
	}
	return {
		slug: file.replace(/\.md$/, ''),
		title: f.title,
		summary: f.summary,
		date: f.date,
		type: f.type,
		icon: f.icon,
		html: marked.parse(parts[2].trim(), { async: false }),
		source: f.source,
		signs: f.signs,
		real: f.real,
		todo: f.todo
	};
}

/** Newest first, in the order of ARTICLE_TYPES. A type without articles is not in the result. */
export function groupArticles(list: Article[]) {
	return ARTICLE_TYPES.map((type) => ({
		type,
		articles: list.filter((a) => a.type === type.id).sort((a, b) => b.date.localeCompare(a.date))
	})).filter((g) => g.articles.length > 0);
}

/** 2026-12-17 becomes December 17, 2026. */
export const longDate = (date: string) =>
	new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
