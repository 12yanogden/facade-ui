<script lang="ts">
	import { cx } from '$lib/utils/cx';
	import { styles, type CheckboxSize } from './checkbox.styles';

	let {
		size = 'sm',
		class: className,
		isFocusVisible = false,
		isSelected = false,
		isDisabled = false,
		isIndeterminate = false
	}: {
		size?: CheckboxSize;
		class?: string;
		isFocusVisible?: boolean;
		isSelected?: boolean;
		isDisabled?: boolean;
		isIndeterminate?: boolean;
	} = $props();

	let dataState = $derived(
		isIndeterminate ? 'indeterminate' : isSelected ? 'checked' : 'unchecked'
	);
</script>

<div
	data-state={dataState}
	data-disabled={isDisabled ? '' : undefined}
	class={cx(
		styles.common.box,
		styles.sizes[size].box,
		isFocusVisible && 'outline-2 outline-offset-2 outline-focus-ring',
		className
	)}
>
	<svg
		aria-hidden="true"
		viewBox="0 0 14 14"
		fill="none"
		class={cx(styles.common.dash, styles.sizes[size].icon, isIndeterminate && 'opacity-100')}
	>
		<path
			d="M2.91675 7H11.0834"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	</svg>

	<svg
		aria-hidden="true"
		viewBox="0 0 14 14"
		fill="none"
		class={cx(
			styles.common.check,
			styles.sizes[size].icon,
			isSelected && !isIndeterminate && 'opacity-100'
		)}
	>
		<path
			d="M11.6666 3.5L5.24992 9.91667L2.33325 7"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	</svg>
</div>
