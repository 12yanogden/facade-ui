<script lang="ts">
	import { PlayButtonIcon } from '$lib/components/foundations/play-button-icon';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
</script>

<svelte:head>
	<title>Play button — Facade UI</title>
</svelte:head>

<PageHeader
	title="Play button"
	copyText="npx facade-ui add play-button-icon"
	description="Free and open-source Svelte play button icon built for modern applications and websites. A rounded play or pause control with a blurred background, styled with Tailwind CSS."
/>

<ExampleFrame>
	<div class="flex items-center gap-4 rounded-xl bg-secondary-solid p-6">
		<PlayButtonIcon />
		<PlayButtonIcon isPlaying />
	</div>
</ExampleFrame>

<InstallTabs item="play-button-icon" />

<ExampleFrame title="Play and pause">
	<div class="flex items-center gap-4 rounded-xl bg-secondary-solid p-6">
		<PlayButtonIcon />
		<PlayButtonIcon isPlaying />
	</div>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'How do I switch between play and pause?',
			answer:
				'Set isPlaying. When true, the control shows the pause icon. When false or omitted, it shows play.'
		},
		{
			question: 'How do I import the play button?',
			answer:
				'Import PlayButtonIcon from $lib/components/foundations/play-button-icon after adding the registry item.'
		},
		{
			question: 'How do I place it on a video still?',
			answer:
				'The control is a translucent white circle with backdrop blur. Overlay it on media. Pair it with a button or click handler in the parent.'
		}
	]}
/>
