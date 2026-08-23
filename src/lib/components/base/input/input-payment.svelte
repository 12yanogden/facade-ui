<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { HintText, Label } from '$lib/components/base/form';
	import type { IconSource } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';
	import InputBase from './input-base.svelte';
	import { detectCardType, formatCardNumber } from './card-number';
	import type { InputSize } from './input.styles';
	import TextField from './text-field.svelte';

	const uid = $props.id();

	let {
		size = 'md',
		label,
		hint,
		isInvalid,
		isDisabled,
		isRequired,
		hideRequiredIndicator,
		tooltip,
		shortcut,
		iconClassName,
		inputClassName,
		wrapperClassName,
		tooltipClassName,
		placeholder = 'Card number',
		value = $bindable(''),
		maxLength = 19,
		id,
		class: className,
		disabled: _disabled,
		required: _required,
		...rest
	}: Omit<HTMLInputAttributes, 'size'> & {
		size?: InputSize;
		label?: string | Snippet;
		hint?: string | Snippet;
		isInvalid?: boolean;
		isDisabled?: boolean;
		isRequired?: boolean;
		hideRequiredIndicator?: boolean;
		tooltip?: string;
		shortcut?: string | boolean;
		iconClassName?: string;
		inputClassName?: string;
		wrapperClassName?: string;
		tooltipClassName?: string;
		value?: string;
		maxLength?: number;
	} = $props();

	let inputId = $derived(id ?? `${uid}-input`);
	let showRequired = $derived(hideRequiredIndicator ? false : isRequired);
	let formatted = $derived(formatCardNumber(value));
	let card = $derived(detectCardType(value));
	let CardIcon = $derived(card.icon as IconSource);
	let digitCap = $derived(Math.max(1, Math.floor(((Number(maxLength) || 19) * 4) / 5)));

	function handleInput(event: Event & { currentTarget: EventTarget & HTMLInputElement }) {
		value = event.currentTarget.value.replace(/\D/g, '').slice(0, digitCap);
	}
</script>

<TextField
	{size}
	{isDisabled}
	{isInvalid}
	{isRequired}
	class={className}
	aria-label={!label ? placeholder : undefined}
>
	{#if label}
		<Label for={inputId} isRequired={showRequired} {isInvalid}>
			{#if typeof label === 'string'}
				{label}
			{:else}
				{@render label()}
			{/if}
		</Label>
	{/if}

	<InputBase
		{...rest}
		id={inputId}
		value={formatted}
		oninput={handleInput}
		{size}
		{placeholder}
		{tooltip}
		{shortcut}
		{isInvalid}
		{isDisabled}
		{isRequired}
		icon={CardIcon}
		autocomplete="cc-number"
		inputmode="numeric"
		maxlength={maxLength}
		inputClassName={cx(
			size === 'sm' && 'pl-12',
			size === 'md' && 'pl-12.5',
			size === 'lg' && 'pl-13',
			inputClassName
		)}
		iconClassName={cx(
			'h-6 w-8.5',
			size === 'sm' && 'left-1.5',
			size === 'md' && 'left-2',
			size === 'lg' && 'left-2.5',
			iconClassName
		)}
		{wrapperClassName}
		{tooltipClassName}
	/>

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
