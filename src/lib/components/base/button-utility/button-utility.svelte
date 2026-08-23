<script lang="ts">
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { Tooltip, type TooltipPlacement } from '$lib/components/base/tooltip';
	import type { IconSource } from '$lib/icons/types';
	import { isIconComponent } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';
	import { styles, type ButtonUtilityColor, type ButtonUtilitySize } from './button-utility.styles';

	type Props = {
		size?: ButtonUtilitySize;
		color?: ButtonUtilityColor;
		isDisabled?: boolean;
		icon?: IconSource;
		tooltip?: string;
		tooltipPlacement?: TooltipPlacement;
		href?: string;
		class?: string;
	} & HTMLButtonAttributes &
		HTMLAnchorAttributes;

	let {
		size = 'sm',
		color = 'secondary',
		isDisabled = false,
		icon,
		tooltip,
		tooltipPlacement = 'top',
		href,
		class: className,
		type,
		disabled: disabledAttr,
		'aria-label': ariaLabel,
		...rest
	}: Props = $props();

	let disabled = $derived(Boolean(isDisabled || disabledAttr));
	let tooltipOffset = $derived(size === 'xs' ? 4 : 6);
	let resolvedAriaLabel = $derived(tooltip ?? ariaLabel);
	let rootClass = $derived(
		cx(
			styles.common.root,
			styles.sizes[size].root,
			styles.colors[color].root,
			href && disabled && 'pointer-events-none',
			className
		)
	);
</script>

{#snippet iconMark()}
	{#if icon}
		{#if isIconComponent(icon)}
			{@const Icon = icon}
			<Icon data-icon="icon" />
		{:else}
			{@render icon()}
		{/if}
	{/if}
{/snippet}

{#snippet button(extra: Record<string, unknown> = {})}
	<button
		{...extra}
		{...rest}
		type={type ?? 'button'}
		class={rootClass}
		{disabled}
		aria-label={resolvedAriaLabel}
		data-disabled={disabled ? true : undefined}
	>
		{@render iconMark()}
	</button>
{/snippet}

{#snippet link(extra: Record<string, unknown> = {})}
	<a
		{...extra}
		{...rest}
		class={rootClass}
		href={disabled ? undefined : href}
		aria-label={resolvedAriaLabel}
		aria-disabled={disabled ? true : undefined}
		data-disabled={disabled ? true : undefined}
	>
		{@render iconMark()}
	</a>
{/snippet}

{#snippet control(extra: Record<string, unknown> = {})}
	{#if href}
		{@render link(extra)}
	{:else}
		{@render button(extra)}
	{/if}
{/snippet}

{#if tooltip}
	<Tooltip
		title={tooltip}
		placement={tooltipPlacement}
		isDisabled={disabled}
		offset={tooltipOffset}
	>
		{#snippet child({ props })}
			{@render control(props)}
		{/snippet}
	</Tooltip>
{:else}
	{@render control()}
{/if}
