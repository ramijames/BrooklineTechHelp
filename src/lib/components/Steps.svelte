<script lang="ts">
	import type { IconName } from '$lib/icons';
	import Icon from './Icon.svelte';
	import TornLine from './TornLine.svelte';
	/** Large icon, heading, and an optional text at the side. */
	let { items }: { items: { icon: IconName; title: string; text?: string; href?: string }[] } = $props();
</script>

<ul>
	{#each items as item (item.title)}
		<li>
			<TornLine />
			<div class="row">
				<Icon name={item.icon} size="row" />
				<h3 class="heading">
					{#if item.href}<a href={item.href}>{item.title}</a>{:else}{item.title}{/if}
				</h3>
				{#if item.text}<p>{item.text}</p>{/if}
			</div>
		</li>
	{/each}
</ul>

<style>
	.row {
		display: grid;
		gap: 16px;
		padding-block: 24px 32px;
	}
	@media (min-width: 43.75em) {
		.row {
			grid-template-columns: auto 1fr;
			column-gap: 32px;
			align-items: center;
		}
		p {
			grid-column: 2;
		}
	}
	@media (min-width: 68.75em) {
		.row {
			grid-template-columns: 96px 580fr 452fr;
			column-gap: 48px;
			padding-block: 32px;
		}
		p {
			grid-column: 3;
		}
	}
</style>
