<script lang="ts">
	import type { IconName } from '$lib/icons';
	import Icon from './Icon.svelte';
	type Props = { title: string; icon: IconName; text: string; points: string[] };
	let { title, icon, text, points }: Props = $props();

	let details: HTMLDetailsElement;
	let more: HTMLElement;
	let picture: HTMLElement;
	let open = $state(false);
	let running: Animation | undefined;

	const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

	// Without JavaScript, the browser opens and closes the row by itself.
	function toggle(e: MouseEvent) {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		e.preventDefault();
		const from = details.open ? more.offsetHeight : 0;
		running?.cancel();
		open = !open;
		if (open) details.open = true;
		const to = open ? more.scrollHeight : 0;
		running = more.animate([{ height: `${from}px` }, { height: `${to}px` }], { duration: open ? 450 : 300, easing: EASE });
		running.onfinish = () => {
			running = undefined;
			if (!open) details.open = false;
		};
		if (!open) return;
		more.querySelectorAll('.part').forEach((el, i) =>
			el.animate(
				[
					{ opacity: 0, translate: '0 16px' },
					{ opacity: 1, translate: '0 0' }
				],
				{ duration: 400, delay: 80 + i * 70, easing: EASE, fill: 'backwards' }
			)
		);
		picture.animate([{ rotate: '0deg' }, { rotate: '-9deg' }, { rotate: '7deg' }, { rotate: '-3deg' }, { rotate: '0deg' }], { duration: 600, easing: 'ease-in-out' });
	}
</script>

<details bind:this={details} ontoggle={() => !running && (open = details.open)}>
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<summary onclick={toggle}>
		<h2 class="big">{title}</h2>
		<span class="picture" bind:this={picture}><Icon name={icon} size="device" /></span>
		<span class={['plus', open && 'minus']} aria-hidden="true"></span>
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
	summary:hover h2 {
		text-decoration: underline;
		text-decoration-thickness: 0.05em;
		text-underline-offset: 0.1em;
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
		.plus::after {
			transition: rotate 0.35s ease-out;
		}
	}
</style>
