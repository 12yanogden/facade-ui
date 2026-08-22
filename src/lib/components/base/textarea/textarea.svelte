<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLTextareaAttributes } from 'svelte/elements';
	import { HintText, Label } from '$lib/components/base/form';
	import { cx } from '$lib/utils/cx';
	import { resizeHandleVars, styles, type TextareaSize } from './textarea.styles';

	const uid = $props.id();

	let {
		size = 'md',
		label,
		hint,
		tooltip,
		isInvalid,
		isDisabled,
		isRequired,
		hideRequiredIndicator,
		textAreaClassName,
		placeholder,
		rows,
		cols,
		value = $bindable(''),
		id,
		class: className,
		disabled: _disabled,
		required: _required,
		...rest
	}: HTMLTextareaAttributes & {
		size?: TextareaSize;
		label?: string | Snippet;
		hint?: string | Snippet;
		tooltip?: string;
		isInvalid?: boolean;
		isDisabled?: boolean;
		isRequired?: boolean;
		hideRequiredIndicator?: boolean;
		textAreaClassName?: string;
		value?: string;
	} = $props();

	let fieldId = $derived(id ?? `${uid}-textarea`);
	let showRequired = $derived(hideRequiredIndicator ? false : isRequired);
	let resizeStyle = $derived(
		`--resize-handle-bg: ${resizeHandleVars['--resize-handle-bg']}; --resize-handle-bg-dark: ${resizeHandleVars['--resize-handle-bg-dark']}`
	);

	let fieldClass = $derived(
		cx(
			styles.common.root,
			styles.sizes[size].root,
			!isDisabled && !isInvalid && 'focus:ring-2 focus:ring-brand',
			isDisabled && 'cursor-not-allowed opacity-50',
			isInvalid && 'ring-error_subtle',
			isInvalid && 'focus:ring-2 focus:ring-error',
			textAreaClassName
		)
	);
</script>

<div
	data-invalid={isInvalid || undefined}
	data-disabled={isDisabled || undefined}
	data-required={isRequired || undefined}
	class={cx(styles.common.wrapper, className)}
>
	{#if label}
		<Label for={fieldId} isRequired={showRequired} {isInvalid} {tooltip}>
			{#if typeof label === 'string'}
				{label}
			{:else}
				{@render label()}
			{/if}
		</Label>
	{/if}

	<textarea
		{...rest}
		id={fieldId}
		bind:value
		{placeholder}
		{rows}
		{cols}
		disabled={isDisabled}
		required={isRequired}
		aria-invalid={isInvalid || undefined}
		style={resizeStyle}
		class={fieldClass}></textarea>

	{#if hint}
		<HintText {isInvalid} {size}>
			{#if typeof hint === 'string'}
				{hint}
			{:else}
				{@render hint()}
			{/if}
		</HintText>
	{/if}
</div>
