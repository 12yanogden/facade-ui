<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cx } from '$lib/utils/cx';
	import DotsVerticalIcon from './dots-vertical-icon.svelte';
	import { styles } from './dropdown.styles';

	type TriggerChildProps = { props: Record<string, unknown> };

	let {
		class: className,
		children,
		child,
		disabled,
		...rest
	}: {
		class?: string;
		children?: Snippet;
		child?: Snippet<[TriggerChildProps]>;
		disabled?: boolean;
	} = $props();
</script>

<DropdownMenu.Trigger
	{disabled}
	aria-label="Open menu"
	class={cx(styles.common.dots, className)}
	{child}
	{...rest}
>
	{#if children}
		{@render children()}
	{:else}
		<DotsVerticalIcon class="size-5 transition-inherit-all" />
	{/if}
</DropdownMenu.Trigger>
