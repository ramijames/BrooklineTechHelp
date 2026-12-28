<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Grid from '$lib/components/Grid.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import Section from '$lib/components/Section.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import TornLine from '$lib/components/TornLine.svelte';
	import { ALSO, SERVICES } from '$lib/services';
	let { data } = $props();
	const contact = $derived(data.contact);
</script>

<Seo
	title="Help with computers, phones, Wi-Fi and printers"
	description="We come to your home in Brookline and help with computers, phones, tablets, Wi-Fi, printers, fax machines and TVs. You don’t have to know what is wrong."
	path="/services"
/>

<Hero drawing="printer-and-router" desktop={[717, 66, 660]} mobile={[30, 42, 342]} start={[406, 221]}>
	{#snippet title()}Help with <br />your devices{/snippet}
	{#snippet text()}<p>We come to you, find the problem, and fix it with you. You don’t have to know what is wrong.</p>{/snippet}
	{#snippet actions()}
		<Button href={contact.phoneHref}>Call {contact.phone}</Button>
		<Button href="/prices" kind="second">See prices</Button>
	{/snippet}
</Hero>

<Section joined>
	<ul>
		{#each SERVICES as s (s.slug)}
			<li id={s.slug}>
				<TornLine />
				<div class="service">
					<div class="name">
						<h2 class="heading">{s.title}</h2>
						<Icon name={s.icon} size="device" />
					</div>
					<div class="details">
						<p>{s.text}</p>
						<ul>
							{#each s.points as p (p)}<li class="strong"><Icon name="check" /><span>{p}</span></li>{/each}
						</ul>
					</div>
				</div>
			</li>
		{/each}
	</ul>
</Section>

<Section tone="ink" top={1} bottom={5}>
	<h2 class="display also">We can also help you with</h2>
	<Grid items={ALSO} two />
</Section>

<style>
	.service {
		display: grid;
		gap: clamp(1.25rem, 0.8rem + 1.9vw, 2.5rem);
		padding-block: clamp(1.5rem, 1.13rem + 1.524vw, 2.5rem) clamp(2.5rem, 1.75rem + 3.05vw, 4.5rem);
	}
	.name {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
	}
	.details {
		display: grid;
		gap: 1.5rem 4rem;
	}
	.details ul {
		display: grid;
		gap: 12px;
	}
	.details li {
		display: flex;
		gap: 12px;
	}
	/* The middle of the check is the middle of the first line. */
	.details li :global(.icon) {
		margin-top: calc((1.4em - var(--size)) / 2);
	}
	.also {
		max-width: 7em;
	}
	@media (min-width: 68.75em) {
		.details {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>
