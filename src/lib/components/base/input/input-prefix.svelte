<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cx } from '$lib/utils/cx';

	let {
		position: _position,
		isDisabled: _isDisabled,
		class: className,
		children,
		...rest
	}: HTMLAttributes<HTMLSpanElement> & {
		position?: 'leading' | 'trailing';
		isDisabled?: boolean;
		children?: Snippet;
	} = $props();
</script>

<span
	{...rest}
	class={cx(
		'flex text-tertiary shadow-xs ring-1 ring-border-primary ring-inset',
		'in-data-input-wrapper:in-data-leading:-mr-px in-data-input-wrapper:in-data-leading:rounded-l-lg',
		'in-data-input-wrapper:in-data-trailing:-ml-px in-data-input-wrapper:in-data-trailing:rounded-r-lg',
		'px-3 py-2 text-md',
		'in-data-input-wrapper:in-data-[input-size=sm]:px-3 in-data-input-wrapper:in-data-[input-size=sm]:py-2 in-data-input-wrapper:in-data-[input-size=sm]:text-sm',
		'in-data-input-wrapper:in-data-[input-size=lg]:py-2.5 in-data-input-wrapper:in-data-[input-size=lg]:pr-3 in-data-input-wrapper:in-data-[input-size=lg]:pl-3.5',
		className
	)}
>
	{@render children?.()}
</span>
