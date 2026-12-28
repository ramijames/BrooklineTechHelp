<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Families from '$lib/components/Families.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Phone from '$lib/components/Phone.svelte';
	import Section from '$lib/components/Section.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import Steps from '$lib/components/Steps.svelte';
	import TearStrips from '$lib/components/TearStrips.svelte';
	import { HOURS } from '$lib/site';
	let { data } = $props();
	const contact = $derived(data.contact);
</script>

<Seo
	title="Call us or send an email"
	description="Call Brookline Tech Help at {contact.phone} or send an email. Tell us what is wrong, in your own words. We come to your home in Brookline."
	path="/contact"
/>

<Hero drawing="smartphone" desktop={[918, 76, 444]} mobile={[174, 50, 198]} start={[286, 241]}>
	{#snippet title()}Let’s talk{/snippet}
	{#snippet extra()}<Phone {contact} />{/snippet}
	{#snippet text()}<p>Tell us what is wrong, in your own words. We listen, and we agree on a time.</p>{/snippet}
	{#snippet actions()}
		<Button href={contact.phoneHref}>Call us now</Button>
		<Button href={contact.emailHref} kind="second">Send an email</Button>
	{/snippet}
</Hero>

<TearStrips {contact} />
<Section tone="ink" joined bottom={5}>
	<Steps
		level={2}
		even
		items={[
			{ icon: 'clock', title: 'When we answer', first: `${HOURS}, Eastern time.`, text: 'If we don’t pick up, leave your name and number. We will call you back.' },
			{ icon: 'mail', title: 'Email', ...(contact.emailHref ? { mail: { address: contact.email, href: contact.emailHref } } : { first: contact.email }), text: 'You can write at any hour. We write back as soon as we can.' },
			{ icon: 'pin', title: 'Where we work', first: 'Brookline, Massachusetts', text: 'We always come to you.' }
		]}
	/>
</Section>

<Section>
	<h2 class="heading">What happens when you call</h2>
	<Steps
		items={[
			{ icon: 'chat', title: 'We listen', text: 'Tell us which device it is, and what you see. We don’t use difficult words.' },
			{ icon: 'cal', title: 'We agree on a time', text: 'You choose a day that suits you, and we tell you the price. You can cancel for free.' },
			{ icon: 'home', title: 'We come to your door', text: 'Rami comes at the time that you chose.' }
		]}
	/>
</Section>

<Families
	title="Do you call for your mom or dad?"
	text="We have a page for families, with answers to the questions they ask us most."
	label="Help for families"
/>
