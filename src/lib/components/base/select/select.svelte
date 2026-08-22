<script lang="ts">
	import { Select as SelectPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { Avatar } from '$lib/components/base/avatar';
	import { HintText, Label } from '$lib/components/base/form';
	import type { IconSource } from '$lib/icons/types';
	import { isIconComponent } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';
	import ChevronDown from './chevron-down.svelte';
	import { setSelectContext } from './select-context';
	import SelectItem from './select-item.svelte';
	import { popoverMaxHeights, sizes, styles, type SelectSize } from './select.styles';
	import type { SelectCommonProps, SelectItemType } from './types';

	const uid = $props.id();

	let {
		value = $bindable(''),
		items = [],
		size = 'md',
		label,
		hint,
		tooltip,
		placeholder = 'Select',
		hideRequiredIndicator = false,
		isDisabled = false,
		isInvalid = false,
		isRequired = false,
		icon,
		name,
		popoverClassName,
		class: className,
		children
	}: SelectCommonProps & {
		value?: string;
		items?: SelectItemType[];
		size?: SelectSize;
		icon?: IconSource;
		name?: string;
		popoverClassName?: string;
		class?: string;
		children?: Snippet;
	} = $props();

	let open = $state(false);
	let triggerId = $derived(`${uid}-trigger`);
	let showRequired = $derived(hideRequiredIndicator ? false : isRequired);
	let typeaheadItems = $derived(
		items.map((item) => ({
			value: item.id,
			label: item.label,
			disabled: item.isDisabled
		}))
	);
	let selectedItem = $derived(items.find((item) => item.id === value));

	setSelectContext({
		get size() {
			return size;
		}
	});
</script>

<div
	class={cx(styles.common.root, className)}
	data-invalid={isInvalid ? '' : undefined}
	data-disabled={isDisabled ? '' : undefined}
	data-required={isRequired ? '' : undefined}
>
	{#if label}
		<Label for={triggerId} isRequired={showRequired} {isInvalid} {tooltip}>
			{label}
		</Label>
	{/if}

	<SelectPrimitive.Root
		type="single"
		bind:value
		bind:open
		disabled={isDisabled}
		required={isRequired}
		{name}
		items={typeaheadItems}
	>
		<SelectPrimitive.Trigger
			id={triggerId}
			class={cx(
				styles.common.trigger,
				open && styles.common.triggerOpen,
				isInvalid && 'ring-2 ring-error',
				isDisabled && styles.common.triggerDisabled,
				'focus-visible:ring-2 focus-visible:ring-brand'
			)}
		>
			<SelectPrimitive.Value {placeholder} class={cx(styles.common.value, sizes[size].root)}>
				{#snippet children({ selection, placeholder: ph })}
					{@const current = selection.type === 'single' ? selection.selected : undefined}
					{@const item = selectedItem ?? items.find((entry) => entry.id === current?.value)}
					{@const leading = item?.icon ?? icon}
					{#if item?.avatarUrl}
						<Avatar
							size="xs"
							src={item.avatarUrl}
							alt={item.label}
							class={cx(size === 'sm' && 'size-5')}
						/>
					{:else if leading}
						{#if isIconComponent(leading)}
							{@const Icon = leading}
							<Icon data-icon="icon" />
						{:else}
							{@render leading()}
						{/if}
					{/if}

					{#if item || current}
						<section class={cx('flex w-full truncate', sizes[size].textContainer)}>
							<p class={cx(styles.common.label, sizes[size].text)}>
								{item?.label ?? current?.label}
							</p>
							{#if item?.supportingText}
								<p class={cx(styles.common.supporting, sizes[size].text)}>{item.supportingText}</p>
							{/if}
						</section>
					{:else}
						<p class={cx(styles.common.placeholder, sizes[size].text)}>{ph}</p>
					{/if}

					<ChevronDown
						class={cx(
							'ml-auto shrink-0 text-fg-quaternary',
							size === 'lg' ? 'size-5' : 'size-4 stroke-[2.25px]'
						)}
					/>
				{/snippet}
			</SelectPrimitive.Value>
		</SelectPrimitive.Trigger>

		<SelectPrimitive.Portal>
			<SelectPrimitive.Content
				side="bottom"
				sideOffset={4}
				collisionPadding={0}
				class={cx(styles.common.popover, popoverMaxHeights[size], popoverClassName)}
			>
				<SelectPrimitive.Viewport class="size-full outline-hidden">
					{#if children}
						{@render children()}
					{:else}
						{#each items as item (item.id)}
							<SelectItem
								id={item.id}
								label={item.label}
								supportingText={item.supportingText}
								avatarUrl={item.avatarUrl}
								icon={item.icon}
								isDisabled={item.isDisabled}
							/>
						{/each}
					{/if}
				</SelectPrimitive.Viewport>
			</SelectPrimitive.Content>
		</SelectPrimitive.Portal>
	</SelectPrimitive.Root>

	{#if hint}
		<HintText {isInvalid} class={cx(size === 'sm' && 'text-xs')}>
			{hint}
		</HintText>
	{/if}
</div>
