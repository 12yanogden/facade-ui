<script lang="ts">
	import { cx } from '$lib/utils/cx';
	import { styles, type RadioSize } from './radio-buttons.styles';

	let {
		size = 'sm',
		class: className,
		isFocusVisible = false,
		isSelected = false,
		isDisabled = false
	}: {
		size?: RadioSize;
		class?: string;
		isFocusVisible?: boolean;
		isSelected?: boolean;
		isDisabled?: boolean;
	} = $props();

	let dataState = $derived(isSelected ? 'checked' : 'unchecked');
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
	<div class={cx(styles.common.dot, styles.sizes[size].dot, isSelected && 'opacity-100')}></div>
</div>
