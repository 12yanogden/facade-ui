<script lang="ts">
	import { BadgeGroup } from '$lib/components/base/badges';
	import Preview from '$lib/docs/preview.svelte';
	import PlaceholderIcon from '$lib/icons/placeholder.svelte';

	const colors = ['gray', 'brand', 'error', 'warning', 'success'] as const;
	const sizes = ['md', 'lg'] as const;
	const aligns = ['leading', 'trailing'] as const;
</script>

<svelte:head>
	<title>Badge groups — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Badge groups</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI badge groups: light (pill) and modern themes, leading or trailing addon, and
		gray, brand, error, warning, and success colors.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Light (pill)</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Leading and trailing">
			{#each aligns as align (align)}
				<span class="w-full text-xs font-medium text-tertiary">{align}</span>
				{#each colors as color (`${align}-${color}`)}
					<BadgeGroup addonText="New feature" {color} theme="light" {align}>
						Just launched
					</BadgeGroup>
				{/each}
			{/each}
		</Preview>
		<Preview title="Leading and trailing" dark={true}>
			{#each aligns as align (align)}
				<span class="w-full text-xs font-medium text-tertiary">{align}</span>
				{#each colors as color (`${align}-${color}`)}
					<BadgeGroup addonText="New feature" {color} theme="light" {align}>
						Just launched
					</BadgeGroup>
				{/each}
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Modern</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Leading and trailing">
			{#each aligns as align (align)}
				<span class="w-full text-xs font-medium text-tertiary">{align}</span>
				{#each colors as color (`${align}-${color}`)}
					<BadgeGroup addonText="New feature" {color} theme="modern" {align}>
						Just launched
					</BadgeGroup>
				{/each}
			{/each}
		</Preview>
		<Preview title="Leading and trailing" dark={true}>
			{#each aligns as align (align)}
				<span class="w-full text-xs font-medium text-tertiary">{align}</span>
				{#each colors as color (`${align}-${color}`)}
					<BadgeGroup addonText="New feature" {color} theme="modern" {align}>
						Just launched
					</BadgeGroup>
				{/each}
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="md and lg">
			{#each sizes as size (size)}
				<BadgeGroup addonText={size} color="brand" theme="light" {size}>Just launched</BadgeGroup>
				<BadgeGroup addonText={size} color="brand" theme="modern" {size}>Just launched</BadgeGroup>
			{/each}
		</Preview>
		<Preview title="md and lg" dark={true}>
			{#each sizes as size (size)}
				<BadgeGroup addonText={size} color="brand" theme="light" {size}>Just launched</BadgeGroup>
				<BadgeGroup addonText={size} color="brand" theme="modern" {size}>Just launched</BadgeGroup>
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Icons</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Default, custom, none">
			<BadgeGroup addonText="New feature" color="brand">Default arrow</BadgeGroup>
			<BadgeGroup addonText="New feature" color="brand" iconTrailing={PlaceholderIcon}>
				Custom icon
			</BadgeGroup>
			<BadgeGroup addonText="New feature" color="brand" iconTrailing={null}>No icon</BadgeGroup>
		</Preview>
		<Preview title="Default, custom, none" dark={true}>
			<BadgeGroup addonText="New feature" color="brand">Default arrow</BadgeGroup>
			<BadgeGroup addonText="New feature" color="brand" iconTrailing={PlaceholderIcon}>
				Custom icon
			</BadgeGroup>
			<BadgeGroup addonText="New feature" color="brand" iconTrailing={null}>No icon</BadgeGroup>
		</Preview>
	</div>
</div>
