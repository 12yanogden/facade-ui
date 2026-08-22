<script lang="ts">
	import ProgressBarBase from './progress-bar-base.svelte';
	import type { ProgressBarWithTextProps } from './progress-indicators.types';

	let {
		value,
		min = 0,
		max = 100,
		valueFormatter,
		labelPosition,
		class: className,
		progressClassName
	}: ProgressBarWithTextProps = $props();

	const percentage = $derived(((value - min) * 100) / (max - min));
	const formattedValue = $derived(
		valueFormatter ? valueFormatter(value, percentage) : `${percentage.toFixed(0)}%`
	);
</script>

{#if labelPosition === 'right'}
	<div class="flex items-center gap-3">
		<ProgressBarBase {value} {min} {max} class={className} {progressClassName} />
		<span class="shrink-0 text-sm font-medium text-secondary tabular-nums">{formattedValue}</span>
	</div>
{:else if labelPosition === 'bottom'}
	<div class="flex flex-col items-end gap-2">
		<ProgressBarBase {value} {min} {max} class={className} {progressClassName} />
		<span class="text-sm font-medium text-secondary tabular-nums">{formattedValue}</span>
	</div>
{:else if labelPosition === 'top-floating'}
	<div class="relative flex flex-col items-end gap-2">
		<ProgressBarBase {value} {min} {max} class={className} {progressClassName} />
		<div
			style="left: {percentage}%"
			class="absolute -top-2 -translate-x-1/2 -translate-y-full rounded-lg bg-primary_alt px-3 py-2 shadow-lg ring-1 ring-secondary_alt"
		>
			<div class="text-xs font-semibold text-secondary tabular-nums">{formattedValue}</div>
		</div>
	</div>
{:else if labelPosition === 'bottom-floating'}
	<div class="relative flex flex-col items-end gap-2">
		<ProgressBarBase {value} {min} {max} class={className} {progressClassName} />
		<div
			style="left: {percentage}%"
			class="absolute -bottom-2 -translate-x-1/2 translate-y-full rounded-lg bg-primary_alt px-3 py-2 shadow-lg ring-1 ring-secondary_alt"
		>
			<div class="text-xs font-semibold text-secondary">{formattedValue}</div>
		</div>
	</div>
{:else}
	<ProgressBarBase {value} {min} {max} class={className} {progressClassName} />
{/if}
