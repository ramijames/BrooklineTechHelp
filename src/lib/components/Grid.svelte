<script lang="ts">
	import type { IconName } from '$lib/icons';
	import Icon from './Icon.svelte';
	/** Three columns, or two: icon, strong title and text. */
	let { items, two = false }: { items: { icon: IconName; title: string; text: string }[]; two?: boolean } = $props();
</script>

<ul class={[two && 'pair']}>
	{#each items as item (item.title)}
		<li>
			<Icon name={item.icon} size="medium" />
			<h3 class="strong">{item.title}</h3>
			<p>{item.text}</p>
		</li>
	{/each}
</ul>

<style>
	ul {
		display: grid;
		gap: 40px 64px;
	}
	li {
		display: grid;
		gap: 12px;
		align-content: start;
	}
	@media (min-width: 43.75em) {
		ul {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (min-width: 68.75em) {
		ul {
			grid-template-columns: repeat(3, 1fr);
			row-gap: 64px;
		}
		.pair {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>
