<script lang="ts">
	import '../app.css';
	import { afterNavigate } from '$app/navigation';
	import { reveal } from '$lib/reveal';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	let { data, children } = $props();

	let stop = () => {};
	afterNavigate(() => {
		stop();
		stop = reveal();
	});
</script>

<a class="skip" href="#content">Skip to the text</a>
<Header contact={data.contact} />
<main>{@render children()}</main>
<Footer contact={data.contact} />

<style>
	.skip {
		position: absolute;
		z-index: 11;
		left: 8px;
		top: -200px;
		padding: 12px 20px;
		background: var(--ink);
		color: var(--shell);
	}
	.skip:focus {
		top: 8px;
	}
</style>
