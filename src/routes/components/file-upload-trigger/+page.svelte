<script lang="ts">
	import { Button } from '$lib/components/base/buttons';
	import { FileUploadTrigger } from '$lib/components/base/file-upload-trigger';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	let names = $state<string[]>([]);
	let multiNames = $state<string[]>([]);

	function fileNames(list: FileList | null): string[] {
		return list ? Array.from(list).map((file) => file.name) : [];
	}
</script>

<svelte:head>
	<title>File upload trigger — Facade UI</title>
</svelte:head>

<PageHeader
	title="File upload trigger"
	copyText="npx facade-ui add file-upload-trigger"
	description="Free and open-source Svelte file upload trigger built for modern applications and websites. A hidden file input that passes open to its children snippet so any pressable can open the system picker."
/>

<ExampleFrame>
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
</ExampleFrame>

<InstallTabs item="file-upload-trigger" />

<section class="max-w-3xl">
	<h2 id="file-upload-trigger-examples" class="mt-10 text-lg font-semibold text-primary">
		File upload trigger examples
	</h2>
	<p class="mt-2 text-tertiary">Below are examples and variations of this file upload trigger:</p>
</section>

<ExampleFrame title="Single file">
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
</ExampleFrame>

<ExampleFrame title="Multiple files">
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
</ExampleFrame>

<Faq
	items={[
		{
			question: 'How do I open the file picker?',
			answer:
				'Pass a children snippet that receives open. Call open from a Button onclick, or any other pressable.'
		},
		{
			question: 'How do I accept specific file types?',
			answer:
				'Pass acceptedFileTypes as an array of MIME types, such as image/png or image/jpeg. They are joined into the native accept attribute.'
		},
		{
			question: 'Can I upload multiple files?',
			answer:
				'Yes. Set allowsMultiple. The picker allows more than one file, and onSelect receives the full FileList.'
		},
		{
			question: 'How do I handle selected files?',
			answer:
				'Pass onSelect. It receives a FileList or null after the user chooses files. Read names, sizes, or upload the files from that callback.'
		},
		{
			question: 'Can I accept a directory?',
			answer:
				'Set acceptDirectory to enable the native directory picker where the browser supports it. Combine it with allowsMultiple when you need every file in the folder.'
		}
	]}
/>
