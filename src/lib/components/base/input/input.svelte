<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { HintText, Label } from '$lib/components/base/form';
	import type { IconSource } from '$lib/icons/types';
	import InputBase from './input-base.svelte';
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
		icon,
		tooltip,
		shortcut,
		iconClassName,
		inputClassName,
		wrapperClassName,
		tooltipClassName,
		placeholder,
		type = 'text',
		value = $bindable(''),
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
		icon?: IconSource;
		tooltip?: string;
		shortcut?: string | boolean;
		iconClassName?: string;
		inputClassName?: string;
		wrapperClassName?: string;
		tooltipClassName?: string;
		value?: string;
	} = $props();

	let inputId = $derived(id ?? `${uid}-input`);
	let showRequired = $derived(hideRequiredIndicator ? false : isRequired);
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
		bind:value
		{size}
		{type}
		{placeholder}
		{icon}
		{tooltip}
		{shortcut}
		{isInvalid}
		{isDisabled}
		{isRequired}
		{iconClassName}
		{inputClassName}
		{wrapperClassName}
		{tooltipClassName}
	/>

	{#if hint}
		<HintText {isInvalid}>
			{#if typeof hint === 'string'}
				{hint}
			{:else}
				{@render hint()}
			{/if}
		</HintText>
	{/if}
</TextField>
