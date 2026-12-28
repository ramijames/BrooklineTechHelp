<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Grid from '$lib/components/Grid.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import PrintNote from '$lib/components/PrintNote.svelte';
	import Section from '$lib/components/Section.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import Steps from '$lib/components/Steps.svelte';
	let { data } = $props();
	const contact = $derived(data.contact);
</script>

<Seo
	title="Your security comes first"
	description="How to know that it is really us, how we protect your private things during a visit, and what to do if a call or message worries you."
	path="/security"
/>

<Hero {contact} drawing="padlock" desktop={[898, 155, 464]} start={[263, 251]}>
	{#snippet title()}Your <br />security <br />comes first{/snippet}
	{#snippet text()}<p>Some callers only say that they want to help. Here is how to know that it is really us, and how we keep your private things private.</p>{/snippet}
	{#snippet actions()}
		<Button href={contact.phoneHref}>Call {contact.phone}</Button>
		<Button href={contact.emailHref} kind="second">Send an email</Button>
	{/snippet}
</Hero>

<Section tone="ink" top={2} bottom={8}>
	<h2 class="display">How to know it is really us</h2>
	<Steps
		items={[
			{ icon: 'call', title: 'We don’t call out of the blue', text: 'We call only if you, or your family, contacted us first.' },
			{ icon: 'lock', title: 'We never ask for a password', text: 'Not on the phone, and not by email. You type it yourself, during the visit.' },
			{ icon: 'gift', title: 'We never ask for gift cards', text: 'You pay after the visit, by card, check or cash. If someone asks for gift cards, it is a scam.' }
		]}
	/>
</Section>

<Section>
	<h2 class="heading">How we protect you during a visit</h2>
	<p class="narrow">Your computer holds your photos, your messages and your bank details. We treat them with care.</p>
	<Steps
		items={[
			{ icon: 'eye', title: 'You see what we do', text: 'You can sit next to us, and you can stop us at any time.' },
			{ icon: 'folder', title: 'We open only what we need', text: 'We don’t copy your photos or messages, unless you ask us to.' },
			{ icon: 'lock', title: 'We don’t keep your passwords', text: 'You type them yourself. We don’t write them down.' }
		]}
	/>
</Section>

<Section joined>
	<h2 class="heading">If a call or message worries you</h2>
	<p>Take your time. You can also report a scam at <a href="https://reportfraud.ftc.gov/">ReportFraud.ftc.gov</a>.</p>
	<Grid
		items={[
			{ icon: 'hang', title: 'Hang up', text: 'You don’t have to be polite. A real company lets you call back.' },
			{ icon: 'card', title: 'Don’t pay, and don’t share a code', text: 'Not by card, not by gift card, and not by bank transfer.' },
			{ icon: 'people', title: 'Ask someone you trust', text: 'Call your family, your bank or us. A question costs you nothing.' }
		]}
	/>
</Section>

<PrintNote
	{contact}
	title="Keep this next to the phone"
	text="Print this note in big letters. Then you don’t have to remember the rules when the phone rings."
	noteTitle="If a caller worries you"
	steps={['Hang up.', 'Don’t pay.', 'Don’t share a code.', 'Call someone you trust.']}
/>
