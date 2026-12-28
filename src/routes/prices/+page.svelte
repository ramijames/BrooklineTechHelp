<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Grid from '$lib/components/Grid.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Paper from '$lib/components/Paper.svelte';
	import Rows from '$lib/components/Rows.svelte';
	import Section from '$lib/components/Section.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import TornLine from '$lib/components/TornLine.svelte';
	let { data } = $props();
	const contact = $derived(data.contact);

	const bill = [
		['First hour', '$75'],
		['30 minutes more', '$37.50'],
		['Travel', 'Included']
	];
	const prices = [
		['A visit to your home', 'One hour minimum', '$75'],
		['More time', 'Each extra 30 minutes, only if you agree', '$37.50'],
		['Travel in Brookline', 'We come to your door', 'Included'],
		['A call to ask a question', 'Not sure if we can help? Ask us first', 'Free'],
		['Change or cancel a visit', 'At any time. Call us, and it costs you nothing', 'Free']
	];
</script>

<Seo
	title="Prices: $75 an hour"
	description="A visit to your home in Brookline costs $75 an hour, with a one hour minimum. Travel is included, and you can cancel for free."
	path="/prices"
/>

<Hero drawing="clock" desktop={[898, 113, 464]} start={[263, 251]}>
	{#snippet title()}$75 <br />an hour{/snippet}
	{#snippet text()}<p>One hour minimum. We tell you the price before we start, and we ask you before anything changes.</p>
		<p class="strong">If we can’t fix it, you pay for the first hour only.</p>{/snippet}
	{#snippet actions()}
		<Button href={contact.phoneHref}>Call {contact.phone}</Button>
		<Button href="/services" kind="second">See what we do</Button>
	{/snippet}
</Hero>

<Section tone="ink" top={3} bottom={7}>
	<div class="two">
		<h2 class="display">Your bill</h2>
		<Paper tilt={3}>
			<p class="strong">For example</p>
			<TornLine />
			<dl>
				{#each bill as [what, price] (what)}
					<div><dt>{what}</dt><dd class="strong">{price}</dd></div>
				{/each}
			</dl>
			<TornLine />
			<dl><div class="heading"><dt>Total</dt><dd>$112.50</dd></div></dl>
			<p>The printer works again.</p>
		</Paper>
	</div>
</Section>

<Section>
	<ul>
		{#each prices as [what, detail, price] (what)}
			<li>
				<TornLine />
				<div class="price">
					<div>
						<h2 class="strong">{what}</h2>
						<p>{detail}</p>
					</div>
					<p class="heading">{price}</p>
				</div>
			</li>
		{/each}
	</ul>
</Section>

<Section joined>
	<h2 class="heading">Always part of the visit</h2>
	<Grid
		items={[
			{ icon: 'shield', title: 'We are insured', text: 'For the work that we do in your home.' },
			{ icon: 'chat', title: 'Time for your questions', text: 'We explain what we did, in plain words.' },
			{ icon: 'check', title: 'No surprises', text: 'If you need a part, such as ink or a cable, we ask you first.' }
		]}
	/>
</Section>

<Section tone="ink" top={4} bottom={8}>
	<h2 class="display">Questions about price</h2>
	<Rows
		rows={[
			{ title: 'What if it takes longer?', text: 'We tell you before the time is up. You decide if we continue.' },
			{ title: 'How can I pay?', text: 'By card, check or cash. You pay after the visit.' },
			{ title: 'What if you can’t fix it?', text: 'You pay for the first hour only.' },
			{ title: 'Can my daughter or son pay?', text: 'Yes. Tell us when you call, and we arrange it with them.' }
		]}
	/>
</Section>

<style>
	dl {
		display: grid;
		gap: 0.5rem;
	}
	dl div {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0 1rem;
	}
	dd {
		margin: 0;
	}
	.price {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: center;
		gap: 12px 32px;
		padding-block: 24px 32px;
	}
	/* A small screen, or very large text. */
	@media (max-width: 21em) {
		.price {
			grid-template-columns: 1fr;
		}
	}
	@media (min-width: 68.75em) {
		h2.display {
			max-width: 6.5em;
		}
	}
</style>
