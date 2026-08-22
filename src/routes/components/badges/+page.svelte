<script lang="ts">
	import { Badge, BadgeGroup, filledColors } from '$lib/components/base/badges';
	import type { BadgeColors, BadgeTypes } from '$lib/components/base/badges';
	import Preview from '$lib/docs/preview.svelte';
	import PlaceholderIcon from '$lib/icons/placeholder.svelte';

	const colors = Object.keys(filledColors) as BadgeColors[];
	const types: BadgeTypes[] = ['pill-color', 'color', 'modern'];
	const sizes = ['sm', 'md', 'lg'] as const;
</script>

<svelte:head>
	<title>Badges — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Badges</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI badges: pill-color, color, and modern types with sizes, colors, dots, icons, flags,
		and close.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Types</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Types">
			{#each types as type (type)}
				<Badge {type} color="brand">{type}</Badge>
			{/each}
		</Preview>
		<Preview title="Types" dark={true}>
			{#each types as type (type)}
				<Badge {type} color="brand">{type}</Badge>
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Sizes">
			{#each sizes as size (size)}
				<Badge {size} color="brand">{size}</Badge>
			{/each}
		</Preview>
		<Preview title="Sizes" dark={true}>
			{#each sizes as size (size)}
				<Badge {size} color="brand">{size}</Badge>
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Colors</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Colors">
			{#each colors as color (color)}
				<Badge {color}>{color}</Badge>
			{/each}
		</Preview>
		<Preview title="Colors" dark={true}>
			{#each colors as color (color)}
				<Badge {color}>{color}</Badge>
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Addons</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Dot, icon, flag, close">
			<Badge color="success" dot>Online</Badge>
			<Badge color="brand" iconLeading={PlaceholderIcon}>Leading</Badge>
			<Badge color="gray" iconTrailing={PlaceholderIcon}>Trailing</Badge>
			<Badge color="gray" flag="AU">Australia</Badge>
			<Badge color="error" onClose={() => undefined}>Removable</Badge>
		</Preview>
		<Preview title="Dot, icon, flag, close" dark={true}>
			<Badge color="success" dot>Online</Badge>
			<Badge color="brand" iconLeading={PlaceholderIcon}>Leading</Badge>
			<Badge color="gray" iconTrailing={PlaceholderIcon}>Trailing</Badge>
			<Badge color="gray" flag="AU">Australia</Badge>
			<Badge color="error" onClose={() => undefined}>Removable</Badge>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Badge group</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Light and modern">
			<BadgeGroup addonText="New feature" color="brand">Just launched</BadgeGroup>
			<BadgeGroup addonText="New feature" color="success" theme="modern" align="trailing">
				Just launched
			</BadgeGroup>
		</Preview>
		<Preview title="Light and modern" dark={true}>
			<BadgeGroup addonText="New feature" color="brand">Just launched</BadgeGroup>
			<BadgeGroup addonText="New feature" color="success" theme="modern" align="trailing">
				Just launched
			</BadgeGroup>
		</Preview>
	</div>
</div>
