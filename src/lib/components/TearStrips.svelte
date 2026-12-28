<script lang="ts">
	import type { Contact } from '$lib/site';
	let { contact }: { contact: Contact } = $props();

	// The strips from the design. "show" is the smallest screen: m = all, t = tablet, d = desktop.
	type Strip = { kind: 'full' | 'half' | 'off'; show: 'm' | 't' | 'd'; r?: [number, number, number]; cut?: number };
	const strips: Strip[] = [
		{ kind: 'full', show: 'm', r: [14, 3, -0.3] },
		{ kind: 'full', show: 't', r: [18, -4, 0] },
		{ kind: 'full', show: 'd', r: [16, 5, 0.6] },
		{ kind: 'off', show: 'm', cut: 0 },
		{ kind: 'full', show: 'm', r: [26, -7, -1.5] },
		{ kind: 'full', show: 'd', r: [34, 6, 1] },
		{ kind: 'half', show: 'm', r: [24, -5, 1.5] },
		{ kind: 'off', show: 'm', cut: 1 },
		{ kind: 'off', show: 'd', cut: 2 },
		{ kind: 'full', show: 't', r: [30, 7, -1.5] },
		{ kind: 'full', show: 't', r: [36, -6, 1] },
		{ kind: 'full', show: 'd', r: [26, 5, -1] },
		{ kind: 'off', show: 't', cut: 3 },
		{ kind: 'full', show: 'd', r: [18, -5, 0.8] },
		{ kind: 'full', show: 'm', r: [13, 3, 0.3] }
	];
	const turn = (s: Strip) => (s.r ? `--rx:${s.r[0]}deg;--ry:${s.r[1]}deg;--rz:${s.r[2]}deg` : undefined);
</script>

{#snippet label()}
	<span>Call Rami to help<br />{contact.phone}</span>
{/snippet}

<div class="strips ink">
	{#each strips as s, i (i)}
		{#if s.kind === 'off'}
			<div class="off cut{s.cut} {s.show}" aria-hidden="true"></div>
		{:else if i === 0 && contact.phoneHref}
			<a class="strip full {s.show}" href={contact.phoneHref} style={turn(s)}>{@render label()}</a>
		{:else}
			<div class="paper {s.kind} {s.show}" style={turn(s)} aria-hidden="true">{@render label()}</div>
		{/if}
	{/each}
</div>

<style>
	.strips {
		display: flex;
		height: clamp(268px, 241px + 6.857vw, 340px);
		perspective: 1600px;
		overflow: hidden;
	}
	.strips > * {
		flex: 1 1 0;
		min-width: 0;
		background: var(--shell);
		color: var(--ink);
	}
	.strip,
	.paper {
		display: flex;
		justify-content: center;
		/* The tilted top edges start above the section, so that no gap shows. */
		--over: 24px;
		margin-top: calc(var(--over) * -1);
		height: calc(clamp(236px, 212px + 6.095vw, 300px) + var(--over));
		padding-top: calc(clamp(28px, 25px + 0.762vw, 36px) + var(--over));
		border-inline: 1px solid var(--ink);
		font-size: clamp(20px, 13.7px + 0.99vw, 28px);
		font-weight: 700;
		line-height: 1.3;
		text-decoration: none;
		transform-origin: top;
		transform: rotateX(var(--rx)) rotateY(var(--ry)) rotateZ(var(--rz));
	}
	span {
		writing-mode: vertical-rl;
		white-space: nowrap;
	}
	.strip:focus-visible {
		outline: none;
	}
	/* The top of the strip is above the section, so the ring starts lower. */
	.strip:focus-visible::after {
		content: '';
		position: absolute;
		inset: calc(var(--over) + 12px) 8px 8px;
		outline: 4px solid var(--ink);
	}
	.half {
		clip-path: polygon(0 0, 100% 0, 100% 60%, 89% 60.4%, 78% 56.2%, 67% 57%, 55% 52%, 44% 52.8%, 33% 46.6%, 22% 47.4%, 11% 42.5%, 0 43.3%);
	}
	.off {
		margin-top: -1px;
		height: 60px;
	}
	.cut0 {
		clip-path: polygon(0 0, 0 40%, 9% 42%, 18% 50%, 23% 44%, 32% 33%, 37% 51%, 45% 65%, 52% 43%, 62% 59%, 71% 58%, 83% 40%, 86% 27%, 93% 42%, 100% 47%, 100% 0);
	}
	.cut1 {
		clip-path: polygon(0 0, 0 33%, 3% 39%, 7% 27%, 12% 22%, 21% 42%, 29% 50%, 38% 44%, 53% 49%, 62% 36%, 65% 28%, 74% 48%, 92% 34%, 100% 47%, 100% 0);
	}
	.cut2 {
		clip-path: polygon(0 0, 0 26%, 9% 34%, 16% 43%, 20% 35%, 33% 55%, 44% 67%, 49% 60%, 62% 67%, 67% 50%, 77% 30%, 82% 25%, 97% 49%, 100% 36%, 100% 0);
	}
	.cut3 {
		clip-path: polygon(0 0, 0 25%, 8% 30%, 17% 59%, 26% 60%, 30% 47%, 45% 46%, 55% 32%, 63% 28%, 70% 36%, 88% 26%, 92% 51%, 100% 62%, 100% 0);
	}
	@media (max-width: 37.49em) {
		.strips > .t {
			display: none;
		}
	}
	@media (max-width: 68.74em) {
		.strips > .d {
			display: none;
		}
	}
	@media (min-width: 68.75em) {
		.strips {
			perspective: 2400px;
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		.strip,
		.paper {
			transition: transform 0.7s cubic-bezier(0.3, 1.3, 0.5, 1);
		}
		/* The strips fall down when they scroll into view. */
		.strips:global(.is-below) > :is(.strip, .paper) {
			transform: rotateX(-80deg);
			transition: none;
		}
		.strip:hover,
		.paper:hover {
			transform: rotateX(calc(var(--rx) - 6deg)) rotateY(var(--ry)) rotateZ(var(--rz));
		}
	}
</style>
