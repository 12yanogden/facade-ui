<script lang="ts">
	import { PinInput as PinInputPrimitive, REGEXP_ONLY_DIGITS } from 'bits-ui';
	import type { ComponentProps, Snippet } from 'svelte';
	import { HintText, Label } from '$lib/components/base/form';
	import { cx } from '$lib/utils/cx';
	import { styles, type PinInputSize } from './pin-input.styles';

	type BitsRootProps = ComponentProps<typeof PinInputPrimitive.Root>;

	const uid = $props.id();

	let {
		size = 'md',
		maxlength = 4,
		separator = false,
		label,
		hint,
		tooltip,
		isInvalid,
		isDisabled,
		isRequired,
		hideRequiredIndicator,
		value = $bindable(''),
		id,
		class: className,
		pattern = REGEXP_ONLY_DIGITS,
		autocomplete = 'one-time-code',
		inputId: inputIdProp,
		disabled: _disabled,
		...rest
	}: Omit<BitsRootProps, 'value' | 'maxlength' | 'children' | 'child' | 'class' | 'size'> & {
		size?: PinInputSize;
		maxlength?: number;
		separator?: boolean;
		label?: string | Snippet;
		hint?: string | Snippet;
		tooltip?: string;
		isInvalid?: boolean;
		isDisabled?: boolean;
		isRequired?: boolean;
		hideRequiredIndicator?: boolean;
		value?: string;
		class?: string;
	} = $props();

	let inputId = $derived(inputIdProp ?? id ?? `pin-input-${uid}`);
	let labelId = $derived(`${inputId}-label`);
	let hintId = $derived(`${inputId}-hint`);
	let showRequired = $derived(hideRequiredIndicator ? false : isRequired);
	let splitAt = $derived(separator ? Math.floor(maxlength / 2) : -1);
	let hintSize = $derived<'sm' | 'md'>(size === 'xxxs' ? 'sm' : 'md');
</script>

<div
	role="group"
	data-invalid={isInvalid || undefined}
	data-disabled={isDisabled || undefined}
	data-required={isRequired || undefined}
	class={cx(styles.common.root, className)}
>
	{#if label}
		<Label for={inputId} id={labelId} isRequired={showRequired} {isInvalid} {tooltip}>
			{#if typeof label === 'string'}
				{label}
			{:else}
				{@render label()}
			{/if}
		</Label>
	{/if}

	<PinInputPrimitive.Root
		{...rest}
		bind:value
		{maxlength}
		{pattern}
		{autocomplete}
		disabled={isDisabled}
		{inputId}
		aria-invalid={isInvalid || undefined}
		aria-label={!label ? 'Enter your pin' : undefined}
		aria-labelledby={label ? labelId : undefined}
		aria-describedby={hint ? hintId : undefined}
		class={cx(styles.common.group, styles.sizes[size].group)}
	>
		{#snippet children({ cells, isFocused })}
			{#each cells as cell, index (index)}
				{#if separator && index === splitAt}
					<div role="separator" class={styles.common.separator}>-</div>
				{/if}
				<PinInputPrimitive.Cell
					{cell}
					aria-invalid={isInvalid || undefined}
					aria-label="Enter digit {index + 1} of {cells.length}"
					class={cx(
						styles.common.slot,
						styles.sizes[size].slot,
						isFocused && cell.isActive && styles.common.slotActive,
						cell.char && styles.common.slotFilled,
						isDisabled && styles.common.slotDisabled,
						isInvalid && styles.common.slotInvalid
					)}
				>
					{#if cell.char}
						{cell.char}
					{:else if cell.hasFakeCaret}
						<div class={cx(styles.common.caret, styles.sizes[size].caret)}></div>
					{:else}
						0
					{/if}
				</PinInputPrimitive.Cell>
			{/each}
		{/snippet}
	</PinInputPrimitive.Root>

	{#if hint}
		<HintText id={hintId} {isInvalid} size={hintSize}>
			{#if typeof hint === 'string'}
				{hint}
			{:else}
				{@render hint()}
			{/if}
		</HintText>
	{/if}
</div>
