<script lang="ts">
	import type { Snippet } from 'svelte';
	import { HintText, Label } from '$lib/components/base/form';
	import Tag from '$lib/components/base/tags';
	import { cx } from '$lib/utils/cx';
	import InputBase from './input-base.svelte';
	import type { InputSize } from './input.styles';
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

	function handleKeydown(event: KeyboardEvent) {
		if (event.key !== 'Enter') return;
		event.preventDefault();
		if (addTag(draft)) draft = '';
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

	<InputBase
		id={inputId}
		bind:value={draft}
		{size}
		{placeholder}
		{tooltip}
		{isInvalid}
		{isDisabled}
		{isRequired}
		autocomplete="off"
		onkeydown={handleKeydown}
	/>

	{#if value.length > 0}
		<Tag.Group label={typeof label === 'string' ? label : 'Tags'} size="sm">
			<Tag.List>
				{#each value as tag, index (`${tag}-${index}`)}
					<Tag id={`${index}-${tag}`} {isDisabled} onClose={() => removeAt(index)}>
						{tag}
					</Tag>
				{/each}
			</Tag.List>
		</Tag.Group>
	{/if}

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
