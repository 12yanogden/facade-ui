<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import type { IconSource } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';
	import DropdownItemInner from './dropdown-item-inner.svelte';
	import type { DropdownSelectionIndicator } from './dropdown-section-context';
	import { styles } from './dropdown.styles';

	let {
		label,
		addon,
		icon,
		avatarUrl,
		selectionIndicator = 'none',
		isDisabled = false,
		disabled,
		children,
		class: className
	}: {
		label?: string;
		addon?: string;
		icon?: IconSource;
		avatarUrl?: string;
		selectionIndicator?: DropdownSelectionIndicator;
		isDisabled?: boolean;
		disabled?: boolean;
		children?: Snippet;
		class?: string;
	} = $props();

	let resolvedDisabled = $derived(disabled ?? isDisabled);
</script>

<DropdownMenu.SubTrigger
	disabled={resolvedDisabled}
	class={cx(styles.common.item, resolvedDisabled && styles.common.itemDisabled, className)}
>
	<DropdownItemInner
		{label}
		{addon}
		{icon}
		{avatarUrl}
		{children}
		{selectionIndicator}
		showIndicator={selectionIndicator !== 'none'}
		hasSubmenu={true}
		isDisabled={resolvedDisabled}
	/>
</DropdownMenu.SubTrigger>
