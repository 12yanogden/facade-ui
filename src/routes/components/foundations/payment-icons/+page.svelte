<script lang="ts">
	import * as Payment from '$lib/components/foundations/payment-icons';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	const icons = Object.entries(Payment);
</script>

<svelte:head>
	<title>Payment icons — Facade UI</title>
</svelte:head>

<PageHeader
	title="Payment icons"
	copyText="npx facade-ui add payment-icons"
	description="Free and open-source Svelte payment method marks built for modern applications and websites. These icons are styled with Tailwind CSS."
/>

<ExampleFrame>
	{#each icons as [name, Icon] (name)}
		<div class="flex w-28 flex-col items-center gap-2">
			<Icon class="h-8 w-11.5" />
			<span class="text-center text-xs text-tertiary">{name}</span>
		</div>
	{/each}
</ExampleFrame>

<InstallTabs item="payment-icons" />

<ExampleFrame title="All icons">
	{#each icons as [name, Icon] (name)}
		<div class="flex w-28 flex-col items-center gap-2">
			<Icon class="h-8 w-11.5" />
			<span class="text-center text-xs text-tertiary">{name}</span>
		</div>
	{/each}
</ExampleFrame>

<Faq
	items={[
		{
			question: 'How do I import a payment icon?',
			answer:
				'Import a named export such as VisaIcon or PayPalIcon from $lib/components/foundations/payment-icons after adding the registry item.'
		},
		{
			question: 'How do I size a payment icon?',
			answer:
				'Pass a class such as h-8 w-11.5. Icons accept standard SVG attributes and a class prop.'
		},
		{
			question: 'Which payment methods are included?',
			answer:
				'The package exports card networks, wallets, and processors such as Visa, Mastercard, Apple Pay, Google Pay, PayPal, Stripe, and Klarna. See the gallery above for every export name.'
		}
	]}
/>
