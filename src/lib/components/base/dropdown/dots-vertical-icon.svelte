<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';

	let { class: className, ...rest }: SVGAttributes<SVGSVGElement> = $props();
</script>

<svg
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	class={className}
	{...rest}
>
	<circle cx="12" cy="5" r="1" fill="currentColor" />
	<circle cx="12" cy="12" r="1" fill="currentColor" />
	<circle cx="12" cy="19" r="1" fill="currentColor" />
</svg>
