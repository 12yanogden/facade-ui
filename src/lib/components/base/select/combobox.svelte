<script lang="ts">
	import { Combobox as ComboboxPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { HintText, Label } from '$lib/components/base/form';
	import { SearchLg } from '$lib/icons';
	import type { IconSource } from '$lib/icons/types';
	import { isIconComponent } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';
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
		placeholder = 'Search',
		hideRequiredIndicator = false,
		isDisabled = false,
		isInvalid = false,
		isRequired = false,
		icon,
		shortcut = true,
		name,
		popoverClassName,
		shortcutClassName,
		class: className,
		children
	}: SelectCommonProps & {
		value?: string;
		items?: SelectItemType[];
		size?: SelectSize;
		icon?: IconSource;
		shortcut?: boolean;
		name?: string;
		popoverClassName?: string;
		shortcutClassName?: string;
		class?: string;
		children?: Snippet;
	} = $props();

	let open = $state(false);
	let query = $state('');
	let triggerId = $derived(`${uid}-trigger`);
	let showRequired = $derived(hideRequiredIndicator ? false : isRequired);
	let selectedItem = $derived(items.find((item) => item.id === value));
	let overlayText = $derived(query || selectedItem?.label || '');
	let showSupportingOverlay = $derived(
		Boolean(selectedItem?.supportingText) && (query === '' || query === selectedItem?.label)
	);
	let filteredItems = $derived.by(() => {
		const needle = query.trim().toLowerCase();
		if (!needle) return items;
		return items.filter((item) => {
			const haystack = `${item.label} ${item.supportingText ?? ''}`.toLowerCase();
			return haystack.includes(needle);
		});
	});
	let typeaheadItems = $derived(
		items.map((item) => ({
			value: item.id,
			label: item.label,
			disabled: item.isDisabled
		}))
	);

	setSelectContext({
		get size() {
			return size;
		}
	});

	function handleFocus() {
		if (!isDisabled) open = true;
	}

	function handleInput(event: Event & { currentTarget: HTMLInputElement }) {
		query = event.currentTarget.value;
		if (!isDisabled) open = true;
	}

	function handleOpenChangeComplete(isOpen: boolean) {
		if (!isOpen) query = selectedItem?.label ?? '';
	}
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

	<ComboboxPrimitive.Root
		type="single"
		bind:value
		bind:open
		disabled={isDisabled}
		required={isRequired}
		{name}
		items={typeaheadItems}
		onOpenChangeComplete={handleOpenChangeComplete}
	>
		<div
			class={cx(
				styles.common.comboTrigger,
				open && styles.common.triggerOpen,
				isInvalid && 'ring-2 ring-error',
				isDisabled && styles.common.triggerDisabled,
				'focus-within:ring-2 focus-within:ring-brand',
				sizes[size].root
			)}
		>
			{#if icon}
				{#if isIconComponent(icon)}
					{@const Icon = icon}
					<Icon data-icon="icon" class="pointer-events-none" />
				{:else}
					{@render icon()}
				{/if}
			{:else}
				<SearchLg data-icon="icon" class="pointer-events-none" />
			{/if}

			<div class="relative flex w-full items-center">
				{#if overlayText}
					<span
						class={cx(styles.common.comboOverlay, sizes[size].textContainer)}
						aria-hidden="true"
					>
						<p class={cx('font-medium text-primary', sizes[size].text)}>{overlayText}</p>
						{#if showSupportingOverlay && selectedItem?.supportingText}
							<p class={cx(styles.common.comboSupporting, sizes[size].text)}>
								{selectedItem.supportingText}
							</p>
						{/if}
					</span>
				{/if}

				<ComboboxPrimitive.Input
					id={triggerId}
					{placeholder}
					defaultValue={selectedItem?.label}
					disabled={isDisabled}
					onfocus={handleFocus}
					oninput={handleInput}
					class={cx(styles.common.comboInput, sizes[size].text)}
				/>
			</div>

			{#if shortcut}
				<div class={cx(styles.common.shortcutWrap, sizes[size].shortcut, shortcutClassName)}>
					<span class={styles.common.shortcutKey} aria-hidden="true">⌘K</span>
				</div>
			{/if}
		</div>

		<ComboboxPrimitive.Portal>
			<ComboboxPrimitive.Content
				side="bottom"
				sideOffset={4}
				collisionPadding={0}
				class={cx(styles.common.popover, popoverMaxHeights[size], popoverClassName)}
			>
				<ComboboxPrimitive.Viewport class="size-full outline-hidden">
					{#if children}
						{@render children()}
					{:else if filteredItems.length > 0}
						{#each filteredItems as item (item.id)}
							<SelectItem
								id={item.id}
								label={item.label}
								supportingText={item.supportingText}
								avatarUrl={item.avatarUrl}
								icon={item.icon}
								isDisabled={item.isDisabled}
							/>
						{/each}
					{:else}
						<div class={styles.common.empty}>
							<div class={styles.common.emptyCopy}>
								<p class="font-semibold text-primary">No results found</p>
								<p class="text-tertiary">Please try a different search term.</p>
							</div>
						</div>
					{/if}
				</ComboboxPrimitive.Viewport>
			</ComboboxPrimitive.Content>
		</ComboboxPrimitive.Portal>
	</ComboboxPrimitive.Root>

	{#if hint}
		<HintText {isInvalid} class={cx(size === 'sm' && 'text-xs')}>
			{hint}
		</HintText>
	{/if}
</div>
