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
	/* The text color is the page color, so the ring needs the other one. */
	.main:focus-visible {
		outline-color: var(--fg);
	}
	.main:hover {
		text-decoration: underline;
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
