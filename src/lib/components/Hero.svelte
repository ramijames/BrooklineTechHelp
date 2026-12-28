<script lang="ts">
	import type { Snippet } from 'svelte';
	import Drawing, { type DrawingName } from './Drawing.svelte';

	type Box = [x: number, y: number, width: number];
	type Props = {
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
		tone = 'shell', drawing, desktop = [898, 150, 464], mobile = [174, 50, 198],
		start = [263, 240], cable = false, bottom = null, title, extra, text, actions
	}: Props = $props();
</script>

<section
	class={['hero', tone, bottom && 'edged', cable && 'cabled']}
	style="--dx:{desktop[0]};--dy:{desktop[1]};--dw:{desktop[2]};--mx:{mobile[0]};--my:{mobile[1]};--mw:{mobile[2]};--ds:{start[0]};--ms:{start[1]}"
>
	<div class="stage">
		{#if cable}<div class="cable"><Drawing name="cable" lazy={false} /></div>{/if}
		{#if drawing}<div class="drawing"><Drawing name={drawing} lazy={false} /></div>{/if}
	</div>
	<div class="wrap content">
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
		/* The header takes this much from the top of the design. */
		--cut: 32;
		padding-bottom: var(--space);
	}
	.edged {
		padding-bottom: var(--space-ink);
	}
	.stage {
		position: absolute;
		inset: calc(var(--cut) * -1 * var(--m)) 0 0;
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
		margin-top: calc((var(--ms) - var(--cut)) * var(--m) + 3.81vw - 0.93rem);
		display: grid;
		gap: inherit;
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
	/* The mobile cable fits the usual phone widths only. */
	@media (max-width: 359px), (min-width: 440px) and (max-width: 68.74em) {
		.cable {
			display: none;
		}
	}
	/* A phone with very large text. The words get all the space. */
	@media (max-width: 19em) {
		.stage {
			display: none;
		}
		#content {
			margin-top: 2rem;
		}
	}
	@media (max-width: 68.74em) and (max-height: 700px) {
		.row {
			gap: 1rem;
		}
	}
	@media (min-width: 37.5em) {
		.actions {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
			gap: 1rem 2.5rem;
		}
	}
	@media (max-width: 68.74em) {
		h1 :global(br) {
			display: none;
		}
	}
	@media (min-width: 68.75em) {
		/* On a low screen the drawing and the headline get smaller, so that the call button is on the first screen. */
		.hero {
			--cut: 84;
			--u: calc(max(min(100vw, 1440px, (100svh - 196px) * 2.054), 820px) / 1440);
			padding-bottom: calc(120 * var(--u));
		}
		.edged {
			padding-bottom: var(--space-ink);
		}
		.stage {
			top: calc(var(--cut) * -1 * var(--u));
		}
		.drawing {
			right: calc((1440 - var(--dx) - var(--dw)) * var(--u));
			top: calc(var(--dy) * var(--u));
			width: calc(var(--dw) * var(--u));
		}
		/* This headline is lower and has two lines. */
		.cabled {
			--u: calc(max(min(100vw, 1440px, (100svh - 212px) * 2.36), 820px) / 1440);
		}
		/* The cable goes around the headline, so the drawing starts where the text starts. */
		.cabled .stage {
			width: calc(1440 * var(--u));
			margin-inline: 0;
			left: calc(max(var(--margin), 50% - 612px) - 108 * var(--u));
		}
		h1 {
			font-size: min(25.4px + 9.905vw, 168px, 176 * var(--u));
		}
		.content :global(.big) {
			font-size: min(0.6px + 11.62vw, 168px, 176 * var(--u));
		}
		.content {
			gap: calc(72 * var(--u));
		}
		#content {
			margin-top: calc((var(--ds) - var(--cut)) * var(--u));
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
