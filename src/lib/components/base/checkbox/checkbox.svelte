<script lang="ts">
	import { Checkbox as CheckboxPrimitive } from 'bits-ui';
	import type { CheckboxRootProps } from 'bits-ui';
	import { cx } from '$lib/utils/cx';
	import CheckboxBase from './checkbox-base.svelte';
	import { styles, type CheckboxSize } from './checkbox.styles';

	type Props = {
		size?: CheckboxSize;
		label?: string;
		hint?: string;
		isDisabled?: boolean;
		isIndeterminate?: boolean;
		checked?: boolean;
		class?: string;
	} & Omit<
		CheckboxRootProps,
		'checked' | 'indeterminate' | 'disabled' | 'children' | 'child' | 'class'
	>;

	let {
		size = 'sm',
		label,
		hint,
		isDisabled = false,
		isIndeterminate = $bindable(false),
		checked = $bindable(false),
		class: className,
		...rest
	}: Props = $props();
</script>

<CheckboxPrimitive.Root
	{...rest}
	bind:checked
	bind:indeterminate={isIndeterminate}
	disabled={isDisabled}
	class={cx(
		'group relative flex appearance-none items-start border-0 bg-transparent p-0 text-left outline-none',
		isDisabled && 'cursor-not-allowed',
		styles.sizes[size].root,
		className
	)}
>
	{#snippet children({ checked, indeterminate })}
		<CheckboxBase
			{size}
			isSelected={checked}
			isIndeterminate={indeterminate}
			{isDisabled}
			class={label || hint ? 'mt-0.5' : ''}
		/>
		{#if label || hint}
			<div class={cx('inline-flex flex-col', styles.sizes[size].textWrapper)}>
				{#if label}
					<p class={cx('text-secondary select-none', styles.sizes[size].label)}>{label}</p>
				{/if}
				{#if hint}
					<span class={cx('text-tertiary', styles.sizes[size].hint)}>{hint}</span>
				{/if}
			</div>
		{/if}
	{/snippet}
</CheckboxPrimitive.Root>
