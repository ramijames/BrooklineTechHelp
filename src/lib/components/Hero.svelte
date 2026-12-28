<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Contact } from '$lib/site';
	import Drawing, { type DrawingName } from './Drawing.svelte';
	import Header from './Header.svelte';

	type Box = [x: number, y: number, width: number];
	type Props = {
		contact: Contact;
		tone?: 'shell' | 'ink';
		drawing?: DrawingName;
		/** Place of the drawing in the 1440 px and 390 px designs. */
		desktop?: Box;
		mobile?: Box;
		/** Start of the headline, from the top, in the two designs. */
		start?: [desktop: number, mobile: number];
		cable?: boolean;
		bottom?: 5 | 6 | 7 | 8 | null;
		title: Snippet;
		extra?: Snippet;
		text?: Snippet;
		actions?: Snippet;
	};
	let {
		contact, tone = 'shell', drawing, desktop = [898, 150, 464], mobile = [174, 50, 198],
		start = [263, 240], cable = false, bottom = null, title, extra, text, actions
	}: Props = $props();
</script>

<section
	class={['hero', tone, bottom && 'edged']}
	style="--dx:{desktop[0]};--dy:{desktop[1]};--dw:{desktop[2]};--mx:{mobile[0]};--my:{mobile[1]};--mw:{mobile[2]};--ds:{start[0]};--ms:{start[1]}"
>
	<div class="stage">
		{#if cable}<div class="cable"><Drawing name="cable" lazy={false} /></div>{/if}
		{#if drawing}<div class="drawing"><Drawing name={drawing} lazy={false} /></div>{/if}
	</div>
	<div class="wrap content">
		<Header {contact} />
		<div id="content">
			<h1 class="display">{@render title()}</h1>
			{@render extra?.()}
		</div>
		{#if text || actions}
			<div class="row">
				{#if text}<div class="text">{@render text()}</div>{/if}
				{#if actions}<div class="actions">{@render actions()}</div>{/if}
			</div>
		{/if}
	</div>
	{#if bottom}<img class="edge" src="/paper/edge-{bottom}.svg" alt="" />{/if}
</section>

<style>
	.hero {
		--m: calc(min(100vw, 480px) / 390);
		position: relative;
		padding-block: 24px var(--space);
	}
	.edged {
		padding-bottom: var(--space-ink);
	}
	.stage {
		position: absolute;
		inset: 0;
		max-width: 1440px;
		margin-inline: auto;
		pointer-events: none;
	}
	.drawing,
	.cable {
		position: absolute;
	}
	.drawing {
		right: calc((390 - var(--mx) - var(--mw)) * var(--m));
		top: calc(var(--my) * var(--m));
		width: calc(var(--mw) * var(--m));
	}
	.cable {
		left: 0;
		top: 0;
		width: 100%;
	}
	.content {
		position: relative;
		display: grid;
		gap: clamp(2.5rem, 2.07rem + 3.81vw, 5.5rem);
	}
	#content {
		margin-top: calc(var(--ms) * var(--m) - 24px - 2.2rem - 2.5rem);
		display: grid;
		gap: clamp(1.5rem, 1rem + 1.5vw, 2.5rem);
	}
	.row,
	.actions {
		display: grid;
		gap: 1.5rem;
	}
	.row {
		gap: 2rem;
	}
	.actions {
		justify-items: start;
	}
	.edge {
		position: absolute;
		inset-inline: 0;
		bottom: -1px;
		width: 100%;
		height: var(--edge);
	}
	/* The mobile cable fits phones only. Tablets show no cable. */
	@media (min-width: 440px) and (max-width: 1099px) {
		.cable {
			display: none;
		}
	}
	@media (min-width: 600px) {
		.actions {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
			gap: 1rem 2.5rem;
		}
	}
	@media (max-width: 1099px) {
		h1 :global(br) {
			display: none;
		}
	}
	@media (min-width: 1100px) {
		.hero {
			padding-top: 40px;
			padding-bottom: calc(120 * var(--u));
		}
		.edged {
			padding-bottom: var(--space-ink);
		}
		.drawing {
			right: auto;
			left: calc(var(--dx) * var(--u));
			top: calc(var(--dy) * var(--u));
			width: calc(var(--dw) * var(--u));
		}
		.content {
			gap: calc(88 * var(--u));
		}
		#content {
			margin-top: calc((var(--ds) - 88) * var(--u) - 40px - 2.6rem);
		}
		.row {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 4rem;
		}
		.text {
			max-width: 45rem;
		}
		.actions {
			flex: none;
			flex-wrap: nowrap;
		}
	}
</style>
