<script lang="ts">
	import { Tooltip as TooltipPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cx } from '$lib/utils/cx';
	import { placementToFloating, type TooltipPlacement } from './placement';
	import { setTooltipContext } from './tooltip-context';
	import { styles } from './tooltip.styles';

	type TriggerChildProps = { props: Record<string, unknown> };

	let {
		title,
		description,
		arrow = false,
		delay = 300,
		placement = 'top',
		offset = 6,
		crossOffset,
		isDisabled = false,
		disabled,
		open,
		isOpen,
		onOpenChange,
		children,
		child,
		class: className
	}: {
		title: string | Snippet;
		description?: string | Snippet;
		arrow?: boolean;
		delay?: number;
		placement?: TooltipPlacement;
		offset?: number;
		crossOffset?: number;
		isDisabled?: boolean;
		disabled?: boolean;
		open?: boolean;
		isOpen?: boolean;
		onOpenChange?: (open: boolean) => void;
		children?: Snippet;
		child?: Snippet<[TriggerChildProps]>;
		class?: string;
	} = $props();

	let floating = $derived(placementToFloating(placement));
	let alignOffset = $derived(crossOffset ?? floating.alignOffset);
	let resolvedOpen = $derived(open ?? isOpen);
	let resolvedDisabled = $derived(disabled ?? isDisabled);

	setTooltipContext({ ownsTrigger: true });
</script>

<TooltipPrimitive.Provider delayDuration={delay} disabled={resolvedDisabled}>
	<TooltipPrimitive.Root
		delayDuration={delay}
		disabled={resolvedDisabled}
		open={resolvedOpen}
		{onOpenChange}
	>
		{#if child}
			<TooltipPrimitive.Trigger {child} disabled={resolvedDisabled} />
		{:else}
			<TooltipPrimitive.Trigger class={styles.common.trigger} disabled={resolvedDisabled}>
				{@render children?.()}
			</TooltipPrimitive.Trigger>
		{/if}

		<TooltipPrimitive.Content
			side={floating.side}
			align={floating.align}
			sideOffset={offset}
			{alignOffset}
			class={cx(
				styles.common.content,
				styles.common.enter,
				description ? 'py-3' : 'py-2',
				className
			)}
		>
			<span class={styles.common.title}>
				{#if typeof title === 'string'}
					{title}
				{:else}
					{@render title()}
				{/if}
			</span>

			{#if description}
				<span class={styles.common.description}>
					{#if typeof description === 'string'}
						{description}
					{:else}
						{@render description()}
					{/if}
				</span>
			{/if}

			{#if arrow}
				<TooltipPrimitive.Arrow width={10} height={5} class={styles.common.arrow} />
			{/if}
		</TooltipPrimitive.Content>
	</TooltipPrimitive.Root>
</TooltipPrimitive.Provider>
