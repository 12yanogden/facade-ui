<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cx } from '$lib/utils/cx';
	import TagAvatar from './tag-avatar.svelte';
	import TagCheckbox from './tag-checkbox.svelte';
	import TagCloseX from './tag-close-x.svelte';
	import { getTagGroup } from './tag-context';
	import TagDot from './tag-dot.svelte';
	import { styles } from './tag.styles';

	type Props = {
		id?: string;
		avatarSrc?: string;
		avatarContrastBorder?: boolean;
		dot?: boolean;
		dotClassName?: string;
		isDisabled?: boolean;
		count?: number;
		onClose?: (id: string) => void;
		children?: Snippet;
		class?: string;
	} & HTMLAttributes<HTMLDivElement>;

	let {
		id,
		avatarSrc,
		avatarContrastBorder = true,
		dot = false,
		dotClassName,
		isDisabled = false,
		count,
		class: className,
		children,
		onClose,
		onclick,
		...rest
	}: Props = $props();

	const group = getTagGroup();

	let isSelected = $derived(id ? group.selected.includes(id) : false);
	let selectable = $derived(group.selectionMode !== 'none' && Boolean(id) && !isDisabled);

	function handleClick(event: MouseEvent & { currentTarget: EventTarget & HTMLDivElement }) {
		onclick?.(event);
		if (event.defaultPrevented || !selectable || !id) return;
		group.toggle(id);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!selectable || !id) return;
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			group.toggle(id);
		}
	}

	let rootClass = $derived(
		cx(
			'flex cursor-default items-center gap-0.75 rounded-md bg-primary text-secondary ring-1 ring-primary outline-focus-ring transition duration-50 ease-linear ring-inset focus-visible:outline-2 focus-visible:outline-offset-2',
			styles[group.size].root.base,
			avatarSrc && styles[group.size].root.withAvatar,
			onClose && styles[group.size].root.withClose,
			dot && styles[group.size].root.withDot,
			typeof count === 'number' && styles[group.size].root.withCount,
			group.selectionMode !== 'none' && styles[group.size].root.withCheckbox,
			isDisabled && 'cursor-not-allowed',
			selectable && 'cursor-pointer',
			className
		)
	);
</script>

{#snippet body()}
	<div class={cx('flex items-center gap-1', styles[group.size].content)}>
		{#if group.selectionMode !== 'none'}
			<TagCheckbox size={group.size} {isSelected} {isDisabled} />
		{/if}

		{#if avatarSrc}
			<TagAvatar src={avatarSrc} alt="Avatar" contrastBorder={avatarContrastBorder} />
		{:else if dot}
			<TagDot class={cx('text-fg-success-secondary', dotClassName)} size="sm" />
		{/if}

		{#if children}
			{@render children()}
		{/if}

		{#if typeof count === 'number'}
			<span
				class={cx(
					'flex items-center justify-center rounded-[3px] bg-tertiary text-center',
					styles[group.size].count
				)}
			>
				{count}
			</span>
		{/if}
	</div>

	{#if onClose}
		<TagCloseX
			size={group.size}
			disabled={isDisabled}
			onclick={(event) => {
				event.stopPropagation();
				if (id) onClose(id);
			}}
		/>
	{/if}
{/snippet}

{#if selectable}
	<div
		{...rest}
		{id}
		role="option"
		tabindex="0"
		aria-selected={isSelected}
		aria-disabled={isDisabled ? true : undefined}
		data-selected={isSelected ? true : undefined}
		data-disabled={isDisabled ? true : undefined}
		onclick={handleClick}
		onkeydown={handleKeydown}
		class={rootClass}
	>
		{@render body()}
	</div>
{:else}
	<div
		{...rest}
		{id}
		aria-disabled={isDisabled ? true : undefined}
		data-disabled={isDisabled ? true : undefined}
		{onclick}
		class={rootClass}
	>
		{@render body()}
	</div>
{/if}
