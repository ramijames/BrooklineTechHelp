<script lang="ts">
	import TornLine from './TornLine.svelte';
	/** Questions and answers, or the numbered parts of a legal text. */
	let { rows }: { rows: { title: string; text: string }[] } = $props();
</script>

<ul>
	{#each rows as row (row.title)}
		<li>
			<TornLine />
			<div class="row">
				<h3 class="strong">{row.title}</h3>
				<p>{row.text}</p>
			</div>
		</li>
	{/each}
</ul>

<style>
	.row {
		display: grid;
		gap: 8px 64px;
		padding-block: 24px 28px;
		overflow-wrap: anywhere;
	}
	@media (min-width: 68.75em) {
		.row {
			grid-template-columns: 480px 1fr;
		}
	}
</style>
