<script lang="ts">
	import { cx } from '$lib/utils/cx';
	import { sizes } from './progress-circles.styles';
	import type { ProgressCircleProps } from './progress-indicators.types';

	let { value, min = 0, max = 100, size, label, valueFormatter }: ProgressCircleProps = $props();

	const percentage = $derived(Math.round(((value - min) * 100) / (max - min)));
	const sizeConfig = $derived(sizes[size]);
	const diameter = $derived(2 * (sizeConfig.radius + sizeConfig.strokeWidth / 2));
	const viewBox = $derived(`0 0 ${diameter} ${diameter}`);
	const center = $derived(diameter / 2);
	const textPosition = $derived(label ? 'absolute text-center' : 'absolute text-primary');
	const strokeDashoffset = $derived(100 - percentage);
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
		<svg class="-rotate-90" width={diameter} height={diameter} {viewBox}>
			<circle
				class="stroke-bg-quaternary"
				cx={center}
				cy={center}
				r={sizeConfig.radius}
				fill="none"
				stroke-width={sizeConfig.strokeWidth}
				pathLength="100"
				stroke-dasharray="100"
				stroke-linecap="round"
			/>
			<circle
				class="stroke-fg-brand-primary"
				cx={center}
				cy={center}
				r={sizeConfig.radius}
				fill="none"
				stroke-width={sizeConfig.strokeWidth}
				pathLength="100"
				stroke-dasharray="100"
				stroke-linecap="round"
				stroke-dashoffset={strokeDashoffset}
			/>
		</svg>
		{#if label && size !== 'xxs'}
			<div class="absolute text-center">
				<div class={sizeConfig.labelClass}>{label}</div>
				<div class={sizeConfig.valueClass}>{displayValue}</div>
			</div>
		{:else}
			<span class={cx(textPosition, sizeConfig.valueClass)}>{displayValue}</span>
		{/if}
	</div>

	{#if label && size === 'xxs'}
		<div class={sizeConfig.labelClass}>{label}</div>
	{/if}
</div>
