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

/** The paper strips fall down one after the other. */
function drop(strips: Element) {
	strips.querySelectorAll('.strip, .paper').forEach((el, i) =>
		el.animate([{ transform: 'rotateX(-80deg)' }, { transform: getComputedStyle(el).transform }], {
			duration: 700,
			delay: i * 40,
			easing: 'cubic-bezier(0.3, 1.3, 0.5, 1)',
			fill: 'backwards'
		})
	);
}

export function reveal(): () => void {
	if (lessMotion()) return () => {};
	const targets = [...document.querySelectorAll('main section:not(.hero) > .wrap > *, footer > *, .strips')]
		.flatMap((el) => (el.matches('.strips') ? [el] : parts(el)))
		.filter((el) => el.getBoundingClientRect().top > innerHeight);
	const seen = new IntersectionObserver(
		(entries) => {
			let turn = 0;
			for (const { isIntersecting, target } of entries) {
				if (!isIntersecting) continue;
				seen.unobserve(target);
				target.classList.remove('is-below');
				if (target.matches('.strips')) drop(target);
				else rise(target, { from: 32, duration: 650, delay: Math.min(turn++, 6) * 80 });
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
