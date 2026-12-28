export type Review = { name: string; date: string; text: string };

/**
 * Real reviews of Rami's work. The names are not the real names, so each page that shows a review also shows NAMES_CHANGED.
 * The words are the words of the clients. "…" marks a cut. Only spelling mistakes are corrected.
 */
export const REVIEWS: Record<'ellen' | 'carol' | 'george' | 'walter' | 'peter', Review> = {
	ellen: {
		name: 'Ellen M.',
		date: 'December 2020',
		text: 'He is extremely knowledgeable, thorough, friendly and patient! … He was able to help me when no one else could.'
	},
	carol: {
		name: 'Carol B.',
		date: 'October 2026',
		text: 'Rami was fast to answer and helped me with my laptop. He cleaned malware (5312) WOW. … I recommend him.'
	},
	george: {
		name: 'George T.',
		date: 'November 2026',
		text: 'He also helped … back up my data, fix my printer and PDF. He is fast, knowledgeable and very friendly.'
	},
	walter: {
		name: 'Walter H.',
		date: 'October 2026',
		text: 'He cleaned my computer and had many suggestions. He is patient, knowledgeable and friendly. I will use him again.'
	},
	peter: {
		name: 'Peter D.',
		date: 'October 2026',
		text: 'I was struggling with an issue with my computer and he tried his best to help me fix it and seemed to actually care about getting my computer running.'
	}
};

export const NAMES_CHANGED = 'These reviews are real. We changed the names for privacy.';
