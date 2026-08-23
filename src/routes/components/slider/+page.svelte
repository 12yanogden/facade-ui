<script lang="ts">
	import { Slider } from '$lib/components/base/slider';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	let single = $state(50);
	let range = $state([20, 70]);
	let bottom = $state(40);
	let floating = $state(65);
	let rangeFloating = $state([15, 55]);
</script>

<svelte:head>
	<title>Slider components — Facade UI</title>
</svelte:head>

<PageHeader
	title="Slider components"
	copyText="npx facade-ui add slider"
	description="Free and open-source Svelte slider components built for modern applications and websites. These sliders are built using Bits UI and styled with Tailwind CSS."
/>

<ExampleFrame>
	<div class="w-full max-w-xs">
		<Slider bind:value={single} />
	</div>
</ExampleFrame>

<InstallTabs item="slider" />

<section class="max-w-3xl">
	<h2 id="slider-examples" class="mt-10 text-lg font-semibold text-primary">Slider examples</h2>
	<p class="mt-2 text-tertiary">Below are examples and variations of this slider component:</p>
</section>

<ExampleFrame title="Default">
	<div class="w-full max-w-xs">
		<Slider bind:value={single} />
	</div>
</ExampleFrame>

<ExampleFrame title="Range">
	<div class="w-full max-w-xs">
		<Slider bind:value={range} />
	</div>
</ExampleFrame>

<ExampleFrame title="Bottom label">
	<div class="w-full max-w-xs pb-8">
		<Slider bind:value={bottom} labelPosition="bottom" />
	</div>
</ExampleFrame>

<ExampleFrame title="Top floating">
	<div class="w-full max-w-xs pt-10">
		<Slider bind:value={floating} labelPosition="top-floating" />
	</div>
</ExampleFrame>

<ExampleFrame title="Range with labels">
	<div class="w-full max-w-xs pt-10">
		<Slider bind:value={rangeFloating} labelPosition="top-floating" />
	</div>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'What label positions are available?',
			answer:
				'Sliders support default, bottom, and top-floating. Default hides the value label. Bottom places it under the thumb. Top-floating shows a small tooltip above the thumb.'
		},
		{
			question: 'How do I bind a slider value?',
			answer:
				'Use bind:value. Pass a number for a single thumb, or a number[] for a range. The component updates the bound value as the thumb moves.'
		},
		{
			question: 'Can I use a range slider?',
			answer:
				'Yes. Bind an array of two numbers. Each thumb is independently draggable, and labels follow the same labelPosition as a single slider.'
		},
		{
			question: 'How do I format the slider label?',
			answer:
				'Pass labelFormatter with a function that receives the thumb value and returns a string. The default formatter shows a percentage.'
		},
		{
			question: 'How do I disable a slider?',
			answer: 'Set isDisabled to true. This applies disabled styling and prevents thumb movement.'
		}
	]}
/>
