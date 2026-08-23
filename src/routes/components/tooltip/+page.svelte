<script lang="ts">
	import { Button } from '$lib/components/base/buttons';
	import { Tooltip, TooltipTrigger } from '$lib/components/base/tooltip';
	import type { TooltipPlacement } from '$lib/components/base/tooltip';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
	import HelpCircle from '$lib/icons/help-circle.svelte';

	const placements: { label: string; value: TooltipPlacement }[] = [
		{ label: 'Top left', value: 'top left' },
		{ label: 'Top', value: 'top' },
		{ label: 'Top right', value: 'top right' },
		{ label: 'Bottom left', value: 'bottom left' },
		{ label: 'Bottom', value: 'bottom' },
		{ label: 'Bottom right', value: 'bottom right' },
		{ label: 'Left', value: 'left' },
		{ label: 'Right', value: 'right' }
	];
</script>

<svelte:head>
	<title>Tooltips — Facade UI</title>
</svelte:head>

<PageHeader
	title="Tooltip components"
	copyText="npx facade-ui add tooltip"
	description="Free and open-source Svelte tooltips built with Bits UI and Tailwind CSS."
/>

<ExampleFrame>
	<Tooltip title="This is a tooltip">
		<HelpCircle class="size-4 text-fg-quaternary" />
	</Tooltip>
</ExampleFrame>

<InstallTabs item="tooltip" />

<section class="max-w-3xl">
	<h2 id="tooltip-examples" class="mt-10 text-lg font-semibold text-primary">Tooltip examples</h2>
	<p class="mt-2 text-tertiary">Below are examples and variations of this tooltip component:</p>
</section>

<section class="max-w-3xl">
	<h2 id="default" class="mt-10 text-lg font-semibold text-primary">Default</h2>
	<p class="mt-3 text-tertiary">
		Tooltips are used to display additional information when hovering over an element. This is how
		our tooltip component looks by default:
	</p>
</section>

<ExampleFrame>
	<Tooltip title="This is a tooltip">
		<HelpCircle class="size-4 text-fg-quaternary" />
	</Tooltip>
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="with-arrow" class="mt-10 text-lg font-semibold text-primary">With arrow</h2>
	<p class="mt-3 text-tertiary">
		You can add an arrow to the tooltip by passing the
		<code class="text-secondary">arrow</code>
		boolean prop to the
		<code class="text-secondary">Tooltip</code>
		component. This will add an arrow to the tooltip that points to the element being hovered over.
	</p>
</section>

<ExampleFrame>
	<Tooltip arrow title="This is a tooltip">
		<HelpCircle class="size-4 text-fg-quaternary" />
	</Tooltip>
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="with-supporting-text" class="mt-10 text-lg font-semibold text-primary">
		With supporting text
	</h2>
	<p class="mt-3 text-tertiary">
		In situations where you want to provide more context for the tooltip, you can pass a
		<code class="text-secondary">description</code>
		to the
		<code class="text-secondary">Tooltip</code>
		component. This will display the description below the tooltip title.
	</p>
</section>

<ExampleFrame>
	<Tooltip
		title="This is a tooltip"
		description="Tooltips are used to describe or identify an element. In most scenarios, tooltip help the user understand meaning, function or alt-text."
	>
		<HelpCircle class="size-4 text-fg-quaternary" />
	</Tooltip>
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="placements" class="mt-10 text-lg font-semibold text-primary">Placements</h2>
	<p class="mt-3 text-tertiary">
		Since our tooltip component is built with Bits UI, it supports Untitled UI placement strings
		mapped to floating
		<code class="text-secondary">side</code>
		and
		<code class="text-secondary">align</code>. Set
		<code class="text-secondary">placement</code>
		on
		<code class="text-secondary">Tooltip</code>.
	</p>
</section>

<ExampleFrame class="w-full">
	<div class="grid w-full grid-cols-3 gap-8">
		{#each placements as side (side.value)}
			<div class="flex flex-col items-center justify-center gap-1 text-center">
				<Tooltip placement={side.value} title="This is a tooltip">
					<HelpCircle class="size-4 text-fg-quaternary" />
				</Tooltip>
				<span class="text-xs whitespace-nowrap text-secondary">{side.label}</span>
			</div>
		{/each}
	</div>
</ExampleFrame>

<ExampleFrame title="Button trigger">
	<Tooltip title="Title" description="More" placement="top">
		{#snippet child({ props })}
			<Button {...props} color="secondary">Hover</Button>
		{/snippet}
	</Tooltip>
</ExampleFrame>

<ExampleFrame title="TooltipTrigger">
	<Tooltip title="This is a tooltip">
		<TooltipTrigger
			class="text-fg-quaternary transition duration-100 ease-linear hover:text-fg-quaternary_hover"
		>
			<HelpCircle class="size-4" />
		</TooltipTrigger>
	</Tooltip>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'How do I show a tooltip on hover or focus?',
			answer:
				'Wrap the trigger in Tooltip and pass title. Hover or keyboard focus on the trigger opens the overlay. Bits UI manages delay, focus, and dismiss.'
		},
		{
			question: 'How do I add an arrow to a tooltip?',
			answer: 'Set the arrow boolean prop on Tooltip. The arrow points at the trigger.'
		},
		{
			question: 'How do I add supporting text?',
			answer:
				'Pass description for body copy under the title. Both title and description accept a string or a snippet.'
		},
		{
			question: 'What placements are available?',
			answer:
				'Use placement with values such as top, bottom, left, right, and combinations like top left or bottom right. The default is top.'
		},
		{
			question: 'How do I attach a tooltip to a button?',
			answer:
				'Pass a child snippet and spread the snippet props onto Button. That keeps Bits UI trigger behavior on the button without wrapping it in an extra control.'
		},
		{
			question: 'When should I use TooltipTrigger?',
			answer:
				'Use TooltipTrigger when you want an explicit trigger element instead of wrapping children. Pass class and any trigger attributes you need.'
		},
		{
			question: 'How do I disable a tooltip?',
			answer: 'Set isDisabled on Tooltip. The overlay will not open on hover or focus.'
		}
	]}
/>
