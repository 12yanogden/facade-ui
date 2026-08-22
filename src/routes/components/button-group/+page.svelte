<script lang="ts">
	import ButtonGroup from '$lib/components/base/button-group';
	import type { ButtonGroupSize } from '$lib/components/base/button-group';
	import Preview from '$lib/docs/preview.svelte';
	import PlaceholderIcon from '$lib/icons/placeholder.svelte';

	const sizes: ButtonGroupSize[] = ['sm', 'md', 'lg'];

	let sizeSelected = $state<string | undefined>('archive');
	let iconSelected = $state<string | undefined>('edit');
	let singleSelected = $state<string | undefined>('today');
	let multipleSelected = $state<string[]>(['today']);
</script>

<svelte:head>
	<title>Button group — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Button group</h1>
	<p class="mt-4 text-tertiary">
		Segmented control built from native
		<code class="text-secondary">&lt;button&gt;</code>
		toggles. Size comes from context (
		<code class="text-secondary">sm</code>
		,
		<code class="text-secondary">md</code>
		,
		<code class="text-secondary">lg</code>
		). Bind
		<code class="text-secondary">value</code>
		as a string (single) or string array (multiple).
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Sizes">
			{#each sizes as size (size)}
				<ButtonGroup {size} bind:value={sizeSelected}>
					<ButtonGroup.Item value="archive">Archive</ButtonGroup.Item>
					<ButtonGroup.Item value="edit">Edit</ButtonGroup.Item>
					<ButtonGroup.Item value="delete">Delete</ButtonGroup.Item>
				</ButtonGroup>
			{/each}
		</Preview>
		<Preview title="Sizes" dark={true}>
			{#each sizes as size (size)}
				<ButtonGroup {size} bind:value={sizeSelected}>
					<ButtonGroup.Item value="archive">Archive</ButtonGroup.Item>
					<ButtonGroup.Item value="edit">Edit</ButtonGroup.Item>
					<ButtonGroup.Item value="delete">Delete</ButtonGroup.Item>
				</ButtonGroup>
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Icons</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Leading, trailing, icon only">
			<ButtonGroup bind:value={iconSelected}>
				<ButtonGroup.Item value="archive" iconLeading={PlaceholderIcon}>Archive</ButtonGroup.Item>
				<ButtonGroup.Item value="edit" iconTrailing={PlaceholderIcon}>Edit</ButtonGroup.Item>
				<ButtonGroup.Item value="add" iconLeading={PlaceholderIcon} aria-label="Add" />
			</ButtonGroup>
		</Preview>
		<Preview title="Leading, trailing, icon only" dark={true}>
			<ButtonGroup bind:value={iconSelected}>
				<ButtonGroup.Item value="archive" iconLeading={PlaceholderIcon}>Archive</ButtonGroup.Item>
				<ButtonGroup.Item value="edit" iconTrailing={PlaceholderIcon}>Edit</ButtonGroup.Item>
				<ButtonGroup.Item value="add" iconLeading={PlaceholderIcon} aria-label="Add" />
			</ButtonGroup>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Selected state</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Single selection">
			<ButtonGroup bind:value={singleSelected}>
				<ButtonGroup.Item value="today">Today</ButtonGroup.Item>
				<ButtonGroup.Item value="tomorrow">Tomorrow</ButtonGroup.Item>
				<ButtonGroup.Item value="thisweek">This week</ButtonGroup.Item>
			</ButtonGroup>
		</Preview>
		<Preview title="Single selection" dark={true}>
			<ButtonGroup bind:value={singleSelected}>
				<ButtonGroup.Item value="today">Today</ButtonGroup.Item>
				<ButtonGroup.Item value="tomorrow">Tomorrow</ButtonGroup.Item>
				<ButtonGroup.Item value="thisweek">This week</ButtonGroup.Item>
			</ButtonGroup>
		</Preview>
		<Preview title="Multiple selection">
			<ButtonGroup selectionMode="multiple" bind:value={multipleSelected}>
				<ButtonGroup.Item value="today">Today</ButtonGroup.Item>
				<ButtonGroup.Item value="tomorrow">Tomorrow</ButtonGroup.Item>
				<ButtonGroup.Item value="thisweek">This week</ButtonGroup.Item>
			</ButtonGroup>
		</Preview>
		<Preview title="Multiple selection" dark={true}>
			<ButtonGroup selectionMode="multiple" bind:value={multipleSelected}>
				<ButtonGroup.Item value="today">Today</ButtonGroup.Item>
				<ButtonGroup.Item value="tomorrow">Tomorrow</ButtonGroup.Item>
				<ButtonGroup.Item value="thisweek">This week</ButtonGroup.Item>
			</ButtonGroup>
		</Preview>
	</div>
</div>
