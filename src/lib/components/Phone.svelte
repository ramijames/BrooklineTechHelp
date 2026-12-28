<script lang="ts">
	import type { Contact } from '$lib/site';
	let { contact }: { contact: Contact } = $props();
</script>

{#if contact.phoneHref}
	<a class="number big" href={contact.phoneHref}>{contact.phone}</a>
{:else}
	<span class="number big">{contact.phone}</span>
{/if}
