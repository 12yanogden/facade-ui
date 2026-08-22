<script lang="ts">
	import { Tooltip as TooltipPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cx } from '$lib/utils/cx';
	import { getTooltipContext } from './tooltip-context';
	import { styles } from './tooltip.styles';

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

	const tooltip = getTooltipContext();
	let nested = $derived(Boolean(tooltip?.ownsTrigger));
</script>

{#if nested}
	<span class={cx(styles.common.trigger, className)}>
		{@render children?.()}
	</span>
{:else}
	<TooltipPrimitive.Trigger
		{disabled}
		class={cx(styles.common.trigger, className)}
		{child}
		{...rest}
	>
		{@render children?.()}
	</TooltipPrimitive.Trigger>
{/if}
