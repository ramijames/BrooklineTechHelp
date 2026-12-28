<script lang="ts">
	import type { Contact } from '$lib/site';
	import Paper from './Paper.svelte';
	import Section from './Section.svelte';
	import TornLine from './TornLine.svelte';
	type Props = { contact: Contact; title: string; text: string; noteTitle: string; steps: string[]; ask?: string };
	let { contact, title, text, noteTitle, steps, ask }: Props = $props();

	// The button needs JavaScript, so it appears only when JavaScript runs.
	let ready = $state(false);
	$effect(() => {
		ready = true;
	});
	const print = () => {
		document.body.classList.add('print-note');
		addEventListener('afterprint', () => document.body.classList.remove('print-note'), { once: true });
		window.print();
	};
</script>

<Section tone="ink" top={3} bottom={6}>
	<div class="columns">
		<div class="text">
			<h2 class="heading">{title}</h2>
			<p>{text}</p>
			{#if ready}<button type="button" onclick={print}>Print this note</button>{/if}
		</div>
		<Paper tilt={-3} note>
			<p class="strong">{noteTitle}</p>
			<TornLine />
			<ol>
				{#each steps as step, i (step)}
					<li><span>{i + 1}.</span> <span>{step}</span></li>
				{/each}
			</ol>
			<TornLine />
			<p class="strong">{#if ask}{ask}<br />{/if}<span class="phone">{contact.phone}</span></p>
		</Paper>
	</div>
</Section>

<style>
	.columns {
		display: grid;
		gap: 3rem 4rem;
	}
	.text {
		display: grid;
		gap: 1.5rem;
		justify-items: start;
		align-content: center;
	}
	button {
		padding: 16px 32px;
		border: 0;
		background: var(--fg);
		color: var(--bg);
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}
	button:focus-visible {
		outline: 6px solid var(--fg);
		outline-offset: 6px;
	}
	@media (hover: hover) {
		button:hover {
			outline: 6px solid var(--fg);
			outline-offset: 6px;
		}
	}
	li {
		display: flex;
		gap: 0.3em;
		padding-block: 0.15em;
		font-size: clamp(1.5rem, 1.35rem + 0.6vw, 1.9rem);
		font-weight: 800;
		line-height: 1.2;
	}
	@media print {
		li {
			font-size: 3.5rem;
		}
	}
	.phone {
		white-space: nowrap;
	}
	@media (min-width: 68.75em) {
		.columns {
			grid-template-columns: minmax(0, 451px) 1fr;
		}
	}
</style>
