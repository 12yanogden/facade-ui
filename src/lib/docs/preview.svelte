<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cx } from '$lib/utils/cx';

	let { title, dark, children }: { title?: string; dark?: boolean; children: Snippet } = $props();
</script>

<div class={cx('rounded-xl border border-secondary p-6', dark && 'dark-mode')}>
	<div class="bg-primary">
		{#if title}
			<h3 class="mb-4 text-sm font-semibold text-secondary">{title}</h3>
		{/if}
		<div class="flex flex-wrap gap-3">
			{@render children()}
		</div>
	</div>
</div>
