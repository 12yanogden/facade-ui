<script lang="ts">
	import * as Integration from '$lib/components/foundations/integration-icons';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	const icons = Object.entries(Integration);
</script>

<svelte:head>
	<title>Integration icons — Facade UI</title>
</svelte:head>

<PageHeader
	title="Integration icons"
	copyText="npx facade-ui add integration-icons"
	description="Free and open-source Svelte product marks built for modern applications and websites. These icons support color and grayscale variants and are styled with Tailwind CSS."
/>

<ExampleFrame>
	{#each icons as [name, Icon] (name)}
		<div class="flex w-24 flex-col items-center gap-2">
			<Icon />
			<span class="text-center text-xs text-tertiary">{name}</span>
		</div>
	{/each}
</ExampleFrame>

<InstallTabs item="integration-icons" />

<ExampleFrame title="Color">
	{#each icons as [name, Icon] (name)}
		<div class="flex w-24 flex-col items-center gap-2">
			<Icon />
			<span class="text-center text-xs text-tertiary">{name}</span>
		</div>
	{/each}
</ExampleFrame>

<ExampleFrame title="Grayscale">
	{#each icons as [name, Icon] (name)}
		<div class="flex w-24 flex-col items-center gap-2">
			<Icon grayscale />
			<span class="text-center text-xs text-tertiary">{name}</span>
		</div>
	{/each}
</ExampleFrame>

<Faq
	items={[
		{
			question: 'How do I import an integration icon?',
			answer:
				'Import a named export such as FigmaIcon, GitHubIcon, or CursorIcon from $lib/components/foundations/integration-icons after adding the registry item.'
		},
		{
			question: 'How do I render a grayscale icon?',
			answer:
				'Set grayscale. The mark switches to a single fill-fg-quaternary path instead of brand colors.'
		},
		{
			question: 'Which products are included?',
			answer:
				'The package includes product marks such as Figma, GitHub, Cursor, ChatGPT, Claude, React, Vite, and Tailwind CSS. See the gallery above for every export name.'
		}
	]}
/>
