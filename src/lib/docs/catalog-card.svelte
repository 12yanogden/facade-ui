<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cx } from '$lib/utils/cx';
	import type { CatalogItem } from './catalog';

	let {
		item,
		children
	}: {
		item: CatalogItem;
		children?: Snippet;
	} = $props();
</script>

<article
	class="flex flex-col overflow-hidden rounded-xl border border-secondary bg-primary transition duration-100 ease-linear hover:bg-primary_hover"
>
	<div
		class={cx(
			'pointer-events-none flex min-h-36 items-center justify-center overflow-hidden border-b border-secondary bg-secondary px-4 py-6',
			!children && 'min-h-24'
		)}
	>
		{#if children}
			<div class="scale-90">{@render children()}</div>
		{:else}
			<span class="text-sm text-tertiary">View docs</span>
		{/if}
	</div>
	<a href={item.href} class="flex flex-col gap-1 px-4 py-3">
		<p class="text-sm font-semibold text-primary">{item.label}</p>
		{#if item.hint}
			<p class="text-xs text-tertiary">{item.hint}</p>
		{/if}
	</a>
</article>
