<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { setDropdownSectionContext } from './dropdown-section-context';

	let {
		value = $bindable(''),
		onValueChange,
		children
	}: {
		value?: string;
		onValueChange?: (value: string) => void;
		children?: Snippet;
	} = $props();

	setDropdownSectionContext({
		selectionMode: 'single'
	});
</script>

<DropdownMenu.RadioGroup bind:value {onValueChange}>
	{@render children?.()}
</DropdownMenu.RadioGroup>
