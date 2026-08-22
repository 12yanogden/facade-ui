<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import type { IconSource } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';
	import DropdownItemInner from './dropdown-item-inner.svelte';
	import {
		getDropdownSectionContext,
		type DropdownSelectionIndicator
	} from './dropdown-section-context';
	import { styles } from './dropdown.styles';

	let {
		label,
		addon,
		icon,
		avatarUrl,
		unstyled = false,
		selectionIndicator = 'checkmark',
		isDisabled = false,
		disabled,
		checked = $bindable(false),
		value,
		id,
		textValue,
		onSelect,
		closeOnSelect,
		children,
		class: className
	}: {
		label?: string;
		addon?: string;
		icon?: IconSource;
		avatarUrl?: string;
		unstyled?: boolean;
		selectionIndicator?: DropdownSelectionIndicator;
		isDisabled?: boolean;
		disabled?: boolean;
		checked?: boolean;
		value?: string;
		id?: string;
		textValue?: string;
		onSelect?: (event: Event) => void;
		closeOnSelect?: boolean;
		children?: Snippet;
		class?: string;
	} = $props();

	const section = getDropdownSectionContext();

	let resolvedDisabled = $derived(disabled ?? isDisabled);
	let itemValue = $derived(value ?? id ?? label ?? '');
	let itemTextValue = $derived(textValue ?? label);
	let mode = $derived(section?.selectionMode ?? 'none');
	let role = $derived.by((): 'item' | 'checkbox' | 'radio' => {
		if (
			selectionIndicator === 'radio' ||
			(mode === 'single' && selectionIndicator === 'checkmark')
		) {
			return 'radio';
		}
		if (
			selectionIndicator === 'checkbox' ||
			selectionIndicator === 'toggle' ||
			(mode === 'multiple' && selectionIndicator === 'checkmark')
		) {
			return 'checkbox';
		}
		return 'item';
	});
	let showIndicator = $derived(role !== 'item' && selectionIndicator !== 'none');
	let itemClass = $derived(
		cx(styles.common.item, resolvedDisabled && styles.common.itemDisabled, className)
	);
	let resolvedCloseOnSelect = $derived(closeOnSelect ?? role === 'item');
</script>

{#snippet inner(isSelected: boolean, isIndeterminate = false)}
	<DropdownItemInner
		{label}
		{addon}
		{icon}
		{avatarUrl}
		{children}
		{selectionIndicator}
		{showIndicator}
		{isSelected}
		{isIndeterminate}
		{isDisabled}
	/>
{/snippet}

{#if unstyled}
	<DropdownMenu.Item
		{id}
		disabled={resolvedDisabled}
		textValue={itemTextValue}
		{onSelect}
		class={className}
	>
		{@render children?.()}
	</DropdownMenu.Item>
{:else if role === 'radio'}
	<DropdownMenu.RadioItem
		{id}
		value={itemValue}
		disabled={resolvedDisabled}
		textValue={itemTextValue}
		{onSelect}
		closeOnSelect={resolvedCloseOnSelect}
		class={itemClass}
	>
		{#snippet children({ checked: isSelected })}
			{@render inner(isSelected)}
		{/snippet}
	</DropdownMenu.RadioItem>
{:else if role === 'checkbox'}
	<DropdownMenu.CheckboxItem
		{id}
		value={itemValue}
		bind:checked
		disabled={resolvedDisabled}
		textValue={itemTextValue}
		{onSelect}
		closeOnSelect={resolvedCloseOnSelect}
		class={itemClass}
	>
		{#snippet children({ checked: isSelected, indeterminate })}
			{@render inner(isSelected, indeterminate)}
		{/snippet}
	</DropdownMenu.CheckboxItem>
{:else}
	<DropdownMenu.Item
		{id}
		disabled={resolvedDisabled}
		textValue={itemTextValue}
		{onSelect}
		closeOnSelect={resolvedCloseOnSelect}
		class={itemClass}
	>
		{@render inner(false)}
	</DropdownMenu.Item>
{/if}
