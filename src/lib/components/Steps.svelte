<script lang="ts">
	import type { IconName } from '$lib/icons';
	import Icon from './Icon.svelte';
	import TornLine from './TornLine.svelte';
	/** Large icon, heading, and an optional text at the side. */
	type Item = { icon: IconName; title: string; text?: string; href?: string; /** A first line above the text. */ first?: string; mail?: { address: string; href: string } };
	/** Use level 2 if the section has no headline of its own. */
	let { items, level = 3, even = false }: { items: Item[]; level?: 2 | 3; even?: boolean } = $props();
</script>

<ul>
	{#each items as item (item.title)}
		<li>
			<TornLine />
			<div class={['row', even && 'even']}>
				<Icon name={item.icon} size="row" />
				<svelte:element this={`h${level}`} class="heading">
					{#if item.href}<a href={item.href}>{item.title}</a>{:else}{item.title}{/if}
				</svelte:element>
				{#if item.text}
					<p>
						{#if item.mail}<a class="mail" href={item.mail.href}>{#each item.mail.address.split('@') as part, i (i)}{#if i}@<wbr />{/if}{part}{/each}</a><br />{:else if item.first}{item.first}<br />{/if}
						{item.text}
					</p>
				{/if}
			</div>
		</li>
	{/each}
</ul>

<style>
	.mail {
		display: inline-block;
		padding-block: 0.6em;
		overflow-wrap: anywhere;
	}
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
		.even {
			grid-template-columns: 96px 1fr 1fr;
		}
		p {
			grid-column: 3;
		}
	}
</style>
