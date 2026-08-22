<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cx } from '$lib/utils/cx';
	import { styles } from './dropdown.styles';

	let {
		class: className,
		children
	}: {
		class?: string;
		children?: Snippet;
	} = $props();
</script>

<DropdownMenu.GroupHeading class={cx(styles.common.header, className)}>
	{@render children?.()}
</DropdownMenu.GroupHeading>
