<script lang="ts">
	import { Select as SelectPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { Avatar } from '$lib/components/base/avatar';
	import type { IconSource } from '$lib/icons/types';
	import { isIconComponent } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';
	import Check from './check.svelte';
	import { getSelectContext } from './select-context';
	import { itemSizes, styles } from './select.styles';
	import type { SelectSelectionIndicator, SelectSelectionIndicatorAlign } from './types';

	let {
		id,
		label,
		supportingText,
		avatarUrl,
		icon,
		isDisabled = false,
		selectionIndicator = 'checkmark',
		selectionIndicatorAlign = 'right',
		class: className,
		children: itemChildren
	}: {
		id: string;
		label?: string;
		supportingText?: string;
		avatarUrl?: string;
		icon?: IconSource;
		isDisabled?: boolean;
		selectionIndicator?: SelectSelectionIndicator;
		selectionIndicatorAlign?: SelectSelectionIndicatorAlign;
		class?: string;
		children?: Snippet;
	} = $props();

	const ctx = getSelectContext();
	let size = $derived(ctx.size);
	let isLeft = $derived(selectionIndicatorAlign === 'left');
	let checkboxSize = $derived(itemSizes[size].checkbox);
</script>

<SelectPrimitive.Item
	value={id}
	{label}
	disabled={isDisabled}
	class={cx(styles.common.item, size === 'sm' ? 'px-1' : 'px-1.5', className)}
>
	{#snippet children({ selected, highlighted })}
		<div
			class={cx(
				styles.common.itemInner,
				(highlighted || (selected && selectionIndicator !== 'checkbox')) &&
					styles.common.itemActive,
				isDisabled && styles.common.itemDisabled,
				itemSizes[size].root
			)}
		>
			{#if isLeft && selectionIndicator === 'checkbox'}
				<div
					data-state={selected ? 'checked' : 'unchecked'}
					class={cx(
						styles.common.checkbox,
						checkboxSize === 'md' && styles.common.checkboxMd,
						selected && styles.common.checkboxSelected
					)}
				>
					{#if selected}
						<Check class="size-3 text-fg-white" />
					{/if}
				</div>
			{/if}

			{#if avatarUrl}
				<Avatar
					aria-hidden="true"
					size="xs"
					src={avatarUrl}
					alt={label}
					class={cx(size === 'sm' && 'size-5')}
				/>
			{:else if icon}
				{#if isIconComponent(icon)}
					{@const Icon = icon}
					<Icon data-icon="icon" />
				{:else}
					{@render icon()}
				{/if}
			{/if}

			<div class={cx('flex w-full min-w-0 flex-1 flex-wrap', itemSizes[size].textContainer)}>
				<span
					class={cx('truncate font-medium whitespace-nowrap text-primary', itemSizes[size].text)}
				>
					{#if label}
						{label}
					{:else}
						{@render itemChildren?.()}
					{/if}
				</span>
				{#if supportingText}
					<span class={cx('whitespace-nowrap text-tertiary', itemSizes[size].text)}>
						{supportingText}
					</span>
				{/if}
			</div>

			{#if selected && selectionIndicator === 'checkmark'}
				<Check class={cx(styles.common.check, itemSizes[size].check)} />
			{/if}

			{#if !isLeft && selectionIndicator === 'checkbox'}
				<div
					data-state={selected ? 'checked' : 'unchecked'}
					class={cx(
						'ml-auto',
						styles.common.checkbox,
						checkboxSize === 'md' && styles.common.checkboxMd,
						selected && styles.common.checkboxSelected
					)}
				>
					{#if selected}
						<Check class="size-3 text-fg-white" />
					{/if}
				</div>
			{/if}
		</div>
	{/snippet}
</SelectPrimitive.Item>
