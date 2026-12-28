<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Device from '$lib/components/Device.svelte';
	import Drawing from '$lib/components/Drawing.svelte';
	import Families from '$lib/components/Families.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import Phone from '$lib/components/Phone.svelte';
	import Points from '$lib/components/Points.svelte';
	import Photo from '$lib/components/Photo.svelte';
	import Reviews from '$lib/components/Reviews.svelte';
	import Section from '$lib/components/Section.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import Steps from '$lib/components/Steps.svelte';
	import TearStrips from '$lib/components/TearStrips.svelte';
	import TornLine from '$lib/components/TornLine.svelte';
	import type { IconName } from '$lib/icons';
	import { SERVICES } from '$lib/services';
	import { REVIEWS } from '$lib/reviews';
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
		openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
		areaServed: { '@type': 'City', name: 'Brookline, Massachusetts' }
	});
</script>

<Seo
	title="Computer help in your home · Brookline Tech Help"
	description="Patient help at home for people in Brookline, Massachusetts, for their computers, phones, Wi-Fi and printers. $75 an hour, and free to cancel."
	path="/"
	jsonLd={business}
/>

<Hero cable drawing="mouse-and-laptop" desktop={[829, 84, 521]} mobile={[18, 40, 360]} start={[318, 211]}>
	{#snippet title()}Computer help <br />in your home{/snippet}
	{#snippet text()}
		<p>Patient help for people in Brookline for their computers, phones, Wi-Fi and printers.</p>
		<p class="strong">Have annoying tech? We can help.</p>
	{/snippet}
	{#snippet actions()}
		<Button href={contact.phoneHref}>Call {contact.phone}</Button>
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
	<p class="narrow">If it has a screen, a plug or a password, you can ask us about it. Choose one to see how we help.</p>
	<ul>
		{#each SERVICES as d (d.title)}
			<li>
				<TornLine />
				<Device title={d.title} icon={d.icon} text={d.text} points={d.points} />
			</li>
		{/each}
		<li aria-hidden="true"><TornLine /></li>
	</ul>
	<a class="link see" href="/services">See all services</a>
</Section>

<Section tone="ink" top={1} bottom={5}>
	<div class="malware">
		<h2 class="display">Think you have <br class="wide" />malware on <br class="wide" />your computer?</h2>
		<div class="drawing"><Drawing name="laptop-with-bug" /></div>
		<div class="advice">
			<p>Pop-ups, a new search page, or a computer that is suddenly slow can be signs of a virus. Don’t call a number in a pop-up. We come to you, check the computer, and remove what does not belong there.</p>
			<Button href={contact.phoneHref}>Call {contact.phone}</Button>
		</div>
	</div>
</Section>

<Section>
	<div class="who">
		<Photo />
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

<Section tone="ink" top={4} bottom={6}>
	<h2 class="display">What <br class="wide" />clients say</h2>
	<Reviews items={[REVIEWS.ellen, REVIEWS.carol, REVIEWS.george]} />
</Section>

<Section>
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
		line-height: 1.2;
	}
	.see {
		justify-self: start;
	}
	.wide {
		display: none;
	}
	.malware,
	.advice {
		display: grid;
		gap: 2rem;
	}
	.advice {
		justify-items: start;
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
		/* The drawing stands next to the last words of the headline. */
		.malware {
			grid-template-columns: 1fr auto;
			align-items: end;
			gap: 4rem;
		}
		.wide {
			display: inline;
		}
		.malware h2 {
			font-size: min(23px + 9.6vw, 161px);
			grid-column: 1 / -1;
		}
		.advice {
			order: 1;
			max-width: 40rem;
		}
		.drawing {
			order: 2;
			width: calc(430 * var(--u));
			margin: calc(-60 * var(--u)) -30px 0 0;
		}
		.who {
			grid-template-columns: 480px 1fr;
			gap: 64px;
		}
	}
</style>
