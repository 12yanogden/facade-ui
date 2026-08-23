<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Button } from '$lib/components/base/buttons';
	import { FileUploadTrigger } from '$lib/components/base/file-upload-trigger';
	import InputBase from './input-base.svelte';
	import InputGroup from './input-group.svelte';
	import type { InputSize } from './input.styles';

	let {
		size = 'md',
		label,
		hint,
		placeholder = 'Choose a file',
		isDisabled,
		isInvalid,
		isRequired,
		hideRequiredIndicator,
		acceptedFileTypes,
		allowsMultiple = false,
		isLoading = false,
		onSelect,
		class: className,
		buttonText = 'Upload'
	}: {
		size?: InputSize;
		label?: string | Snippet;
		hint?: string | Snippet;
		placeholder?: string;
		isDisabled?: boolean;
		isInvalid?: boolean;
		isRequired?: boolean;
		hideRequiredIndicator?: boolean;
		acceptedFileTypes?: string[];
		allowsMultiple?: boolean;
		isLoading?: boolean;
		onSelect?: (files: FileList | null) => void;
		class?: string;
		buttonText?: string;
	} = $props();

	let fileNames = $state('');

	function handleSelect(files: FileList | null) {
		fileNames = files
			? Array.from(files)
					.map((file) => file.name)
					.join(', ')
			: '';
		onSelect?.(files);
	}
</script>

<FileUploadTrigger {acceptedFileTypes} {allowsMultiple} onSelect={handleSelect}>
	{#snippet children({ open })}
		<InputGroup
			{size}
			{label}
			{hint}
			{isDisabled}
			{isInvalid}
			{isRequired}
			{hideRequiredIndicator}
			class={className}
		>
			{#snippet trailingAddon()}
				<Button color="secondary" {size} {isDisabled} {isLoading} onclick={open}>
					{buttonText}
				</Button>
			{/snippet}
			<InputBase
				{size}
				{isDisabled}
				{isInvalid}
				{isRequired}
				readonly
				tabindex={-1}
				{placeholder}
				value={fileNames}
			/>
		</InputGroup>
	{/snippet}
</FileUploadTrigger>
