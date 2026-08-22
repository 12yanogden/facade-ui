<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';
	import { cx } from '$lib/utils/cx';

	const sizes = {
		sm: { wh: 8, c: 4, r: 2.5 },
		md: { wh: 10, c: 5, r: 4 }
	};

	let {
		size = 'md',
		class: className,
		...rest
	}: SVGAttributes<SVGSVGElement> & { size?: 'sm' | 'md'; class?: string } = $props();

	let dims = $derived(sizes[size]);
</script>

<svg
	width={dims.wh}
	height={dims.wh}
	viewBox="0 0 {dims.wh} {dims.wh}"
	fill="none"
	class={cx(className)}
	aria-hidden="true"
	{...rest}
>
	<circle cx={dims.c} cy={dims.c} r={dims.r} fill="currentColor" stroke="currentColor" />
</svg>
