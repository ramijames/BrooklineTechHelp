<script lang="ts">
	import { HOURS, NAME, NAV, type Contact } from '$lib/site';
	import Button from './Button.svelte';
	import Drawing from './Drawing.svelte';
	import Phone from './Phone.svelte';
	import TornLine from './TornLine.svelte';
	let { contact }: { contact: Contact } = $props();
</script>

<footer id="footer" class="wrap">
	<div class="mouse"><Drawing name="mouse-waving" /></div>
	<h2 class="heading">Let’s talk</h2>
	<Phone {contact} />
	<p>We answer {HOURS}. If we don’t pick up, leave your name and number. We will call you back.</p>
	<div class="actions">
		<Button href={contact.phoneHref}>Call us now</Button>
		<Button href={contact.emailHref} kind="second">{contact.email}</Button>
	</div>
	<noscript>
		<ul>
			{#each NAV as { href, label } (href)}<li><a class="link" {href}>{label}</a></li>{/each}
		</ul>
	</noscript>
	<TornLine />
	<div class="links">
		<a class="strong" href="/">{NAME}</a>
		<a href="/terms">Terms and conditions</a>
		<a href="/privacy">Privacy policy</a>
	</div>
</footer>

<style>
	footer {
		position: relative;
		display: grid;
		gap: clamp(2rem, 1.63rem + 1.524vw, 3rem);
		padding-block: var(--space) 40px;
	}
	.mouse {
		position: absolute;
		right: max(14px, calc(50% - 642px));
		top: clamp(-6px, 32px - 2.667vw, 22px);
		width: clamp(110px, 78.9px + 12.857vw, 264px);
	}
	h2,
	p {
		position: relative;
	}
	.actions {
		display: grid;
		gap: 1.5rem;
		justify-items: start;
	}
	.links {
		display: grid;
	}
	.links a {
		display: inline-flex;
		align-items: center;
		min-height: 56px;
		text-decoration: none;
	}
	.links a:hover {
		text-decoration: underline;
	}
	@media (max-width: 359px) {
		.mouse {
			width: 84px;
		}
	}
	@media (min-width: 37.5em) {
		.actions {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
			gap: 1rem 2.5rem;
		}
		.links {
			display: flex;
			flex-wrap: wrap;
			gap: 0 2.25rem;
		}
		.links a:first-child {
			flex-basis: 100%;
		}
	}
	@media (min-width: 68.75em) {
		.links a:first-child {
			flex-basis: auto;
			margin-right: auto;
		}
	}
</style>
