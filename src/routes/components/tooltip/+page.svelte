<script lang="ts">
	import { Button } from '$lib/components/base/buttons';
	import { Tooltip, TooltipTrigger } from '$lib/components/base/tooltip';
	import type { TooltipPlacement } from '$lib/components/base/tooltip';
	import Preview from '$lib/docs/preview.svelte';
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
	<title>Tooltip — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Tooltip</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI tooltip on Bits UI. Hover or focus the trigger to show a title, optional
		description, and optional arrow.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Default</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Default">
			<Tooltip title="This is a tooltip">
				<HelpCircle class="size-4 text-fg-quaternary" />
			</Tooltip>
		</Preview>
		<Preview title="Default" dark={true}>
			<Tooltip title="This is a tooltip">
				<HelpCircle class="size-4 text-fg-quaternary" />
			</Tooltip>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Supporting text</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Description">
			<Tooltip
				title="This is a tooltip"
				description="Tooltips are used to describe or identify an element. In most scenarios, tooltip help the user understand meaning, function or alt-text."
			>
				<HelpCircle class="size-4 text-fg-quaternary" />
			</Tooltip>
		</Preview>
		<Preview title="Description" dark={true}>
			<Tooltip
				title="This is a tooltip"
				description="Tooltips are used to describe or identify an element. In most scenarios, tooltip help the user understand meaning, function or alt-text."
			>
				<HelpCircle class="size-4 text-fg-quaternary" />
			</Tooltip>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Arrow</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Arrow">
			<Tooltip arrow title="This is a tooltip">
				<HelpCircle class="size-4 text-fg-quaternary" />
			</Tooltip>
		</Preview>
		<Preview title="Arrow" dark={true}>
			<Tooltip arrow title="This is a tooltip">
				<HelpCircle class="size-4 text-fg-quaternary" />
			</Tooltip>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Button trigger</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Button">
			<Tooltip title="Title" description="More" placement="top">
				{#snippet child({ props })}
					<Button {...props} color="secondary">Hover</Button>
				{/snippet}
			</Tooltip>
		</Preview>
		<Preview title="Button" dark={true}>
			<Tooltip title="Title" description="More" placement="top">
				{#snippet child({ props })}
					<Button {...props} color="secondary">Hover</Button>
				{/snippet}
			</Tooltip>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Placement</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Placement">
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
		</Preview>
		<Preview title="Placement" dark={true}>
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
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">TooltipTrigger</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Explicit trigger">
			<Tooltip title="This is a tooltip">
				<TooltipTrigger
					class="text-fg-quaternary transition duration-100 ease-linear hover:text-fg-quaternary_hover"
				>
					<HelpCircle class="size-4" />
				</TooltipTrigger>
			</Tooltip>
		</Preview>
		<Preview title="Explicit trigger" dark={true}>
			<Tooltip title="This is a tooltip">
				<TooltipTrigger
					class="text-fg-quaternary transition duration-100 ease-linear hover:text-fg-quaternary_hover"
				>
					<HelpCircle class="size-4" />
				</TooltipTrigger>
			</Tooltip>
		</Preview>
	</div>
</div>
