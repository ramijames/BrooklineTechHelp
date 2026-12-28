<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Drawing from '$lib/components/Drawing.svelte';
	import Families from '$lib/components/Families.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import Phone from '$lib/components/Phone.svelte';
	import Points from '$lib/components/Points.svelte';
	import Section from '$lib/components/Section.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import Steps from '$lib/components/Steps.svelte';
	import TearStrips from '$lib/components/TearStrips.svelte';
	import TornLine from '$lib/components/TornLine.svelte';
	import type { IconName } from '$lib/icons';
	import { DEVICES } from '$lib/services';
	import { NAME } from '$lib/site';

	let { data } = $props();
	const contact = $derived(data.contact);

	const facts: { icon: IconName; text: string }[] = [
		{ icon: 'home', text: 'We come to you' },
		{ icon: 'price', text: '$75 an hour' },
		{ icon: 'cal', text: 'Free to cancel' },
		{ icon: 'shield', text: 'Fully insured' }
	];
	const business = $derived({
		'@context': 'https://schema.org',
		'@type': 'LocalBusiness',
		name: NAME,
		url: contact.siteUrl,
		image: `${contact.siteUrl}/og.png`,
		...(contact.phoneHref && { telephone: contact.phoneHref.slice(4) }),
		...(contact.emailHref && { email: contact.email }),
		address: { '@type': 'PostalAddress', addressLocality: 'Brookline', addressRegion: 'MA', addressCountry: 'US' },
		areaServed: { '@type': 'City', name: 'Brookline, Massachusetts' }
	});
</script>

<Seo
	title="Computer help in your home · Brookline Tech Help"
	description="Patient help at home for people in Brookline, Massachusetts, for their computers, phones, Wi-Fi and printers. $75 an hour, and free to cancel."
	path="/"
	jsonLd={business}
/>

<Hero {contact} cable drawing="mouse-and-laptop" desktop={[606, 72, 744]} mobile={[18, 40, 360]} start={[409, 211]}>
	{#snippet title()}Computer help <br />in your home{/snippet}
	{#snippet text()}
		<p>Patient help for people in Brookline for their computers, phones, Wi-Fi and printers.</p>
		<p class="strong">Have annoying tech? We can help.</p>
	{/snippet}
	{#snippet actions()}
		<Button href={contact.phoneHref}>Call us now</Button>
		<Button href={contact.emailHref} kind="second">Send an email</Button>
	{/snippet}
</Hero>

<TearStrips {contact} />
<Section tone="ink" joined bottom={8}>
	<div class="phone">
		<Phone {contact} />
		<ul class="facts">
			{#each facts as f (f.text)}
				<li><Icon name={f.icon} /><span class="strong">{f.text}</span></li>
			{/each}
		</ul>
	</div>
</Section>

<Section>
	<p>If it has a screen, a plug or a password, you can ask us about it.</p>
	<ul>
		{#each DEVICES as d (d.title)}
			<li>
				<TornLine />
				<div class="device">
					<h2 class="big">{d.title}</h2>
					<Icon name={d.icon} size="device" />
				</div>
			</li>
		{/each}
		<li aria-hidden="true"><TornLine /></li>
	</ul>
	<a class="link see" href="/services">See all services</a>
</Section>

<Section tone="ink" top={1} bottom={5}>
	<div class="bigger">
		<p>Is the text on your phone too small?</p>
		<p class="heading">We can make it bigger.</p>
		<h2 class="display">Until you can read it.</h2>
		<div class="drawing"><Drawing name="phone-with-magnifier-dark" /></div>
	</div>
</Section>

<Section>
	<div class="who">
		<img src="/photos/rami.webp" width="960" height="1280" alt="Rami, with glasses and headphones" loading="lazy" />
		<div class="text">
			<h2 class="heading">Happy to help!</h2>
			<p>This is Rami, who has decades of experience with technology and still loves a hard problem.</p>
			<Points
				items={[
					{ icon: 'code', title: 'A deep technical background' },
					{ icon: 'idea', title: 'Loves to solve problems' },
					{ icon: 'smile', title: 'Polite and easygoing' },
					{ icon: 'lock', title: 'Careful with your security' }
				]}
			/>
		</div>
	</div>
</Section>

<Section joined>
	<h2 class="heading">How a visit works</h2>
	<Steps
		items={[
			{ icon: 'call', title: 'You call us', text: 'Tell us what is wrong, in your own words.' },
			{ icon: 'home', title: 'We come to you', text: 'We agree on a day and a time that suit you.' },
			{ icon: 'wrench', title: 'We fix it together', text: 'We show you what we did, and we write down the steps in big, clear letters.' }
		]}
	/>
</Section>

<Families
	title="Get help for your parents"
	text="You don’t always have the time. We visit your mom or dad and fix the problem. If they agree, we tell you how it went."
	label="Help for families"
/>

<style>
	.phone {
		display: grid;
		gap: clamp(1.5rem, 1.13rem + 1.524vw, 2.5rem);
	}
	.facts {
		display: grid;
		gap: 16px;
	}
	.facts li {
		display: flex;
		align-items: center;
		gap: 16px;
	}
	.device {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		padding-block: clamp(12px, 9px + 0.762vw, 20px);
	}
	.see {
		justify-self: start;
	}
	.bigger {
		display: grid;
		gap: clamp(1.5rem, 1.13rem + 1.524vw, 2.5rem);
	}
	.drawing {
		width: 268px;
	}
	.who,
	.text {
		display: grid;
		gap: 2rem;
		align-content: start;
	}
	.who img {
		width: 100%;
		max-width: 480px;
		height: auto;
		aspect-ratio: 3 / 4;
		object-fit: cover;
	}
	@media (min-width: 43.75em) {
		.facts {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (min-width: 85em) {
		.facts {
			display: flex;
			justify-content: space-between;
		}
	}
	@media (min-width: 68.75em) {
		.bigger {
			position: relative;
		}
		.drawing {
			position: absolute;
			right: -30px;
			top: 0;
			width: calc(464 * var(--u));
		}
		.bigger h2 {
			max-width: 5.5em;
		}
		.who {
			grid-template-columns: 480px 1fr;
			gap: 64px;
		}
	}
</style>
