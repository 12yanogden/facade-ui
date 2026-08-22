<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import {
		setDropdownSectionContext,
		type DropdownSelectionMode
	} from './dropdown-section-context';

	let {
		selectionMode = 'none',
		selectedKeys = $bindable(),
		onSelectionChange,
		children,
		class: className
	}: {
		selectionMode?: DropdownSelectionMode;
		selectedKeys?: string[] | string;
		onSelectionChange?: (keys: string[] | string) => void;
		children?: Snippet;
		class?: string;
	} = $props();

	setDropdownSectionContext({
		get selectionMode() {
			return selectionMode;
		}
	});

	function onCheckboxValueChange(next: string[]) {
		selectedKeys = next;
		onSelectionChange?.(next);
	}

	function onRadioValueChange(next: string) {
		selectedKeys = next;
		onSelectionChange?.(next);
	}
</script>

<DropdownMenu.Group class={className}>
	{#if selectionMode === 'multiple'}
		<DropdownMenu.CheckboxGroup
			value={Array.isArray(selectedKeys) ? selectedKeys : []}
			onValueChange={onCheckboxValueChange}
		>
			{@render children?.()}
		</DropdownMenu.CheckboxGroup>
	{:else if selectionMode === 'single'}
		<DropdownMenu.RadioGroup
			value={typeof selectedKeys === 'string' ? selectedKeys : ''}
			onValueChange={onRadioValueChange}
		>
			{@render children?.()}
		</DropdownMenu.RadioGroup>
	{:else}
		{@render children?.()}
	{/if}
</DropdownMenu.Group>
