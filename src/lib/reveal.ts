import { lessMotion, rise } from './motion';

/**
 * Moves the content in when it scrolls into view.
 * Only content below the screen waits. Without JavaScript, or with reduced motion, all content shows at once.
 */
const LEAF = '.paper, .chat, .photo, details, table';

/** Finds the parts that move one by one: the children of lists and of plain layout grids. */
function parts(el: Element): Element[] {
	const group = !el.matches(LEAF) && (/^(UL|OL|DL)$/.test(el.tagName) || (el.tagName === 'DIV' && getComputedStyle(el).display === 'grid'));
	return group ? [...el.children].flatMap(parts) : [el];
}

export function reveal(): () => void {
	if (lessMotion()) return () => {};
	const targets = [...document.querySelectorAll('main section:not(.hero) > .wrap > *, footer > *, .strips')]
		.flatMap((el) => (el.matches('.strips') ? [el] : parts(el)))
		// The strips also fall if their top is already on the first screen.
		.filter((el) => el.getBoundingClientRect().top > innerHeight * (el.matches('.strips') ? 0.6 : 1));
	const seen = new IntersectionObserver(
		(entries) => {
			let turn = 0;
			for (const { isIntersecting, target } of entries) {
				if (!isIntersecting) continue;
				seen.unobserve(target);
				target.classList.remove('is-below');
				// The paper strips have their own movement, in TearStrips.svelte.
				if (!target.matches('.strips')) rise(target, { from: 32, duration: 650, delay: Math.min(turn++, 6) * 80 });
			}
		},
		// The large top margin also shows the content that a fast scroll jumps over.
		{ threshold: 0.1, rootMargin: '100000px 0px 0px 0px' }
	);
	for (const el of targets) {
		el.classList.add('is-below');
		seen.observe(el);
	}
	return () => {
		seen.disconnect();
		for (const el of targets) el.classList.remove('is-below');
	};
}
