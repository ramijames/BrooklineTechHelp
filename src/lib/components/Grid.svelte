<script lang="ts">
	import type { IconName } from '$lib/icons';
	import Icon from './Icon.svelte';
	/** Three columns: icon, strong title and text. */
	let { items }: { items: { icon: IconName; title: string; text: string }[] } = $props();
</script>

<ul>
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
	@media (min-width: 700px) {
		ul {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (min-width: 1100px) {
		ul {
			grid-template-columns: repeat(3, 1fr);
			row-gap: 64px;
		}
	}
</style>
