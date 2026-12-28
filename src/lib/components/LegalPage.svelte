<script lang="ts">
	import type { Contact } from '$lib/site';
	import Hero from './Hero.svelte';
	import Points from './Points.svelte';
	import Rows from './Rows.svelte';
	import Section from './Section.svelte';
	type Props = { contact: Contact; title: string; updated: string; short: string[]; rows: { title: string; text: string }[] };
	let { contact, title, updated, short, rows }: Props = $props();
</script>

{#snippet heading()}<span class="legal">{title}</span>{/snippet}
<Hero {contact} start={[239, 143]} title={heading}>
	{#snippet text()}<p>Last updated {updated}</p>{/snippet}
</Hero>
<Section tone="ink" top={2} bottom={5}>
	<h2 class="heading">The short version</h2>
	<Points items={short.map((title) => ({ icon: 'check', title }))} />
</Section>
<Section>
	<Rows {rows} />
</Section>

<style>
	.legal {
		display: block;
		max-width: 7em;
	}
</style>
