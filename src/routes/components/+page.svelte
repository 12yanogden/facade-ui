<script lang="ts">
	import { baseCatalogCards } from '$lib/docs/catalog';
	import CatalogCard from '$lib/docs/catalog-card.svelte';
	import CatalogPreview from '$lib/docs/catalog-previews.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	const cards = baseCatalogCards();
</script>

<svelte:head>
	<title>Components — Facade UI</title>
</svelte:head>

<PageHeader
	title="Untitled UI Svelte components"
	badge={null}
	description="Facade UI is a collection of open-source Svelte 5 components built with Tailwind CSS and Bits UI. Everything you need to design and develop modern, beautiful interfaces—fast. Just copy, paste, and build."
/>

<section class="mt-12" aria-labelledby="base-components">
	<h2 id="base-components" class="text-lg font-semibold text-primary">Base components</h2>
	<p class="mt-2 max-w-3xl text-tertiary">
		Buttons, inputs, avatars—everything you need to design modern and beautiful apps and responsive
		web applications.
	</p>

	<div class="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
		{#each cards as item (item.id)}
			<CatalogCard {item}>
				{#if item.preview}
					<CatalogPreview id={item.id} />
				{/if}
			</CatalogCard>
		{/each}
	</div>
</section>
