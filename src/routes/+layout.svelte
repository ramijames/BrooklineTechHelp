<script lang="ts">
	import '../app.css';
	import Footer from '$lib/components/Footer.svelte';
	let { data, children } = $props();
</script>

<a class="skip" href="#content">Skip to the text</a>
<main>{@render children()}</main>
<Footer contact={data.contact} />

<style>
	.skip {
		position: absolute;
		z-index: 2;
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
