<script lang="ts">
	import type { Snippet } from 'svelte';
	import { HintText, Label } from '$lib/components/base/form';
	import Tag from '$lib/components/base/tags';
	import { Tooltip } from '$lib/components/base/tooltip';
	import HelpCircle from '$lib/icons/help-circle.svelte';
	import { cx } from '$lib/utils/cx';
	import { sortCx } from '$lib/utils/sort-cx';
	import { styles, type InputSize } from './input.styles';
	import TextField from './text-field.svelte';

	const uid = $props.id();

	let {
		size = 'md',
		label,
		hint,
		tooltip,
		placeholder,
		isRequired,
		isDisabled,
		isInvalid,
		allowDuplicates = false,
		maxTags,
		value = $bindable<string[]>([]),
		onTagAdded,
		onTagRemoved,
		validate,
		hideRequiredIndicator,
		class: className
	}: {
		size?: InputSize;
		label?: string | Snippet;
		hint?: string | Snippet;
		tooltip?: string;
		placeholder?: string;
		isRequired?: boolean;
		isDisabled?: boolean;
		isInvalid?: boolean;
		allowDuplicates?: boolean;
		maxTags?: number;
		value?: string[];
		onTagAdded?: (tag: string) => void;
		onTagRemoved?: (tag: string) => void;
		validate?: (value: string) => boolean;
		hideRequiredIndicator?: boolean;
		class?: string;
	} = $props();

	let draft = $state('');
	let inputId = $derived(`${uid}-input`);
	let showRequired = $derived(hideRequiredIndicator ? false : isRequired);
	let disabled = $derived(Boolean(isDisabled));
	let invalid = $derived(Boolean(isInvalid));
	let isEmpty = $derived(value.length === 0);
	let hasTrailingIcon = $derived(Boolean(tooltip || invalid));
	let sizeStyles = $derived.by(() =>
		sortCx({
			sm: {
				root: cx('gap-2 px-3 py-2 text-sm', !isEmpty && 'py-1.5 pl-2', hasTrailingIcon && 'pr-9'),
				iconTrailing: 'right-3'
			},
			md: {
				root: cx('gap-2 px-3 py-2 text-md', !isEmpty && 'pl-2', hasTrailingIcon && 'pr-9'),
				iconTrailing: 'right-3'
			},
			lg: {
				root: cx('gap-2 px-3.5 py-2.5 text-md', !isEmpty && 'pl-2.5', hasTrailingIcon && 'pr-9.5'),
				iconTrailing: 'right-3.5'
			}
		})
	);

	function addTag(text: string) {
		const trimmed = text.trim();
		if (!trimmed) return false;
		if (!allowDuplicates && value.includes(trimmed)) return false;
		if (maxTags !== undefined && value.length >= maxTags) return false;
		if (validate && !validate(trimmed)) return false;
		value = [...value, trimmed];
		onTagAdded?.(trimmed);
		return true;
	}

	function removeAt(index: number) {
		const tag = value[index];
		if (tag === undefined) return;
		value = value.filter((_, i) => i !== index);
		onTagRemoved?.(tag);
	}

	function handleKeydown(event: KeyboardEvent & { currentTarget: EventTarget & HTMLInputElement }) {
		if (event.key === 'Enter') {
			event.preventDefault();
			if (addTag(draft)) draft = '';
			return;
		}
		if ((event.key === 'Backspace' || event.key === 'ArrowLeft') && draft === '' && value.length) {
			event.preventDefault();
			removeAt(value.length - 1);
		}
	}
</script>

<TextField {size} {isDisabled} {isInvalid} {isRequired} class={className} {inputId}>
	{#if label}
		<Label for={inputId} isRequired={showRequired} {isInvalid}>
			{#if typeof label === 'string'}
				{label}
			{:else}
				{@render label()}
			{/if}
		</Label>
	{/if}

	<div
		class={cx(
			'group/input relative flex w-full flex-wrap items-center rounded-lg bg-primary shadow-xs ring-1 ring-primary outline-hidden transition duration-100 ease-linear ring-inset',
			!disabled && !invalid && 'focus-within:ring-2 focus-within:ring-brand',
			disabled && 'cursor-not-allowed opacity-50',
			invalid && 'ring-error_subtle',
			invalid && 'focus-within:ring-2 focus-within:ring-error',
			sizeStyles[size].root
		)}
		data-invalid={invalid || undefined}
		data-disabled={disabled || undefined}
	>
		{#if !isEmpty}
			<Tag.Group label={typeof label === 'string' ? label : 'Tags'} size="sm" class="contents">
				<Tag.List class="contents">
					{#each value as tag, index (`${tag}-${index}`)}
						<Tag id={`${index}-${tag}`} isDisabled={disabled} onClose={() => removeAt(index)}>
							{tag}
						</Tag>
					{/each}
				</Tag.List>
			</Tag.Group>
		{/if}

		<input
			id={inputId}
			bind:value={draft}
			{placeholder}
			{disabled}
			required={Boolean(isRequired) && isEmpty}
			aria-invalid={invalid || undefined}
			autocomplete="off"
			onkeydown={handleKeydown}
			class="min-w-20 flex-[1_0_0] appearance-none bg-transparent text-ellipsis text-primary outline-hidden placeholder:text-placeholder focus:outline-hidden disabled:cursor-not-allowed"
		/>

		{#if tooltip && !invalid}
			<Tooltip title={tooltip}>
				{#snippet child({ props })}
					<button
						{...props}
						type="button"
						class={cx(styles.common.tooltip, sizeStyles[size].iconTrailing)}
						aria-label={tooltip}
					>
						<HelpCircle data-icon="help" class="size-4 stroke-[2.25px]" />
					</button>
				{/snippet}
			</Tooltip>
		{/if}

		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			data-icon="invalid"
			class={cx(styles.common.invalidIcon, invalid && 'block', sizeStyles[size].iconTrailing)}
		>
			<circle cx="12" cy="12" r="10" />
			<path d="M12 16v-4" />
			<path d="M12 8h.01" />
		</svg>
	</div>

	{#if hint}
		<HintText {isInvalid} class={cx(size === 'sm' && 'text-xs')}>
			{#if typeof hint === 'string'}
				{hint}
			{:else}
				{@render hint()}
			{/if}
		</HintText>
	{/if}
</TextField>
