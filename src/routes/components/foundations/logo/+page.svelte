<script lang="ts">
	import { UntitledLogo, UntitledLogoMinimal } from '$lib/components/foundations/logo';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
</script>

<svelte:head>
	<title>Logos — Facade UI</title>
</svelte:head>

<PageHeader
	title="Logos"
	copyText="npx facade-ui add logo"
	description="Free and open-source Svelte logo marks built for modern applications and websites. These logos are styled with Tailwind CSS and follow the document theme."
/>

<ExampleFrame>
	<UntitledLogo />
	<UntitledLogoMinimal />
</ExampleFrame>

<InstallTabs item="logo" />

<ExampleFrame title="Wordmark and mark">
	<UntitledLogo />
	<UntitledLogoMinimal />
</ExampleFrame>

<Faq
	items={[
		{
			question: 'What logos are included?',
			answer: 'UntitledLogo is the wordmark with the mark. UntitledLogoMinimal is the mark alone.'
		},
		{
			question: 'How do I import logos?',
			answer:
				'Import UntitledLogo and UntitledLogoMinimal from $lib/components/foundations/logo after adding the registry item.'
		},
		{
			question: 'Do logos follow the theme?',
			answer:
				'Yes. Paths use fill-fg-primary so the mark follows the document theme, including .dark-mode.'
		}
	]}
/>
