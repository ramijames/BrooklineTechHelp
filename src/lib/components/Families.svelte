<script lang="ts">
	import Button from './Button.svelte';
	import Drawing from './Drawing.svelte';
	import Section from './Section.svelte';
	let { title, text, label }: { title: string; text: string; label: string } = $props();
</script>

<Section tone="ink" top={2} bottom={6}>
	<h2 class="display">{title}</h2>
	<div class="row">
		<div class="text">
			<p>{text}</p>
			<Button href="/parents">{label}</Button>
		</div>
		<div class="drawing"><Drawing name="two-phones" /></div>
	</div>
</Section>

<style>
	.row,
	.text {
		display: grid;
		gap: 2rem;
	}
	.text {
		justify-items: start;
		align-content: start;
		max-width: 38rem;
	}
	.drawing {
		width: 100%;
		max-width: 480px;
		margin-bottom: -2rem;
	}
	h2 {
		max-width: 8.6em;
	}
	@media (min-width: 68.75em) {
		.row {
			grid-template-columns: 1fr 1fr;
			gap: 3rem;
		}
		.drawing {
			max-width: none;
			width: 104%;
			margin-block: -4rem -5rem;
		}
	}
</style>
