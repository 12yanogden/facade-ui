<script lang="ts">
	import { Switch } from 'bits-ui';
	import type { SwitchRootProps } from 'bits-ui';
	import { cx } from '$lib/utils/cx';
	import ToggleBase from './toggle-base.svelte';
	import { styles, thumbTransition, type ToggleSize } from './toggle.styles';

	type Props = {
		size?: ToggleSize;
		slim?: boolean;
		label?: string;
		hint?: string;
		isDisabled?: boolean;
		checked?: boolean;
		class?: string;
	} & Omit<SwitchRootProps, 'checked' | 'disabled' | 'children' | 'child' | 'class'>;

	let {
		size = 'sm',
		slim = false,
		label,
		hint,
		isDisabled = false,
		checked = $bindable(false),
		class: className,
		...rest
	}: Props = $props();
</script>

<Switch.Root
	{...rest}
	bind:checked
	disabled={isDisabled}
	class={cx(
		'group relative flex w-max appearance-none items-start border-0 bg-transparent p-0 text-left outline-none',
		isDisabled && 'cursor-not-allowed',
		styles.sizes[size].root,
		className
	)}
>
	{#snippet children({ checked })}
		<ToggleBase {size} {slim} isSelected={checked} {isDisabled} class={slim ? 'mt-0.5' : ''}>
			{#snippet thumb({ class: thumbClass })}
				<Switch.Thumb class={thumbClass} style="transition: {thumbTransition}" />
			{/snippet}
		</ToggleBase>

		{#if label || hint}
			<div class={cx('flex flex-col', styles.sizes[size].textWrapper)}>
				{#if label}
					<p class={cx('text-secondary select-none', styles.sizes[size].label)}>{label}</p>
				{/if}
				{#if hint}
					<span class={cx('text-tertiary', styles.sizes[size].hint)}>{hint}</span>
				{/if}
			</div>
		{/if}
	{/snippet}
</Switch.Root>
