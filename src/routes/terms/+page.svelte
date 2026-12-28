<script lang="ts">
	import LegalPage from '$lib/components/LegalPage.svelte';
	import Seo from '$lib/components/Seo.svelte';
	let { data } = $props();
</script>

<Seo title="Terms and conditions" description="The terms for a visit from Brookline Tech Help, in plain words: the price, changes, your data, and what we do if something goes wrong." path="/terms" />

<LegalPage
	contact={data.contact}
	title="Terms and conditions"
	updated="[date]"
	short={['We tell you the price before we start.', 'You type your passwords yourself.', 'You can cancel a visit at any time, and it costs you nothing.']}
	rows={[
		{ title: '1. Who we are', text: 'Brookline Tech Help is a service of [legal company name], [address]. In these terms, “we” means the company and “you” means the person who asks for the visit.' },
		{ title: '2. What we do', text: 'We help with computers, phones, tablets, internet, printers, fax machines and similar devices, at your home in Brookline, Massachusetts.' },
		{ title: '3. Your visit', text: 'We agree on a day and a time with you. An adult must be at home during the visit. If a family member arranges the visit, the person who lives there must agree to it.' },
		{ title: '4. Price and payment', text: 'The price is on our prices page, and the minimum is one hour. We ask you before we work longer or buy a part. You pay by card, check or cash after the visit.' },
		{ title: '5. Changes and cancellations', text: 'You can change or cancel a visit at any time, and it costs you nothing. Please call us as soon as you can.' },
		{ title: '6. Your data and your passwords', text: 'If you can, make a copy of important files before the visit. We can help you with this. You type your passwords yourself, and we don’t keep them.' },
		{ title: '7. If something goes wrong', text: 'Tell us within [number] days, and we [your repair or refund policy]. We are insured with [insurer and type of cover]. [Limit of liability, written by a lawyer.]' },
		{ title: '8. What we can’t promise', text: 'Some devices are too old or too damaged to repair. If we think so, we tell you, and we explain what you can do. If we can’t fix the problem, you pay for the first hour only.' },
		{ title: '9. Law and changes to these terms', text: 'The law of Massachusetts applies. If we change these terms, we put the new version and its date on this page. The terms on the day you book apply to your visit.' }
	]}
/>
