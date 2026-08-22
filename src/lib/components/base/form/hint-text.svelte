<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cx } from '$lib/utils/cx';

	let {
		isInvalid,
		size = 'md',
		children,
		class: className,
		...rest
	}: HTMLAttributes<HTMLParagraphElement> & {
		isInvalid?: boolean;
		size?: 'sm' | 'md';
		children?: Snippet;
	} = $props();
</script>

<p
	data-slot={isInvalid ? 'errorMessage' : 'description'}
	class={cx(
		'text-sm text-tertiary',
		size === 'sm' && 'text-xs',
		'in-data-[input-size=sm]:text-xs',
		isInvalid && 'text-error-primary',
		'group-invalid:text-error-primary',
		className
	)}
	{...rest}
>
	{@render children?.()}
</p>
