<script lang="ts">
	import { Button } from '$lib/components/base/buttons';
	import { FileUploadTrigger } from '$lib/components/base/file-upload-trigger';
	import Preview from '$lib/docs/preview.svelte';

	let names = $state<string[]>([]);
	let multiNames = $state<string[]>([]);

	function fileNames(list: FileList | null): string[] {
		return list ? Array.from(list).map((file) => file.name) : [];
	}
</script>

<svelte:head>
	<title>File upload trigger — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">File upload trigger</h1>
	<p class="mt-4 text-tertiary">
		Hidden file input that passes
		<code class="text-secondary">open</code>
		to its children snippet. Use any pressable — typically
		<code class="text-secondary">Button</code>
		— to open the system picker.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Button trigger</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Single file">
			<div class="flex flex-col gap-2">
				<FileUploadTrigger
					acceptedFileTypes={['image/png', 'image/jpeg']}
					onSelect={(list) => {
						names = fileNames(list);
					}}
				>
					{#snippet children({ open })}
						<Button color="secondary" onclick={open}>Upload</Button>
					{/snippet}
				</FileUploadTrigger>
				<p class="text-sm text-tertiary">
					{names.length ? names.join(', ') : 'No file selected'}
				</p>
			</div>
		</Preview>
		<Preview title="Single file" dark={true}>
			<div class="flex flex-col gap-2">
				<FileUploadTrigger
					acceptedFileTypes={['image/png', 'image/jpeg']}
					onSelect={(list) => {
						names = fileNames(list);
					}}
				>
					{#snippet children({ open })}
						<Button color="secondary" onclick={open}>Upload</Button>
					{/snippet}
				</FileUploadTrigger>
				<p class="text-sm text-tertiary">
					{names.length ? names.join(', ') : 'No file selected'}
				</p>
			</div>
		</Preview>
		<Preview title="Multiple files">
			<div class="flex flex-col gap-2">
				<FileUploadTrigger
					allowsMultiple
					onSelect={(list) => {
						multiNames = fileNames(list);
					}}
				>
					{#snippet children({ open })}
						<Button onclick={open}>Upload files</Button>
					{/snippet}
				</FileUploadTrigger>
				<p class="text-sm text-tertiary">
					{multiNames.length ? multiNames.join(', ') : 'No files selected'}
				</p>
			</div>
		</Preview>
		<Preview title="Multiple files" dark={true}>
			<div class="flex flex-col gap-2">
				<FileUploadTrigger
					allowsMultiple
					onSelect={(list) => {
						multiNames = fileNames(list);
					}}
				>
					{#snippet children({ open })}
						<Button onclick={open}>Upload files</Button>
					{/snippet}
				</FileUploadTrigger>
				<p class="text-sm text-tertiary">
					{multiNames.length ? multiNames.join(', ') : 'No files selected'}
				</p>
			</div>
		</Preview>
	</div>
</div>
