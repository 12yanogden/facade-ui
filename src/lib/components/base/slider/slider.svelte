<script lang="ts">
	import { Slider as SliderPrimitive } from 'bits-ui';
	import type { SliderSingleRootProps } from 'bits-ui';
	import { cx } from '$lib/utils/cx';
	import { styles, trackStyles, type SliderLabelPosition } from './slider.styles';

	type Props = {
		value?: number | number[];
		min?: number;
		max?: number;
		minValue?: number;
		maxValue?: number;
		labelPosition?: SliderLabelPosition;
		labelFormatter?: (value: number) => string;
		isDisabled?: boolean;
		class?: string;
	} & Omit<
		SliderSingleRootProps,
		| 'type'
		| 'value'
		| 'min'
		| 'max'
		| 'disabled'
		| 'children'
		| 'child'
		| 'class'
		| 'thumbPositioning'
		| 'onValueChange'
		| 'onValueCommit'
	>;

	let {
		value = $bindable(0),
		min,
		max,
		minValue,
		maxValue,
		labelPosition = 'default',
		labelFormatter,
		isDisabled = false,
		class: className,
		...rest
	}: Props = $props();

	const resolvedMin = $derived(min ?? minValue ?? 0);
	const resolvedMax = $derived(max ?? maxValue ?? 100);
	const isRange = $derived(Array.isArray(value));

	const fill = $derived.by(() => {
		const values = Array.isArray(value) ? value : [value];
		const span = resolvedMax - resolvedMin;
		if (span === 0) return { left: 0, width: 0 };
		if (values.length === 1) {
			return { left: 0, width: ((values[0] - resolvedMin) / span) * 100 };
		}
		const left = ((Math.min(...values) - resolvedMin) / span) * 100;
		return {
			left,
			width: ((Math.max(...values) - resolvedMin) / span) * 100 - left
		};
	});

	const defaultFormat = new Intl.NumberFormat(undefined, {
		style: 'percent',
		maximumFractionDigits: 0
	});

	function formatThumb(thumbValue: number): string {
		if (labelFormatter) return labelFormatter(thumbValue);
		return defaultFormat.format(thumbValue / 100);
	}

	const rootClass = $derived(cx(trackStyles.root, 'block', className));
	const thumbClass = $derived(
		cx(
			trackStyles.thumb,
			'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring',
			'data-active:cursor-grabbing'
		)
	);
</script>

{#snippet track(thumbItems: { value: number; index: number }[])}
	<span class={trackStyles.rail}></span>
	<span class={trackStyles.fill} style="left: {fill.left}%; width: {fill.width}%"></span>
	{#each thumbItems as thumb (thumb.index)}
		<SliderPrimitive.Thumb index={thumb.index} class={thumbClass}>
			<span class={cx('whitespace-nowrap', styles[labelPosition])}>{formatThumb(thumb.value)}</span>
		</SliderPrimitive.Thumb>
	{/each}
{/snippet}

{#if isRange}
	<SliderPrimitive.Root
		{...rest}
		type="multiple"
		value={value as number[]}
		onValueChange={(next) => {
			value = next;
		}}
		min={resolvedMin}
		max={resolvedMax}
		disabled={isDisabled}
		thumbPositioning="exact"
		class={rootClass}
	>
		{#snippet children({ thumbItems })}
			{@render track(thumbItems)}
		{/snippet}
	</SliderPrimitive.Root>
{:else}
	<SliderPrimitive.Root
		{...rest}
		type="single"
		value={value as number}
		onValueChange={(next) => {
			value = next;
		}}
		min={resolvedMin}
		max={resolvedMax}
		disabled={isDisabled}
		thumbPositioning="exact"
		class={rootClass}
	>
		{#snippet children({ thumbItems })}
			{@render track(thumbItems)}
		{/snippet}
	</SliderPrimitive.Root>
{/if}
