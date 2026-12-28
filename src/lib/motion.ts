/** The movement that all parts of the site share. */
export const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

export const lessMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Fades an element in while it rises to its place. */
export const rise = (el: Element, { from, duration, delay }: { from: number; duration: number; delay: number }) =>
	el.animate(
		[
			{ opacity: 0, translate: `0 ${from}px` },
			{ opacity: 1, translate: '0 0' }
		],
		{ duration, delay, easing: EASE, fill: 'backwards' }
	);
