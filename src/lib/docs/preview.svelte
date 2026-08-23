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
		 * Token island. Defaults to `dark` when `dark` is set, otherwise `light`
		 * so a light card stays light even when `<html>` has `.dark-mode`.
		 * Use `inherit` to follow the document theme (no wrapper class).
		 */
		theme?: PreviewTheme;
		children: Snippet;
	} = $props();

	let mode = $derived<PreviewTheme>(theme ?? (dark ? 'dark' : 'light'));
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
