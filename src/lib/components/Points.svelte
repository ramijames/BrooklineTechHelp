<script lang="ts">
	import type { IconName } from '$lib/icons';
	import Icon from './Icon.svelte';
	import TornLine from './TornLine.svelte';
	/** Small icon, strong text, and an optional line of text. */
	let { items }: { items: { icon: IconName; title: string; text?: string }[] } = $props();
</script>

<ul>
	{#each items as item (item.title)}
		<li>
			<TornLine />
			<div class="row">
				<Icon name={item.icon} />
				<div>
					<p class="strong">{item.title}</p>
					{#if item.text}<p>{item.text}</p>{/if}
				</div>
			</div>
		</li>
	{/each}
</ul>

<style>
	.row {
		display: flex;
		gap: 16px;
		align-items: start;
		padding-block: clamp(12px, 11px + 0.4vw, 16px);
	}
	/* The middle of the icon is the middle of the first line. */
	.row :global(.icon) {
		margin-top: calc((1.4em - var(--size)) / 2);
	}
</style>
