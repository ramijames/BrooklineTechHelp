<script lang="ts">
	import { untrack } from 'svelte';
	import type { IconName } from '$lib/icons';
	import { EASE, lessMotion, rise } from '$lib/motion';
	import Icon from './Icon.svelte';
	type Props = { title: string; icon: IconName; text: string; points: string[] };
	let { title, icon, text, points }: Props = $props();

	let details: HTMLDetailsElement;
	let more: HTMLElement;
	let picture: HTMLElement;
	/** The one value that says where the row is. The browser attribute "open" is set in all states except "closed". */
	type Phase = 'closed' | 'opening' | 'open' | 'closing';
	let phase = $state<Phase>('closed');
	let running: Animation | undefined;

	// Without JavaScript, or with less motion, the browser opens and closes the row by itself.
	function toggle(e: MouseEvent) {
		if (lessMotion()) return;
		e.preventDefault();
		const opens = phase === 'closed' || phase === 'closing';
		const from = details.open ? more.offsetHeight : 0;
		running?.cancel();
		phase = opens ? 'opening' : 'closing';
		if (opens) details.open = true;
		const to = opens ? more.scrollHeight : 0;
		running = more.animate([{ height: `${from}px` }, { height: `${to}px` }], { duration: opens ? 450 : 300, easing: EASE });
		running.onfinish = () => {
			phase = opens ? 'open' : 'closed';
			details.open = opens;
		};
		if (!opens) return;
		more.querySelectorAll('.part').forEach((el, i) => rise(el, { from: 16, duration: 400, delay: 80 + i * 70 }));
		picture.animate([{ rotate: '0deg' }, { rotate: '-9deg' }, { rotate: '7deg' }, { rotate: '-3deg' }, { rotate: '0deg' }], { duration: 600, easing: 'ease-in-out' });
	}

	// A visitor can open the row before the script runs.
	$effect(() => {
		if (details.open) untrack(follow);
	});

	// The browser can also change the row, for example when a search on the page finds its text.
	function follow() {
		if (phase === 'open' || phase === 'closed') phase = details.open ? 'open' : 'closed';
	}
</script>

<details bind:this={details} ontoggle={follow}>
	<summary onclick={toggle}>
		<h2 class="heading">{title}</h2>
		<span class="picture" bind:this={picture}><Icon name={icon} size="device" /></span>
		<span class={['plus', (phase === 'opening' || phase === 'open') && 'minus']} aria-hidden="true"></span>
	</summary>
	<div class="more" bind:this={more}>
		<div class="inner">
			<p class="part">{text}</p>
			<ul>
				{#each points as p (p)}<li class="part strong"><Icon name="check" /><span>{p}</span></li>{/each}
			</ul>
		</div>
	</div>
</details>

<style>
	summary {
		display: flex;
		align-items: center;
		gap: clamp(8px, 4vw - 5px, 44px);
		padding-block: clamp(12px, 9px + 0.762vw, 20px);
		cursor: pointer;
		list-style: none;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	h2 {
		margin-right: auto;
	}
	/* The row in use is in full color. The others are lighter. */
	summary {
		opacity: 0.8;
	}
	details[open] > summary,
	summary:focus-visible {
		opacity: 1;
	}
	@media (hover: hover) {
		summary:hover {
			opacity: 1;
		}
	}
	.picture {
		flex: none;
	}
	.plus {
		--size: clamp(20px, 15px + 1.3vw, 36px);
		position: relative;
		flex: none;
		width: var(--size);
		height: var(--size);
	}
	@media print {
		summary {
			opacity: 1;
		}
	}
	.plus::before,
	.plus::after {
		content: '';
		position: absolute;
		inset: calc(50% - 2px) 0 auto;
		height: 4px;
		background: var(--fg);
	}
	.plus::after {
		rotate: 90deg;
	}
	details[open] .minus::after {
		rotate: 0deg;
	}
	.more {
		overflow: hidden;
	}
	.inner {
		display: grid;
		gap: 1.5rem 4rem;
		padding-block: 0.5rem clamp(2rem, 1.5rem + 2vw, 3.5rem);
	}
	ul {
		display: grid;
		gap: 12px;
	}
	li {
		display: flex;
		gap: 12px;
	}
	/* The middle of the check is the middle of the first line. */
	li :global(.icon) {
		margin-top: calc((1.4em - var(--size)) / 2);
	}
	@media (max-width: 359px) {
		.picture :global(.icon) {
			--size: 44px;
		}
	}
	@media (min-width: 68.75em) {
		.inner {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		summary {
			transition: opacity 0.18s ease-out;
		}
		.plus::after {
			transition: rotate 0.35s ease-out;
		}
	}
</style>
