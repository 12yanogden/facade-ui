<script lang="ts">
	import type { IconProps } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';

	let { class: className, 'data-icon': dataIcon }: IconProps = $props();
</script>

<svg
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	class={cx(className)}
	data-icon={dataIcon}
	aria-hidden="true"
>
	<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
	<circle cx="12" cy="7" r="4" />
</svg>
