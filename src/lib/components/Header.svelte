<script lang="ts">
	import { page } from '$app/state';
	import { NAME, NAV, type Contact } from '$lib/site';
	import Button from './Button.svelte';
	import TornLine from './TornLine.svelte';

	let { contact }: { contact: Contact } = $props();
	let dialog: HTMLDialogElement;

	const current = (href: string) =>
		page.url.pathname === href ? ('page' as const) : page.url.pathname.startsWith(`${href}/`) ? ('true' as const) : undefined;

	// Without JavaScript, the link goes to the menu in the footer.
	const open = (e: MouseEvent) => {
		e.preventDefault();
		dialog.showModal();
	};
	const menu = [
		{ href: '/', label: 'Home' },
		...NAV
	];
</script>

<header>
	<a class="brand strong" href="/">{NAME}</a>
	<nav aria-label="Main">
		{#each NAV as { href, label } (href)}
			<a {href} aria-current={current(href)}>{label}</a>
		{/each}
	</nav>
	{#if contact.phoneHref}
		<a class="call strong" href={contact.phoneHref} aria-label="Call {contact.phone}">Call<span>&nbsp;{contact.phone}</span></a>
	{/if}
	<a class="menu strong" href="#footer" onclick={open}>Menu</a>
</header>

<dialog bind:this={dialog} aria-label="Menu">
	<div class="bar">
		<a class="brand strong" href="/" onclick={() => dialog.close()}>{NAME}</a>
		<button class="strong" type="button" onclick={() => dialog.close()}>Close</button>
	</div>
	<nav aria-label="Menu">
		<TornLine />
		{#each menu as { href, label } (href)}
			<a class="heading" {href} aria-current={current(href)} onclick={() => dialog.close()}>{label}</a>
			<TornLine />
		{/each}
	</nav>
	<div class="actions">
		<Button href={contact.phoneHref}>Call {contact.phone}</Button>
		<Button href={contact.emailHref} kind="second">Send an email</Button>
	</div>
</dialog>

<style>
	header,
	.bar {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		flex-wrap: wrap;
		column-gap: 1rem;
	}
	header {
		min-height: var(--header);
		position: sticky;
		top: 0;
		z-index: 10;
		padding-inline: clamp(1.25rem, 3vw, 3rem);
		background: color-mix(in srgb, var(--shell) 80%, transparent);
		-webkit-backdrop-filter: blur(12px);
		backdrop-filter: blur(12px);
		color: var(--ink);
	}
	header {
		flex-wrap: nowrap;
		align-items: center;
	}
	header .brand {
		margin-right: auto;
		line-height: 1.1;
	}
	.call {
		white-space: nowrap;
	}
	.call span {
		display: none;
	}
	/* With very large text the header has two rows, so it does not stay on the screen. */
	@media (max-width: 19em) {
		header {
			flex-wrap: wrap;
			position: static;
		}
	}
	@media print {
		header {
			position: static;
		}
	}
	a,
	button {
		display: inline-flex;
		align-items: center;
		min-height: 56px;
	}
	.brand {
		text-decoration: none;
	}
	header nav {
		display: none;
	}
	.menu,
	.call,
	button {
		text-decoration: underline;
		text-underline-offset: 0.18em;
		text-decoration-thickness: 0.08em;
	}
	button {
		padding: 0;
		border: 0;
		background: none;
		color: inherit;
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}
	@media (min-width: 68.75em) {
		header nav {
			display: flex;
			gap: clamp(1rem, 5.6vw - 2.8rem, 2.25rem);
		}
		header {
			padding-block: 8px;
			font-size: clamp(1.375rem, 1.944vw, 1.75rem);
		}
		header nav a {
			text-decoration: none;
		}
		header nav a:hover,
		header nav a[aria-current] {
			text-decoration: underline;
			text-decoration-thickness: 0.1em;
		}
		.menu {
			display: none;
		}
		.call {
			margin-left: clamp(0rem, 5.6vw - 3.8rem, 1rem);
		}
	}
	/* The number shows if the header has space for it. */
	@media (min-width: 80em) {
		.call span {
			display: inline;
		}
	}
	dialog {
		--fg: var(--ink);
		--bg: var(--shell);
		width: 100%;
		height: 100%;
		max-width: none;
		max-height: none;
		border: 0;
		padding: 0 var(--margin) 40px;
		background: var(--bg);
		color: var(--fg);
	}
	dialog nav {
		margin-block: 1.5rem 1.25rem;
	}
	dialog nav a {
		display: flex;
		padding-block: 0.3em;
		text-decoration: none;
	}
	dialog nav a[aria-current] {
		text-decoration: underline;
		text-decoration-thickness: 0.08em;
	}
	.actions {
		display: grid;
		gap: 0.75rem;
		justify-items: start;
	}
</style>
