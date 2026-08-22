<script lang="ts">
	let { value, min = 0, max = 100 }: { value: number; min?: number; max?: number } = $props();

	const percentage = $derived(((value - min) * 100) / (max - min));
</script>

<div
	role="progressbar"
	aria-valuenow={value}
	aria-valuemin={min}
	aria-valuemax={max}
	class="relative flex w-max items-center justify-center"
>
	<span class="absolute text-sm font-medium text-primary">{percentage}%</span>
	<svg class="size-16 -rotate-90" viewBox="0 0 60 60">
		<circle class="stroke-bg-quaternary" cx="30" cy="30" r="26" fill="none" stroke-width="6" />
		<circle
			class="stroke-fg-brand-primary"
			style="stroke-dashoffset: calc(100 - {percentage})"
			cx="30"
			cy="30"
			r="26"
			fill="none"
			stroke-width="6"
			stroke-dasharray="100"
			pathLength="100"
			stroke-linecap="round"
		/>
	</svg>
</div>
