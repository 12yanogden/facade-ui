<script lang="ts">
	import { cx } from '$lib/utils/cx';
	import type { ProgressBarProps } from './progress-indicators.types';

	let {
		value,
		min = 0,
		max = 100,
		class: className,
		progressClassName
	}: ProgressBarProps = $props();

	const percentage = $derived(((value - min) * 100) / (max - min));
</script>

<div
	role="progressbar"
	aria-valuenow={value}
	aria-valuemin={min}
	aria-valuemax={max}
	class={cx('h-2 w-full overflow-hidden rounded-md bg-quaternary', className)}
>
	<div
		style="transform: translateX(-{100 - percentage}%)"
		class={cx(
			'size-full rounded-md bg-fg-brand-primary transition duration-75 ease-linear',
			progressClassName
		)}
	></div>
</div>
