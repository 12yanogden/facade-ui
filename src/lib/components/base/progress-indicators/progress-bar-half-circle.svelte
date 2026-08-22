<script lang="ts">
	import { cx } from '$lib/utils/cx';
	import { sizes } from './progress-circles.styles';
	import type { ProgressCircleProps } from './progress-indicators.types';

	let { value, min = 0, max = 100, size, label, valueFormatter }: ProgressCircleProps = $props();

	const percentage = $derived(Math.round(((value - min) * 100) / (max - min)));
	const sizeConfig = $derived(sizes[size]);
	const width = $derived(2 * (sizeConfig.radius + sizeConfig.strokeWidth / 2));
	const height = $derived(sizeConfig.radius + sizeConfig.strokeWidth);
	const viewBox = $derived(`0 0 ${width} ${height}`);
	const centerY = $derived(sizeConfig.radius + sizeConfig.strokeWidth / 2);
	const strokeDashoffset = $derived(-50 - (100 - percentage) / 2);
	const displayValue = $derived(
		valueFormatter ? valueFormatter(value, percentage) : `${percentage}%`
	);
</script>

<div class="flex flex-col items-center gap-0.5">
	<div
		role="progressbar"
		aria-valuenow={value}
		aria-valuemin={min}
		aria-valuemax={max}
		class="relative flex w-max items-center justify-center"
	>
		<svg {width} {height} {viewBox}>
			<circle
				class="stroke-bg-quaternary"
				cx="50%"
				cy={centerY}
				r={sizeConfig.radius}
				fill="none"
				stroke-width={sizeConfig.strokeWidth}
				pathLength="100"
				stroke-dasharray="100"
				stroke-dashoffset="-50"
				stroke-linecap="round"
			/>
			<circle
				class="origin-center -scale-x-100 stroke-fg-brand-primary"
				cx="50%"
				cy={centerY}
				r={sizeConfig.radius}
				fill="none"
				stroke-width={sizeConfig.strokeWidth}
				pathLength="100"
				stroke-dasharray="100"
				stroke-dashoffset={strokeDashoffset}
				stroke-linecap="round"
			/>
		</svg>

		{#if label && size !== 'xxs'}
			<div class={sizeConfig.halfCircleTextPosition}>
				<div class={sizeConfig.labelClass}>{label}</div>
				<div class={sizeConfig.valueClass}>{displayValue}</div>
			</div>
		{:else}
			<span class={cx(sizeConfig.halfCircleTextPosition, sizeConfig.valueClass)}>
				{displayValue}
			</span>
		{/if}
	</div>

	{#if label && size === 'xxs'}
		<div class={sizeConfig.labelClass}>{label}</div>
	{/if}
</div>
