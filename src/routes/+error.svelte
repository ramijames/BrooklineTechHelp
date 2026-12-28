<script lang="ts">
	import { page } from '$app/state';
	import Button from '$lib/components/Button.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Section from '$lib/components/Section.svelte';
	import TearStrips from '$lib/components/TearStrips.svelte';
	import { makeContact } from '$lib/site';
	const contact = $derived(page.data.contact ?? makeContact({}));
	const lost = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{lost ? 'We can’t find this page' : 'Something is wrong on our side'} · Brookline Tech Help</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<Hero {contact} drawing="unplugged-plug" desktop={[898, 259, 464]} start={[263, 261]}>
	{#snippet title()}
		{#if lost}We can’t <br />find this <br />page{:else}Something <br />is wrong on <br />our side{/if}
	{/snippet}
	{#snippet text()}
		{#if lost}
			<p>You did nothing wrong. The page has moved, or there is a small mistake in the address.</p>
		{:else}
			<p>You did nothing wrong. Try again in a few minutes, or call us at {contact.phone}.</p>
		{/if}
	{/snippet}
	{#snippet actions()}
		<Button href="/">Go to the home page</Button>
		<Button href={contact.phoneHref} kind="second">Call {contact.phone}</Button>
	{/snippet}
</Hero>
<TearStrips {contact} />
<Section tone="ink" flat bottom={8}></Section>
