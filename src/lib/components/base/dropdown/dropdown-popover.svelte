<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cx } from '$lib/utils/cx';
	import { styles } from './dropdown.styles';
	import { placementToFloating, type DropdownPlacement } from './placement';

	let {
		class: className,
		children,
		placement = 'bottom right',
		offset = 4,
		...rest
	}: {
		class?: string;
		children?: Snippet;
		placement?: DropdownPlacement;
		offset?: number;
	} = $props();

	let floating = $derived(placementToFloating(placement));
</script>

<DropdownMenu.Portal>
	<DropdownMenu.Content
		side={floating.side}
		align={floating.align}
		sideOffset={offset}
		class={cx(styles.common.popover, className)}
		{...rest}
	>
		{@render children?.()}
	</DropdownMenu.Content>
</DropdownMenu.Portal>
