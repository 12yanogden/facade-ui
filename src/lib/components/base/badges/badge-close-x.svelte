<script lang="ts">
	import type { IconProps } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';

	let { class: className, 'data-icon': dataIcon }: IconProps = $props();
</script>

<svg
	viewBox="0 0 12 12"
	fill="none"
	stroke="currentColor"
	stroke-linecap="round"
	stroke-linejoin="round"
	class={cx(className)}
	data-icon={dataIcon}
	aria-hidden="true"
>
	<path d="M9 3 3 9" />
	<path d="M3 3l6 6" />
</svg>
