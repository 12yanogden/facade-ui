<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { XClose } from '$lib/icons';
	import { cx } from '$lib/utils/cx';
	import {
		closeStyles,
		type CloseButtonSize,
		type CloseButtonTheme
	} from './button-utility.styles';

	type Props = {
		size?: CloseButtonSize;
		theme?: CloseButtonTheme;
		label?: string;
		isDisabled?: boolean;
		class?: string;
	} & HTMLButtonAttributes;

	let {
		size = 'sm',
		theme = 'light',
		label = 'Close',
		isDisabled = false,
		class: className,
		type,
		disabled: disabledAttr,
		...rest
	}: Props = $props();

	let disabled = $derived(Boolean(isDisabled || disabledAttr));
</script>

<button
	{...rest}
	type={type ?? 'button'}
	aria-label={label}
	{disabled}
	class={cx(
		closeStyles.common.root,
		closeStyles.sizes[size].root,
		closeStyles.themes[theme].root,
		className
	)}
>
	<XClose data-icon="icon" class={cx(closeStyles.common.icon, closeStyles.sizes[size].icon)} />
</button>
