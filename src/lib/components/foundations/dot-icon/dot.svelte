<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';

	const sizes = {
		sm: {
			wh: 8,
			c: 4,
			r: 2.5
		},
		md: {
			wh: 10,
			c: 5,
			r: 4
		}
	};

	let { size = 'md', ...rest }: SVGAttributes<SVGSVGElement> & { size?: 'sm' | 'md' } = $props();

	let dims = $derived(sizes[size]);
</script>

<svg width={dims.wh} height={dims.wh} viewBox="0 0 {dims.wh} {dims.wh}" fill="none" {...rest}>
	<circle cx={dims.c} cy={dims.c} r={dims.r} fill="currentColor" stroke="currentColor" />
</svg>
