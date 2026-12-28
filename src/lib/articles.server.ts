import { parseArticle, type Article } from './articles';

const files = import.meta.glob<string>('/src/content/articles/*.md', { query: '?raw', import: 'default', eager: true });
const articles = Object.entries(files).map(([path, raw]) => parseArticle(path, raw));

export const getArticles = (): Article[] => articles;
