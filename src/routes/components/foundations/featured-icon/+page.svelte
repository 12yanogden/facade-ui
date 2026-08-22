<script lang="ts">
	import { FeaturedIcon } from '$lib/components/foundations/featured-icon';
	import type {
		FeaturedIconColor,
		FeaturedIconSize,
		FeaturedIconTheme
	} from '$lib/components/foundations/featured-icon';
	import Preview from '$lib/docs/preview.svelte';
	import PlaceholderIcon from '$lib/icons/placeholder.svelte';

	const themes: FeaturedIconTheme[] = [
		'light',
		'gradient',
		'dark',
		'modern',
		'modern-neue',
		'outline'
	];
	const sizes: FeaturedIconSize[] = ['sm', 'md', 'lg', 'xl'];
	const colors: FeaturedIconColor[] = ['brand', 'gray', 'error', 'warning', 'success'];
</script>

<svelte:head>
	<title>Featured icon — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Featured icon</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI featured icon themes, sizes, and colors. Pass an
		<code class="text-secondary">icon</code>
		component or snippet.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Themes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Themes">
			{#each themes as theme (theme)}
				<FeaturedIcon {theme} icon={PlaceholderIcon} />
			{/each}
		</Preview>
		<Preview title="Themes" dark={true}>
			{#each themes as theme (theme)}
				<FeaturedIcon {theme} icon={PlaceholderIcon} />
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Sizes">
			{#each sizes as size (size)}
				<FeaturedIcon {size} icon={PlaceholderIcon} />
			{/each}
		</Preview>
		<Preview title="Sizes" dark={true}>
			{#each sizes as size (size)}
				<FeaturedIcon {size} icon={PlaceholderIcon} />
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Colors</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Colors">
			{#each colors as color (color)}
				<FeaturedIcon {color} icon={PlaceholderIcon} />
			{/each}
		</Preview>
		<Preview title="Colors" dark={true}>
			{#each colors as color (color)}
				<FeaturedIcon {color} icon={PlaceholderIcon} />
			{/each}
		</Preview>
	</div>
</div>
