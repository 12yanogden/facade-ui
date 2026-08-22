<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';

	let {
		open = $bindable(false),
		onOpenChange,
		children
	}: {
		open?: boolean;
		onOpenChange?: (open: boolean) => void;
		children?: Snippet;
	} = $props();
</script>

<DropdownMenu.Sub bind:open {onOpenChange}>
	{@render children?.()}
</DropdownMenu.Sub>
