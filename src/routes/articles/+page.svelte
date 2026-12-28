<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Section from '$lib/components/Section.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import Steps from '$lib/components/Steps.svelte';
	let { data } = $props();
	const contact = $derived(data.contact);
</script>

<Seo
	title="Articles about scams, computers and phones"
	description="Short articles about scams, computers and phones, in plain words, from Brookline Tech Help."
	path="/articles"
/>

<Hero drawing="phone-with-magnifier" desktop={[898, 148, 464]} start={[263, 251]}>
	{#snippet title()}What <br />you need <br />to know{/snippet}
	{#snippet text()}<p>Short articles about scams, computers and phones. We write them in plain words.</p>{/snippet}
	{#snippet actions()}
		<Button href={contact.phoneHref}>Call {contact.phone}</Button>
		<Button href={contact.emailHref} kind="second">Send an email</Button>
	{/snippet}
</Hero>

{#each data.groups as group (group.id)}
	{#if group.id === 'advisory'}
		<Section tone="ink" top={2} bottom={8}>
			<h2 class="display">{group.title}</h2>
			<Steps items={group.items} />
		</Section>
	{:else}
		<Section>
			<h2 class="heading">{group.title}</h2>
			{#if group.intro}<p>{group.intro}</p>{/if}
			<Steps items={group.items} />
		</Section>
	{/if}
{/each}
