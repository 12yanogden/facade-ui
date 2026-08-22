<script lang="ts">
	import { Select as SelectPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { Button } from '$lib/components/base/buttons';
	import { HintText, Label } from '$lib/components/base/form';
	import { cx } from '$lib/utils/cx';
	import ChevronDown from './chevron-down.svelte';
	import Search from './search.svelte';
	import { setSelectContext } from './select-context';
	import SelectItem from './select-item.svelte';
	import {
		footerButtonSize,
		multiPopoverMaxHeights,
		searchSizes,
		sizes,
		styles,
		type SelectSize
	} from './select.styles';
	import type { SelectCommonProps, SelectItemType } from './types';

	const uid = $props.id();

	let {
		value = $bindable([]),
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
		name,
		popoverClassName,
		showFooter = true,
		showSearch = true,
		emptyStateTitle = 'No results found',
		emptyStateDescription = 'Please try a different search term.',
		selectedCountFormatter,
		supportingText,
		onReset,
		onSelectAll,
		class: className,
		children
	}: SelectCommonProps & {
		value?: string[];
		items?: SelectItemType[];
		size?: SelectSize;
		name?: string;
		popoverClassName?: string;
		showFooter?: boolean;
		showSearch?: boolean;
		emptyStateTitle?: string;
		emptyStateDescription?: string;
		selectedCountFormatter?: (count: number) => string;
		supportingText?: string;
		onReset?: () => void;
		onSelectAll?: () => void;
		class?: string;
		children?: Snippet;
	} = $props();

	let open = $state(false);
	let query = $state('');
	let triggerId = $derived(`${uid}-trigger`);
	let showRequired = $derived(hideRequiredIndicator ? false : isRequired);
	let selectedCount = $derived(value.length);
	let hasSelection = $derived(selectedCount > 0);
	let countLabel = $derived(
		selectedCountFormatter ? selectedCountFormatter(selectedCount) : `${selectedCount} selected`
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

	function handleReset() {
		if (onReset) {
			onReset();
			return;
		}
		value = [];
	}

	function handleSelectAll() {
		if (onSelectAll) {
			onSelectAll();
			return;
		}
		value = items.filter((item) => !item.isDisabled).map((item) => item.id);
	}

	function handleSearchKeydown(event: KeyboardEvent) {
		if (event.key === 'Enter') {
			event.preventDefault();
		}
		event.stopPropagation();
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

	<SelectPrimitive.Root
		type="multiple"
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
			<span
				class={cx(
					'flex w-full items-center truncate text-left',
					sizes[size].root,
					'*:data-icon:shrink-0 *:data-icon:text-fg-quaternary'
				)}
			>
				{#if hasSelection}
					<span class={cx('flex items-center', sizes[size].textContainer)}>
						<span class={cx('font-medium text-primary', sizes[size].text)}>{countLabel}</span>
						{#if supportingText}
							<span class={cx(styles.common.supporting, sizes[size].text)}>{supportingText}</span>
						{/if}
					</span>
				{:else}
					<span class={cx(styles.common.placeholder, sizes[size].text)}>{placeholder}</span>
				{/if}

				<ChevronDown
					class={cx(
						'ml-auto shrink-0 text-fg-quaternary',
						size === 'lg' ? 'size-5' : 'size-4 stroke-[2.25px]'
					)}
				/>
			</span>
		</SelectPrimitive.Trigger>

		<SelectPrimitive.Portal>
			<SelectPrimitive.Content
				side="bottom"
				sideOffset={4}
				collisionPadding={0}
				class={cx(styles.common.multiPopover, popoverClassName)}
			>
				{#if showSearch}
					<div class={cx(styles.common.searchWrap, searchSizes[size].wrapper)}>
						<div class={cx(styles.common.searchField, searchSizes[size].root)}>
							<Search data-icon="icon" class="shrink-0 text-fg-quaternary" />
							<input
								type="text"
								placeholder="Search"
								aria-label="Search"
								bind:value={query}
								onkeydown={handleSearchKeydown}
								class={cx(styles.common.searchInput, searchSizes[size].text)}
							/>
						</div>
					</div>
				{/if}

				<SelectPrimitive.Viewport
					class={cx('overflow-y-auto py-1 outline-hidden', multiPopoverMaxHeights[size])}
				>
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
								selectionIndicator="checkbox"
								selectionIndicatorAlign="left"
							/>
						{/each}
					{:else}
						<div class={styles.common.empty}>
							<div class={styles.common.emptyCopy}>
								<p class="font-semibold text-primary">{emptyStateTitle}</p>
								<p class="text-tertiary">{emptyStateDescription}</p>
							</div>
							{#if query}
								<Button size="sm" color="link-color" onclick={() => (query = '')}>
									Clear search
								</Button>
							{/if}
						</div>
					{/if}
				</SelectPrimitive.Viewport>

				{#if showFooter}
					<div class={styles.common.footer}>
						<Button size={footerButtonSize[size]} color="secondary" onclick={handleReset}>
							Reset
						</Button>
						<Button size={footerButtonSize[size]} color="secondary" onclick={handleSelectAll}>
							Select all
						</Button>
					</div>
				{/if}
			</SelectPrimitive.Content>
		</SelectPrimitive.Portal>
	</SelectPrimitive.Root>

	{#if hint}
		<HintText {isInvalid} class={cx(size === 'sm' && 'text-xs')}>
			{hint}
		</HintText>
	{/if}
</div>
