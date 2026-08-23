<script lang="ts">
	import { Dot } from '$lib/components/foundations/dot-icon';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
</script>

<svelte:head>
	<title>Dot icon — Facade UI</title>
</svelte:head>

<PageHeader
	title="Dot icon"
	copyText="npx facade-ui add dot-icon"
	description="Free and open-source Svelte status dots built for modern applications and websites. These dots are styled with Tailwind CSS and inherit color from currentColor."
/>

<ExampleFrame>
	<Dot size="sm" class="text-fg-success-primary" />
	<Dot size="md" class="text-fg-success-primary" />
	<Dot size="sm" class="text-fg-error-primary" />
	<Dot size="md" class="text-fg-brand-primary" />
</ExampleFrame>

<InstallTabs item="dot-icon" />

<ExampleFrame title="Sizes">
	<Dot size="sm" class="text-fg-success-primary" />
	<Dot size="md" class="text-fg-success-primary" />
	<Dot size="sm" class="text-fg-error-primary" />
	<Dot size="md" class="text-fg-brand-primary" />
</ExampleFrame>

<Faq
	items={[
		{
			question: 'What sizes are available?',
			answer: 'Dot supports sm and md. md is the default.'
		},
		{
			question: 'How do I change the color?',
			answer:
				'Pass a text color class such as text-fg-success-primary. The SVG fill uses currentColor.'
		},
		{
			question: 'How do I import Dot?',
			answer: 'Import Dot from $lib/components/foundations/dot-icon after adding the registry item.'
		}
	]}
/>
