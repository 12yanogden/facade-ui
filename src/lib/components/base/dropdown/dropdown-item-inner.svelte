<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Avatar } from '$lib/components/base/avatar';
	import { CheckboxBase } from '$lib/components/base/checkbox';
	import { RadioButtonBase } from '$lib/components/base/radio-buttons';
	import { ToggleBase } from '$lib/components/base/toggle';
	import type { IconSource } from '$lib/icons/types';
	import { isIconComponent } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';
	import CheckIcon from './check-icon.svelte';
	import ChevronRightIcon from './chevron-right-icon.svelte';
	import type { DropdownSelectionIndicator } from './dropdown-section-context';
	import { styles } from './dropdown.styles';

	let {
		label,
		addon,
		icon,
		avatarUrl,
		children,
		selectionIndicator = 'checkmark',
		showIndicator = false,
		isSelected = false,
		isIndeterminate = false,
		hasSubmenu = false,
		isDisabled = false
	}: {
		label?: string;
		addon?: string;
		icon?: IconSource;
		avatarUrl?: string;
		children?: Snippet;
		selectionIndicator?: DropdownSelectionIndicator;
		showIndicator?: boolean;
		isSelected?: boolean;
		isIndeterminate?: boolean;
		hasSubmenu?: boolean;
		isDisabled?: boolean;
	} = $props();

	let indicatorLeading = $derived(showIndicator && !avatarUrl && !icon);
	let indicatorTrailing = $derived(showIndicator && Boolean(avatarUrl || icon));
</script>

{#snippet indicator(className: string)}
	{#if selectionIndicator === 'checkmark'}
		<CheckIcon class={cx(styles.common.check, !isSelected && 'invisible', className)} />
	{:else if selectionIndicator === 'checkbox'}
		<CheckboxBase
			isSelected={isSelected && !hasSubmenu}
			{isIndeterminate}
			size="sm"
			class={cx('shrink-0', className)}
		/>
	{:else if selectionIndicator === 'radio'}
		<RadioButtonBase {isSelected} class={cx('shrink-0', className)} />
	{:else if selectionIndicator === 'toggle'}
		<ToggleBase slim size="sm" {isSelected} class={cx('shrink-0', className)} />
	{/if}
{/snippet}

<div
	class={cx(
		styles.common.itemInner,
		isDisabled && 'pointer-events-none',
		hasSubmenu && styles.common.itemInnerSubmenu
	)}
>
	{#if indicatorLeading}
		{@render indicator('mr-2')}
	{/if}

	{#if avatarUrl}
		<div class="mr-2 flex size-4 items-center justify-center">
			<Avatar aria-hidden="true" size="xs" src={avatarUrl} alt={label} class="size-5" />
		</div>
	{/if}

	{#if icon}
		{#if isIconComponent(icon)}
			{@const Icon = icon}
			<Icon class={styles.common.icon} />
		{:else}
			<span class="mr-2 inline-flex size-4 shrink-0 items-center justify-center">
				{@render icon()}
			</span>
		{/if}
	{/if}

	<span class={styles.common.label}>
		{#if label}
			{label}
		{:else}
			{@render children?.()}
		{/if}
	</span>

	{#if addon}
		<span class={styles.common.addon}>{addon}</span>
	{/if}

	{#if indicatorTrailing}
		{@render indicator('ml-1')}
	{/if}

	{#if hasSubmenu}
		<ChevronRightIcon class={styles.common.chevron} />
	{/if}
</div>
