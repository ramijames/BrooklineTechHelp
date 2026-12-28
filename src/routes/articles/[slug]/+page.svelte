<script lang="ts">
	import { longDate } from '$lib/dates';
	import Button from '$lib/components/Button.svelte';
	import Grid from '$lib/components/Grid.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import PrintNote from '$lib/components/PrintNote.svelte';
	import Section from '$lib/components/Section.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import Steps from '$lib/components/Steps.svelte';
	import { NAME } from '$lib/site';
	let { data } = $props();
	const contact = $derived(data.contact);
	const a = $derived(data.article);
	const path = $derived(`/articles/${a.slug}`);
	const ld = $derived({
		'@context': 'https://schema.org',
		'@type': 'Article',
		headline: a.title,
		description: a.summary,
		datePublished: a.date,
		mainEntityOfPage: contact.siteUrl + path,
		image: `${contact.siteUrl}/og.png`,
		author: { '@type': 'Organization', name: NAME, url: contact.siteUrl },
		publisher: { '@type': 'Organization', name: NAME, url: contact.siteUrl }
	});
</script>

<Seo title={a.title} description={a.summary} {path} type="article" jsonLd={ld} />

<Hero
	drawing={a.type === 'advisory' ? 'padlock' : 'phone-with-magnifier'}
	desktop={[898, 155, 464]}
	start={[263, 251]}
>
	{#snippet title()}<span class="title">{a.title}</span>{/snippet}
	{#snippet text()}<p>{longDate(a.date)}. {a.summary}</p>{/snippet}
	{#snippet actions()}
		{#if a.todo}
			<Button href="#what-to-do">See what to do</Button>
			<Button href={contact.phoneHref} kind="second">Call {contact.phone}</Button>
		{:else}
			<Button href={contact.phoneHref}>Call {contact.phone}</Button>
			<Button href={contact.emailHref} kind="second">Send an email</Button>
		{/if}
	{/snippet}
</Hero>

{#if a.signs}
	<Section tone="ink" top={2} bottom={8}>
		<h2 class="display">Signs of the scam</h2>
		<Steps items={a.signs} />
	</Section>
{/if}
{#if a.real}
	<Section>
		<h2 class="heading">{a.real.title}</h2>
		<p class="narrow">{a.real.intro}</p>
		<Grid items={a.real.items} />
	</Section>
{/if}
{#if a.todo}
	<div id="what-to-do"></div>
	<PrintNote {contact} title="What to do" text={a.todo.text} noteTitle={a.todo.noteTitle} steps={a.todo.steps} ask="Questions? Call {NAME}" />
{/if}
{#if a.html}
	<Section joined={!a.todo}>
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		<div class="prose narrow">{@html a.html}</div>
	</Section>
{/if}
{#if a.source}
	<Section>
		<h2 class="heading">Where this comes from</h2>
		<div class="narrow">
			<p>We wrote this article from a public announcement by {a.source.name}.</p>
			<p><a class="link" href={a.source.url}>Read the announcement</a></p>
			{#if a.type === 'advisory'}<p>We are not part of the police or the fire department.</p>{/if}
		</div>
	</Section>
{/if}

<style>
	.title {
		display: block;
		overflow-wrap: break-word;
	}
	@media (min-width: 68.75em) {
		.title {
			max-width: 4.75em;
		}
	}
	.prose {
		display: grid;
		gap: 1.25rem;
	}
	.prose :global(h2) {
		margin-top: 1rem;
		font-size: clamp(2.5rem, 2.457rem + 1.714vw, 4rem);
		font-weight: 800;
		line-height: 1.05;
		letter-spacing: -0.025em;
	}
	.prose :global(ul),
	.prose :global(ol) {
		padding-left: 1.4em;
		list-style: revert;
	}
</style>
