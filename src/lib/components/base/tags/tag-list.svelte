<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cx } from '$lib/utils/cx';

	let {
		children,
		class: className,
		...rest
	}: HTMLAttributes<HTMLDivElement> & { children?: Snippet; class?: string } = $props();
</script>

<div {...rest} class={cx('flex flex-wrap gap-2', className)}>
	{@render children?.()}
</div>
