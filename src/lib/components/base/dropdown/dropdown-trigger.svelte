<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cx } from '$lib/utils/cx';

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

<DropdownMenu.Trigger {disabled} class={cx(className)} {child} {...rest}>
	{@render children?.()}
</DropdownMenu.Trigger>
