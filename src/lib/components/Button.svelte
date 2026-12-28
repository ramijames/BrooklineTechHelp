<script lang="ts">
	import type { Snippet } from 'svelte';
	/** Without an address, the text shows and there is no broken link. */
	let { href, kind = 'main', children }: { href: string | null; kind?: 'main' | 'second'; children: Snippet } = $props();
</script>

{#if href}
	<a class={kind} {href}>{@render children()}</a>
{:else}
	<span class={kind}>{@render children()}</span>
{/if}

<style>
	.main {
		display: inline-block;
		padding: 16px 32px;
		background: var(--fg);
		color: var(--bg);
		font-weight: 700;
		text-align: center;
		text-decoration: none;
	}
	.main:focus-visible {
		outline: 6px solid var(--fg);
		outline-offset: 6px;
	}
	/* Touch screens keep the hover state after a tap, so they do not get this ring. */
	@media (hover: hover) {
		.main:hover {
			outline: 6px solid var(--fg);
			outline-offset: 6px;
		}
	}
	.second {
		display: inline-flex;
		align-items: center;
		min-height: 56px;
		font-weight: 700;
		overflow-wrap: anywhere;
	}
	.second:hover {
		text-decoration-thickness: 0.14em;
	}
	@media (max-width: 37.49em) {
		.main {
			width: 100%;
			padding-inline: 16px;
		}
	}
</style>
