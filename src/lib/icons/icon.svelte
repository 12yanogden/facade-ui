<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { SVGAttributes } from 'svelte/elements';
	import type { IconProps } from '$lib/icons/types';

	let {
		class: className,
		'data-icon': dataIcon,
		children,
		viewBox = '0 0 24 24',
		...rest
	}: IconProps & SVGAttributes<SVGSVGElement> & { children?: Snippet; viewBox?: string } = $props();
</script>

<svg
	{viewBox}
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	class={className}
	data-icon={dataIcon}
	{...rest}
>
	{@render children?.()}
</svg>
