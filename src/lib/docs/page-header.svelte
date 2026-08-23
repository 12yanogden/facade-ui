<script lang="ts">
	import { cx } from '$lib/utils/cx';
	import { slugifyHeading } from './catalog';

	let {
		title,
		description,
		badge = 'FREE',
		copyText,
		class: className
	}: {
		title: string;
		description?: string;
		badge?: string | null;
		copyText?: string;
		class?: string;
	} = $props();

	let copied = $state(false);
	let headingId = $derived(slugifyHeading(title));

	async function copySource() {
		if (!copyText || !navigator.clipboard) return;
		await navigator.clipboard.writeText(copyText);
		copied = true;
		window.setTimeout(() => {
			copied = false;
		}, 2000);
	}
</script>

<header class={cx('mb-8', className)}>
	<div class="flex flex-wrap items-center gap-3">
		<h1 id={headingId} class="text-display-sm font-semibold text-primary">{title}</h1>
		{#if badge}
			<span
				class="rounded-full bg-success-primary px-2 py-0.5 text-xs font-semibold text-success-primary"
			>
				{badge}
			</span>
		{/if}
		{#if copyText}
			<button
				type="button"
				class="ml-auto inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-secondary ring-1 ring-primary hover:bg-primary_hover"
				onclick={copySource}
			>
				<svg class="size-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
					<rect
						x="5.5"
						y="5.5"
						width="8"
						height="8"
						rx="1.5"
						stroke="currentColor"
						stroke-width="1.5"
					/>
					<path
						d="M3.5 10.5V3.5A1 1 0 0 1 4.5 2.5h7"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linecap="round"
					/>
				</svg>
				{copied ? 'Copied' : 'Copy'}
			</button>
		{/if}
	</div>
	{#if description}
		<p class="mt-4 max-w-3xl text-md text-tertiary">{description}</p>
	{/if}
</header>
