<script lang="ts">
	import { RadioGroup as RadioGroupPrimitive } from 'bits-ui';
	import type { RadioGroupRootProps } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cx } from '$lib/utils/cx';
	import { setRadioGroupContext } from './radio-group-context';
	import { styles, type RadioSize } from './radio-buttons.styles';

	type Props = {
		size?: RadioSize;
		isDisabled?: boolean;
		value?: string;
		class?: string;
		children?: Snippet;
	} & Omit<RadioGroupRootProps, 'value' | 'disabled' | 'children' | 'child' | 'class'>;

	let {
		size = 'sm',
		isDisabled = false,
		value = $bindable(''),
		class: className,
		children,
		...rest
	}: Props = $props();

	setRadioGroupContext({
		get size() {
			return size;
		}
	});
</script>

<RadioGroupPrimitive.Root
	{...rest}
	bind:value
	disabled={isDisabled}
	class={cx(styles.common.group, className)}
>
	{@render children?.()}
</RadioGroupPrimitive.Root>
