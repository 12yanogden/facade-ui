<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cx } from '$lib/utils/cx';
	import { slugifyHeading } from './catalog';

	let {
		title,
		id,
		padded = true,
		center = true,
		class: className,
		children
	}: {
		title?: string;
		id?: string;
		padded?: boolean;
		center?: boolean;
		class?: string;
		children: Snippet;
	} = $props();

	let headingId = $derived(id ?? (title ? slugifyHeading(title) : undefined));
</script>

<section class="mt-10" aria-labelledby={headingId}>
	{#if title}
		<h2 id={headingId} class="text-lg font-semibold text-primary">{title}</h2>
	{/if}
	<div
		class={cx(
			'mt-4 min-h-48 rounded-xl border border-secondary bg-primary',
			padded && 'p-6 md:p-8',
			center && 'flex flex-wrap items-center justify-center gap-3',
			!center && 'flex flex-col gap-4',
			className
		)}
	>
		{@render children()}
	</div>
</section>
