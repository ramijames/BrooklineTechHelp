<script lang="ts">
	import LegalPage from '$lib/components/LegalPage.svelte';
	import Seo from '$lib/components/Seo.svelte';
	let { data } = $props();
	const contact = $derived(data.contact);
</script>

<Seo title="Privacy policy" description="What Brookline Tech Help knows about you, why we need it, and how long we keep it. We don’t sell your information." path="/privacy" />

<LegalPage
	{contact}
	title="Privacy policy"
	updated="[date]"
	short={['We only ask for what we need to help you.', 'We don’t sell your information.', 'We don’t keep your passwords.']}
	rows={[
		{ title: '1. Who we are', text: `Brookline Tech Help is a service of [legal company name], [address]. You can reach us at ${contact.phone} or ${contact.email}.` },
		{ title: '2. What we collect', text: 'When you contact us, we keep your name, phone number, address, email address if you use it, and a short note about the problem and the visit.' },
		{ title: '3. How we use it', text: 'We use it to arrange your visit, to help you, to send you a bill, and to answer you when you call again.' },
		{ title: '4. What we see during a visit', text: 'While we help you, we can see things on your screen, such as photos or messages. We open only what we need, and we don’t copy it unless you ask us to.' },
		{ title: '5. When a family member calls', text: 'If your daughter, son or another person calls for you, we talk to you before the visit. We tell them how it went only if you agree.' },
		{ title: '6. Who else can see it', text: 'We don’t sell your information. We share it only with companies that we need for our work, such as [phone, email and payment providers], or if the law requires it.' },
		{ title: '7. This website', text: 'This website has no contact form and no advertising cookies. The company that hosts it, [hosting provider], can keep technical records, such as an IP address, for security.' },
		{ title: '8. How long we keep it', text: 'We keep notes about your visits for [time]. We keep bills for as long as tax law requires.' },
		{ title: '9. Your choices', text: 'Call us or write to us if you want to see, correct or delete your information. We answer within [number] days.' },
		{ title: '10. Changes to this policy', text: 'If we change this policy, we put the new version and its date on this page.' }
	]}
/>
