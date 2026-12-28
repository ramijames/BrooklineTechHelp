<script lang="ts">
	import type { Snippet } from 'svelte';
	type Props = {
		tone?: 'shell' | 'ink';
		/** Ripped edges. 1 to 4 fit the top, 5 to 8 fit the bottom. */
		top?: 1 | 2 | 3 | 4 | null;
		bottom?: 5 | 6 | 7 | 8 | null;
		/** Less space above: the section continues the one before it. */
		joined?: boolean;
		/** Only the ripped edge, with no content. */
		flat?: boolean;
		children?: Snippet;
	};
	let { tone = 'shell', top = null, bottom = null, joined = false, flat = false, children }: Props = $props();
</script>

<section class={[tone, joined && 'joined', flat && 'flat']}>
	{#if top}<img class="edge top" src="/paper/edge-{top}.svg" alt="" />{/if}
	{#if bottom}<img class="edge bottom" src="/paper/edge-{bottom}.svg" alt="" />{/if}
	<div class="wrap stack">{@render children?.()}</div>
</section>

<style>
	section {
		position: relative;
		isolation: isolate;
		padding-block: var(--space);
	}
	.ink {
		padding-block: var(--space-ink);
	}
	.joined {
		padding-top: 0;
	}
	.ink.joined {
		padding-top: clamp(3rem, 2.94rem + 2.286vw, 5rem);
	}
	.flat {
		padding: var(--edge) 0 0;
	}
	.edge {
		position: absolute;
		inset-inline: 0;
		width: 100%;
		height: var(--edge);
		pointer-events: none;
	}
	.top {
		top: -1px;
	}
	.bottom {
		bottom: -1px;
	}
	.stack {
		/* No z-index here: it stops the blend of the photo with the background. */
		position: relative;
	}
</style>
