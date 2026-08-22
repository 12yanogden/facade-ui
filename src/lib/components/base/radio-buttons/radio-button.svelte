<script lang="ts">
	import { RadioGroup as RadioGroupPrimitive } from 'bits-ui';
	import type { RadioGroupItemProps } from 'bits-ui';
	import { cx } from '$lib/utils/cx';
	import RadioButtonBase from './radio-button-base.svelte';
	import { getRadioGroupContext } from './radio-group-context';
	import { styles, type RadioSize } from './radio-buttons.styles';

	type Props = {
		size?: RadioSize;
		label?: string;
		hint?: string;
		isDisabled?: boolean;
		class?: string;
	} & Omit<RadioGroupItemProps, 'disabled' | 'children' | 'child' | 'class'>;

	let { size = 'sm', label, hint, isDisabled = false, class: className, ...rest }: Props = $props();

	const group = getRadioGroupContext();
	let resolvedSize = $derived(group?.size ?? size);
</script>

<RadioGroupPrimitive.Item
	{...rest}
	disabled={isDisabled}
	class={cx(
		'group relative flex appearance-none items-start border-0 bg-transparent p-0 text-left outline-none',
		isDisabled && 'cursor-not-allowed',
		styles.sizes[resolvedSize].root,
		className
	)}
>
	{#snippet children({ checked })}
		<RadioButtonBase
			size={resolvedSize}
			isSelected={checked}
			{isDisabled}
			class={label || hint ? 'mt-0.5' : ''}
		/>
		{#if label || hint}
			<div class={cx('inline-flex flex-col', styles.sizes[resolvedSize].textWrapper)}>
				{#if label}
					<p class={cx('text-secondary select-none', styles.sizes[resolvedSize].label)}>{label}</p>
				{/if}
				{#if hint}
					<span class={cx('text-tertiary', styles.sizes[resolvedSize].hint)}>{hint}</span>
				{/if}
			</div>
		{/if}
	{/snippet}
</RadioGroupPrimitive.Item>
