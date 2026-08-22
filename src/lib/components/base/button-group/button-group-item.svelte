<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import type { IconSource } from '$lib/icons/types';
	import { isIconComponent } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';
	import { getButtonGroupContext } from './button-group-context';
	import { styles } from './button-group.styles';

	let {
		value,
		iconLeading,
		iconTrailing,
		isDisabled = false,
		children,
		class: className,
		type,
		disabled: disabledAttr,
		onclick,
		...rest
	}: {
		value: string;
		iconLeading?: IconSource;
		iconTrailing?: IconSource;
		isDisabled?: boolean;
		children?: Snippet;
		class?: string;
	} & HTMLButtonAttributes = $props();

	const ctx = getButtonGroupContext();

	let size = $derived(ctx.size);
	let selected = $derived(ctx.isSelected(value));
	let disabled = $derived(Boolean(isDisabled || disabledAttr || ctx.isDisabled));
	let isIcon = $derived(Boolean((iconLeading || iconTrailing) && !children));
	let iconClass = $derived(cx(styles.common.icon, styles.sizes[size].icon));
	let rootClass = $derived(cx(styles.common.root, styles.sizes[size].root, className));

	function handleClick(event: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement }) {
		ctx.toggle(value);
		onclick?.(event);
	}
</script>

<button
	{...rest}
	type={type ?? 'button'}
	class={rootClass}
	{disabled}
	aria-pressed={selected}
	data-selected={selected ? true : undefined}
	data-icon-only={isIcon ? true : undefined}
	data-icon-leading={iconLeading ? true : undefined}
	onclick={handleClick}
>
	{#if iconLeading}
		{#if isIconComponent(iconLeading)}
			{@const Icon = iconLeading}
			<Icon data-icon="leading" class={iconClass} />
		{:else}
			{@render iconLeading()}
		{/if}
	{/if}

	{#if children}
		{@render children()}
	{/if}

	{#if iconTrailing}
		{#if isIconComponent(iconTrailing)}
			{@const Icon = iconTrailing}
			<Icon data-icon="trailing" class={iconClass} />
		{:else}
			{@render iconTrailing()}
		{/if}
	{/if}
</button>
