<script lang="ts">
	import {
		CircleProgressBar,
		ProgressBar,
		ProgressBarCircle,
		ProgressBarHalfCircle,
		type ProgressCircleSize
	} from '$lib/components/base/progress-indicators';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	const circleSizes: ProgressCircleSize[] = ['xxs', 'xs', 'sm'];
</script>

<svelte:head>
	<title>Progress indicator components — Facade UI</title>
</svelte:head>

<PageHeader
	title="Progress indicator components"
	copyText="npx facade-ui add progress-indicators"
	description="Free and open-source Svelte progress indicator components built for modern applications and websites. These progress indicators are built using Bits UI patterns and styled with Tailwind CSS."
/>

<ExampleFrame>
	<div class="w-full max-w-xs">
		<ProgressBar value={40} />
	</div>
</ExampleFrame>

<InstallTabs item="progress-indicators" />

<section class="max-w-3xl">
	<h2 id="progress-indicator-examples" class="mt-10 text-lg font-semibold text-primary">
		Progress indicator examples
	</h2>
	<p class="mt-2 text-tertiary">
		Below are examples and variations of this progress indicator component:
	</p>
</section>

<ExampleFrame title="Default">
	<div class="w-full max-w-xs">
		<ProgressBar value={40} />
	</div>
</ExampleFrame>

<ExampleFrame title="Text right">
	<div class="w-full max-w-xs">
		<ProgressBar value={40} labelPosition="right" />
	</div>
</ExampleFrame>

<ExampleFrame title="Text bottom">
	<div class="w-full max-w-xs">
		<ProgressBar value={40} labelPosition="bottom" />
	</div>
</ExampleFrame>

<ExampleFrame title="Text top floating">
	<div class="w-full max-w-xs pt-12">
		<ProgressBar value={40} labelPosition="top-floating" />
	</div>
</ExampleFrame>

<ExampleFrame title="Text bottom floating">
	<div class="w-full max-w-xs pb-12">
		<ProgressBar value={40} labelPosition="bottom-floating" />
	</div>
</ExampleFrame>

<ExampleFrame title="Circle progress bar">
	{#each circleSizes as size (size)}
		<ProgressBarCircle {size} value={40} />
	{/each}
</ExampleFrame>

<ExampleFrame title="Circle progress bar label">
	<ProgressBarCircle size="xxs" label="Users" value={40} />
	<ProgressBarCircle size="xs" label="Active users" value={40} />
	<ProgressBarCircle size="sm" label="Active users" value={40} />
</ExampleFrame>

<ExampleFrame title="Half circle progress bar">
	{#each circleSizes as size (size)}
		<ProgressBarHalfCircle {size} value={40} />
	{/each}
</ExampleFrame>

<ExampleFrame title="Half circle progress bar label">
	<ProgressBarHalfCircle size="xxs" label="Users" value={40} />
	<ProgressBarHalfCircle size="xs" label="Active users" value={40} />
	<ProgressBarHalfCircle size="sm" label="Active users" value={40} />
</ExampleFrame>

<ExampleFrame title="Simple circle">
	<CircleProgressBar value={40} />
</ExampleFrame>

<Faq
	items={[
		{
			question: 'What label positions are available for progress bars?',
			answer:
				'ProgressBar supports right, bottom, top-floating, and bottom-floating. Omit labelPosition to show the bar without a value label.'
		},
		{
			question: 'What sizes are available for circle progress bars?',
			answer:
				'ProgressBarCircle and ProgressBarHalfCircle support xxs, xs, sm, md, and lg. Pass size on the component.'
		},
		{
			question: 'How do I format the progress value?',
			answer:
				'Pass valueFormatter. It receives the raw value and the percentage, and can return a string or number. The default formatter shows a percentage.'
		},
		{
			question: 'What is the difference between ProgressBarCircle and CircleProgressBar?',
			answer:
				'ProgressBarCircle is the Untitled UI circle with sizes and an optional label. CircleProgressBar is a simpler fixed-size circle with the percentage in the center.'
		},
		{
			question: 'Can I set a custom min and max?',
			answer:
				'Yes. Pass min and max on any progress indicator. Value is mapped to a percentage between those bounds. The defaults are 0 and 100.'
		}
	]}
/>
