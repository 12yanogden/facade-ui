<script lang="ts">
	import * as Social from '$lib/components/foundations/social-icons';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	const icons = Object.entries(Social);
</script>

<svelte:head>
	<title>Social icons — Facade UI</title>
</svelte:head>

<PageHeader
	title="Social icons"
	copyText="npx facade-ui add social-icons"
	description="Free and open-source Svelte social network marks built for modern applications and websites. These icons use currentColor and are styled with Tailwind CSS."
/>

<ExampleFrame>
	{#each icons as [name, Icon] (name)}
		<div class="flex w-20 flex-col items-center gap-2">
			<Icon class="text-fg-primary" />
			<span class="text-center text-xs text-tertiary">{name}</span>
		</div>
	{/each}
</ExampleFrame>

<InstallTabs item="social-icons" />

<ExampleFrame title="All icons">
	{#each icons as [name, Icon] (name)}
		<div class="flex w-20 flex-col items-center gap-2">
			<Icon class="text-fg-primary" />
			<span class="text-center text-xs text-tertiary">{name}</span>
		</div>
	{/each}
</ExampleFrame>

<Faq
	items={[
		{
			question: 'How do I import a social icon?',
			answer:
				'Import a named export such as GitHub, X, or LinkedIn from $lib/components/foundations/social-icons after adding the registry item.'
		},
		{
			question: 'How do I color a social icon?',
			answer:
				'Pass a text color class such as text-fg-primary. Paths use currentColor so the mark follows the class and the document theme.'
		},
		{
			question: 'Can I change the icon size?',
			answer: 'Yes. Pass size as a number, or a width and height class. The default size is 24.'
		}
	]}
/>
