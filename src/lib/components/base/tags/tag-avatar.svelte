<script lang="ts">
	import type { HTMLImgAttributes } from 'svelte/elements';
	import { cx } from '$lib/utils/cx';

	let {
		src,
		alt,
		contrastBorder = true,
		class: className
	}: HTMLImgAttributes & { contrastBorder?: boolean; class?: string } = $props();

	let failedSrc = $state<string | null>(null);
	let canShowImage = $derived(Boolean(src && failedSrc !== src));
</script>

<div
	class={cx(
		'relative inline-flex size-4 shrink-0 items-center justify-center overflow-hidden rounded-full bg-tertiary',
		contrastBorder && 'outline-[0.5px] -outline-offset-[0.5px] outline-black/16',
		className
	)}
>
	{#if canShowImage && src}
		<img
			data-avatar-img
			class="size-full object-cover"
			{src}
			{alt}
			onerror={() => {
				failedSrc = src;
			}}
		/>
	{:else}
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2.25"
			stroke-linecap="round"
			stroke-linejoin="round"
			class="size-3 text-fg-quaternary"
			aria-hidden="true"
		>
			<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
			<circle cx="12" cy="7" r="4" />
		</svg>
	{/if}
</div>
