<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Attachment } from 'svelte/attachments';

	let {
		acceptedFileTypes,
		allowsMultiple = false,
		defaultCamera,
		onSelect,
		acceptDirectory = false,
		children
	}: {
		acceptedFileTypes?: string[];
		allowsMultiple?: boolean;
		defaultCamera?: 'user' | 'environment';
		onSelect?: (files: FileList | null) => void;
		acceptDirectory?: boolean;
		children: Snippet<[{ open: () => void }]>;
	} = $props();

	let inputEl: HTMLInputElement | undefined;

	const attachInput: Attachment<HTMLInputElement> = (node) => {
		inputEl = node;
		return () => {
			if (inputEl === node) inputEl = undefined;
		};
	};

	function open() {
		if (!inputEl) return;
		inputEl.value = '';
		inputEl.click();
	}
</script>

{@render children({ open })}
<input
	{@attach attachInput}
	type="file"
	class="hidden"
	accept={acceptedFileTypes?.join(',')}
	multiple={allowsMultiple}
	capture={defaultCamera}
	webkitdirectory={acceptDirectory ? true : undefined}
	onchange={(event) => onSelect?.(event.currentTarget.files)}
/>
