<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cx } from '$lib/utils/cx';

	type PreviewTheme = 'light' | 'dark' | 'inherit';

	let {
		title,
		dark = false,
		theme,
		children
	}: {
		title?: string;
		/** Forced dark island. Kept so existing pages (`<Preview dark>`) stay isolated. */
		dark?: boolean;
		/**
		 * Token island. Defaults to `dark` when `dark` is set, otherwise `inherit`
		 * so examples follow the document theme toggle. Pass `light` or `dark`
		 * to force a local island.
		 */
		theme?: PreviewTheme;
		children: Snippet;
	} = $props();

	let mode = $derived<PreviewTheme>(theme ?? (dark ? 'dark' : 'inherit'));
	let modeClass = $derived(
		mode === 'inherit' ? undefined : mode === 'dark' ? 'dark-mode' : 'light-mode'
	);
</script>

<div class={cx('rounded-xl border border-secondary bg-primary p-6 text-primary', modeClass)}>
	{#if title}
		<h3 class="mb-4 text-sm font-semibold text-secondary">{title}</h3>
	{/if}
	<div class="flex flex-wrap gap-3">
		{@render children()}
	</div>
</div>
