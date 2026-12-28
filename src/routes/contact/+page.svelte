<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Families from '$lib/components/Families.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import Phone from '$lib/components/Phone.svelte';
	import Section from '$lib/components/Section.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import Steps from '$lib/components/Steps.svelte';
	import TearStrips from '$lib/components/TearStrips.svelte';
	let { data } = $props();
	const contact = $derived(data.contact);
</script>

<Seo
	title="Call us or send an email"
	description="Call Brookline Tech Help at {contact.phone} or send an email. Tell us what is wrong, in your own words. We come to your home in Brookline."
	path="/contact"
/>

<Hero {contact} drawing="smartphone" desktop={[918, 76, 444]} mobile={[174, 50, 198]} start={[286, 241]}>
	{#snippet title()}Let’s talk{/snippet}
	{#snippet extra()}<Phone {contact} />{/snippet}
	{#snippet text()}<p>Tell us what is wrong, in your own words. If we don’t pick up, leave your name and number. We will call you back.</p>{/snippet}
	{#snippet actions()}
		<Button href={contact.phoneHref}>Call us now</Button>
		<Button href={contact.emailHref} kind="second">Send an email</Button>
	{/snippet}
</Hero>

<TearStrips {contact} />
<Section tone="ink" joined bottom={5}>
	<ul>
		<li>
			<Icon name="clock" size="medium" />
			<h2 class="strong">When we answer</h2>
			<p>[Days and hours]<br />You can send an email at any hour.</p>
		</li>
		<li>
			<Icon name="mail" size="medium" />
			<h2 class="strong">Email</h2>
			<p>
				{#if contact.emailHref}<a href={contact.emailHref}>{contact.email}</a>{:else}{contact.email}{/if}<br />We write back as soon as we can.
			</p>
		</li>
		<li>
			<Icon name="pin" size="medium" />
			<h2 class="strong">Where we work</h2>
			<p>Brookline, Massachusetts<br />We always come to you.</p>
		</li>
	</ul>
</Section>

<Section>
	<h2 class="heading">What happens when you call</h2>
	<Steps
		items={[
			{ icon: 'chat', title: 'We listen', text: 'Tell us which device it is, and what you see. We don’t use difficult words.' },
			{ icon: 'cal', title: 'We agree on a time', text: 'You choose a day that suits you, and we tell you the price. You can cancel for free.' },
			{ icon: 'home', title: 'We come to your door', text: 'You know the name of the person who visits you before they arrive.' }
		]}
	/>
</Section>

<Families
	title="Do you call for your mom or dad?"
	text="We have a page for families, with answers to the questions they ask us most."
	label="Get help for your parents"
/>

<style>
	ul {
		display: grid;
		gap: 40px 32px;
	}
	li {
		display: grid;
		gap: 12px;
		align-content: start;
	}
	a {
		overflow-wrap: anywhere;
	}
	@media (min-width: 68.75em) {
		ul {
			grid-template-columns: 1fr auto 1fr;
		}
	}
</style>
