<script lang="ts">
	import { page } from '$app/state';
	import { jsonLd as toJson } from '$lib/seo';
	import { NAME } from '$lib/site';
	type Props = { title: string; description: string; path: string; type?: 'website' | 'article'; jsonLd?: object };
	let { title, description, path, type = 'website', jsonLd }: Props = $props();

	const site = $derived(page.data.contact.siteUrl);
	const full = $derived(path === '/' ? title : `${title} · ${NAME}`);
</script>

<svelte:head>
	<title>{full}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="{site}{path}" />
	<link rel="alternate" type="application/rss+xml" title={NAME} href="/rss.xml" />
	<meta property="og:site_name" content={NAME} />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={full} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content="{site}{path}" />
	<meta property="og:image" content="{site}/og.png" />
	<meta name="twitter:card" content="summary_large_image" />
	{#if jsonLd}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html `<script type="application/ld+json">${toJson(jsonLd)}</` + 'script>'}
	{/if}
</svelte:head>
