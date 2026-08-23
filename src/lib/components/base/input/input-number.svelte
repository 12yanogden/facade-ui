<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { Button } from '$lib/components/base/buttons';
	import { HintText, Label } from '$lib/components/base/form';
	import ChevronDown from '$lib/icons/generated/chevron-down.svelte';
	import ChevronUp from '$lib/icons/generated/chevron-up.svelte';
	import Minus from '$lib/icons/generated/minus.svelte';
	import Plus from '$lib/icons/generated/plus.svelte';
	import { cx } from '$lib/utils/cx';
	import { numberStyles, type InputNumberOrientation, type InputSize } from './input.styles';
	import TextField from './text-field.svelte';

	const uid = $props.id();

	let {
		size = 'md',
		orientation = 'vertical',
		label,
		hint,
		isInvalid,
		isDisabled,
		isRequired,
		hideRequiredIndicator,
		placeholder,
		value = $bindable<number | undefined>(undefined),
		min,
		max,
		step = 1,
		id,
		class: className,
		inputClassName,
		wrapperClassName,
		disabled: _disabled,
		required: _required,
		type: _type,
		...rest
	}: Omit<HTMLInputAttributes, 'size' | 'value'> & {
		size?: InputSize;
		orientation?: InputNumberOrientation;
		label?: string | Snippet;
		hint?: string | Snippet;
		isInvalid?: boolean;
		isDisabled?: boolean;
		isRequired?: boolean;
		hideRequiredIndicator?: boolean;
		value?: number;
		inputClassName?: string;
		wrapperClassName?: string;
	} = $props();

	let inputId = $derived(id ?? `${uid}-input`);
	let showRequired = $derived(hideRequiredIndicator ? false : isRequired);
	let disabled = $derived(Boolean(isDisabled));
	let invalid = $derived(Boolean(isInvalid));
	let sizeStyles = $derived(numberStyles.sizes[size]);
	let stepAmount = $derived(typeof step === 'number' ? step : Number(step) || 1);
	let minNum = $derived(min === undefined || min === '' ? undefined : Number(min));
	let maxNum = $derived(max === undefined || max === '' ? undefined : Number(max));
	let atMin = $derived(minNum !== undefined && value !== undefined && value <= minNum);
	let atMax = $derived(maxNum !== undefined && value !== undefined && value >= maxNum);

	function clamp(next: number) {
		if (minNum !== undefined && next < minNum) return minNum;
		if (maxNum !== undefined && next > maxNum) return maxNum;
		return next;
	}

	function stepBy(direction: 1 | -1) {
		if (disabled) return;
		const fallback = direction === 1 ? (minNum ?? 0) : (maxNum ?? 0);
		const base = value ?? fallback;
		value = clamp(base + direction * stepAmount);
	}
</script>

<TextField
	{size}
	{isDisabled}
	{isInvalid}
	{isRequired}
	class={className}
	aria-label={!label ? placeholder : undefined}
>
	{#if label}
		<Label for={inputId} isRequired={showRequired} {isInvalid}>
			{#if typeof label === 'string'}
				{label}
			{:else}
				{@render label()}
			{/if}
		</Label>
	{/if}

	<div
		class={cx(
			numberStyles.common.wrapper,
			disabled && 'cursor-not-allowed opacity-50 in-data-input-wrapper:opacity-100',
			invalid && 'outline-error_subtle',
			invalid && 'focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-error',
			wrapperClassName
		)}
		data-invalid={invalid || undefined}
		data-disabled={disabled || undefined}
	>
		{#if orientation === 'horizontal'}
			<Button
				{size}
				color="tertiary"
				iconLeading={Minus}
				isDisabled={disabled || atMin}
				aria-label="Decrement"
				class="static h-full rounded-r-none"
				onclick={() => stepBy(-1)}
			/>
		{/if}

		<input
			{...rest}
			id={inputId}
			bind:value
			type="number"
			{placeholder}
			{min}
			{max}
			{step}
			{disabled}
			required={Boolean(isRequired)}
			aria-invalid={invalid || undefined}
			inputmode="decimal"
			class={cx(
				numberStyles.common.input,
				sizeStyles.root,
				orientation === 'horizontal' && 'text-center',
				inputClassName
			)}
		/>

		{#if orientation === 'horizontal'}
			<Button
				{size}
				color="tertiary"
				iconLeading={Plus}
				isDisabled={disabled || atMax}
				aria-label="Increment"
				class="static h-full rounded-l-none"
				onclick={() => stepBy(1)}
			/>
		{/if}

		{#if orientation === 'vertical'}
			<div class={cx(numberStyles.common.verticalRail, sizeStyles.rail)}>
				<button
					type="button"
					aria-label="Increment"
					disabled={disabled || atMax}
					onclick={() => stepBy(1)}
					class={numberStyles.common.verticalButton}
				>
					<ChevronUp data-icon="increment" class={sizeStyles.icon} />
				</button>
				<button
					type="button"
					aria-label="Decrement"
					disabled={disabled || atMin}
					onclick={() => stepBy(-1)}
					class={cx(numberStyles.common.verticalButton, 'border-t border-primary')}
				>
					<ChevronDown data-icon="decrement" class={sizeStyles.icon} />
				</button>
			</div>
		{/if}
	</div>

	{#if hint}
		<HintText {isInvalid} class={cx(size === 'sm' && 'text-xs')}>
			{#if typeof hint === 'string'}
				{hint}
			{:else}
				{@render hint()}
			{/if}
		</HintText>
	{/if}
</TextField>
