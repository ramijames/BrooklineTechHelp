<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Chat from '$lib/components/Chat.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import Points from '$lib/components/Points.svelte';
	import Rows from '$lib/components/Rows.svelte';
	import Photo from '$lib/components/Photo.svelte';
	import Reviews from '$lib/components/Reviews.svelte';
	import Section from '$lib/components/Section.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import Steps from '$lib/components/Steps.svelte';
	import type { IconName } from '$lib/icons';
	import { REVIEWS } from '$lib/reviews';
	let { data } = $props();
	const contact = $derived(data.contact);

	const facts: { icon: IconName; text: string }[] = [
		{ icon: 'price', text: '$75 an hour' },
		{ icon: 'cal', text: 'Free to cancel' },
		{ icon: 'shield', text: 'Fully insured' },
		{ icon: 'card', text: 'You can pay' },
		{ icon: 'call', text: 'Join by phone' }
	];
</script>

<Seo
	title="Computer help for your parents in Brookline"
	description="You don’t always have the time to help. We visit your parents at home in Brookline, fix the problem, and tell you how it went if they agree."
	path="/parents"
/>

<Hero tone="ink" bottom={7} drawing="two-phones" desktop={[899, 427, 473]} mobile={[105, 52, 267]} start={[263, 236]}>
	{#snippet title()}Computer help <br />for your <br />parents{/snippet}
	{#snippet text()}<p>You don’t always have the time to help. We visit your parents at home in Brookline.</p>{/snippet}
	{#snippet actions()}
		<Button href={contact.phoneHref}>Call {contact.phone}</Button>
		<Button href={contact.emailHref} kind="second">Send an email</Button>
	{/snippet}
</Hero>

<Section>
	<ul class="facts">
		{#each facts as f (f.text)}<li><Icon name={f.icon} /><span class="strong">{f.text}</span></li>{/each}
	</ul>
	<div class="two">
		<div class="text">
			<h2 class="heading">You know these messages</h2>
			<p>They need someone who can sit next to them and take the time. After a long day at work, or from another city, that is hard to do.</p>
		</div>
		<Chat
			animate={false}
			time="Mom · Today 2:14 PM"
			messages={[
				{ from: 'mom', text: 'The printer stopped again.' },
				{ from: 'mom', text: 'And my screen looks different today.' },
				{ from: 'you', text: 'I’m in a meeting. Can I call you tonight?' },
				{ from: 'mom', text: 'OK. I got a strange email. Do I click on it?' },
				{ from: 'you', text: 'No! Don’t click!' }
			]}
		/>
	</div>
</Section>

<Section tone="ink" top={4} bottom={5}>
	<div class="who">
		<Photo />
		<div class="text">
			<h2 class="heading">In good hands</h2>
			<p>This is Rami, who visits your loved one. We treat your parents the way we want our own parents to be treated.</p>
			<Points
				items={[
					{ icon: 'smile', title: 'Patient and polite', text: 'Nobody gets rushed, and no question is silly.' },
					{ icon: 'lock', title: 'They keep their passwords', text: 'They type them. We don’t need to know them.' },
					{ icon: 'people', title: 'You can be there', text: 'Join the visit in person or on the phone.' }
				]}
			/>
		</div>
	</div>
	<Reviews items={[REVIEWS.walter, REVIEWS.peter]} />
</Section>

<Section>
	<h2 class="heading">How it works</h2>
	<Steps
		items={[
			{ icon: 'chat', title: 'Tell us about them', text: 'Call or write. Tell us what is wrong and which devices they use.' },
			{ icon: 'call', title: 'We call your parent', text: 'We introduce ourselves, and agree on a time that suits them.' },
			{ icon: 'home', title: 'We visit, you relax', text: 'If your parent agrees, we tell you what we fixed.' }
		]}
	/>
</Section>

<Section tone="ink" top={2} bottom={8}>
	<h2 class="display list">What we take off your list</h2>
	<p class="narrow">One visit can cover more than one thing. Write a list with your parent, and we go through it together.</p>
	<Steps
		items={[
			{ icon: 'video', title: 'Set up video calls', text: 'So your parents can see you and the grandchildren. We set it up, and we practice a call with them until it feels easy.' },
			{ icon: 'shield', title: 'Check for scams', text: 'We look at strange emails and calls with them, and we tell them what is safe.' },
			{ icon: 'text', title: 'Make the text bigger', text: 'On the computer, the phone and the tablet.' }
		]}
	/>
	<div class="more">
		<Button href={contact.phoneHref}>Call {contact.phone}</Button>
		<a class="link" href="/services">See all services</a>
	</div>
</Section>

<Section>
	<h2 class="heading">What families ask us</h2>
	<Rows
		rows={[
			{ title: 'What if my parent does not want help?', text: 'Then we don’t push. A short first phone call often helps, so they know who we are.' },
			{ title: 'Can I pay for the visit?', text: 'Yes. Tell us when you call, and we arrange it with you.' },
			{ title: 'Do I need to know what is wrong?', text: 'No. “It doesn’t work” is enough. We find the cause.' },
			{ title: 'Can you visit more than once?', text: 'Yes. Some people like a regular visit, and others call when they need us.' },
			{ title: 'How do they know it is really you?', text: 'We call only after you contact us. We never ask for a password on the phone, and never for gift cards.' }
		]}
	/>
</Section>

<Section tone="ink" top={3} bottom={6}>
	<div class="two">
		<div class="text">
			<h2 class="heading">Then the messages change</h2>
			<p>Your mom or dad gets help. You get good news.</p>
		</div>
		<Chat
			time="Mom · Friday 4:02 PM"
			messages={[
				{ from: 'mom', text: 'The printer works!' },
				{ from: 'mom', text: 'And I can see your photos on the tablet.' },
				{ from: 'you', text: 'That’s great, Mom!' },
				{ from: 'mom', text: 'Call me tonight? On video!' },
				{ from: 'you', text: 'Yes! Talk to you at 7.' }
			]}
		/>
	</div>
</Section>

<style>
	.facts {
		display: grid;
		gap: 16px 24px;
	}
	.facts li {
		display: flex;
		align-items: center;
		gap: 12px;
		line-height: 1.2;
		white-space: nowrap;
	}
	.more {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem 2.5rem;
	}
	.who {
		display: grid;
		gap: 2rem;
	}
	.text {
		display: grid;
		gap: 1.5rem;
		align-content: start;
	}
	@media (min-width: 43.75em) {
		.facts {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (min-width: 68.75em) {
		/* Five equal columns, with the icon above its label. */
		.facts {
			grid-template-columns: repeat(5, 1fr);
		}
		.facts li {
			display: grid;
			justify-items: start;
		}
		.who {
			grid-template-columns: 480px 1fr;
			gap: 96px;
		}
		.list {
			max-width: 6.2em;
		}
	}
</style>
