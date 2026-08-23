<script lang="ts">
	import { Textarea } from '$lib/components/base/textarea';
	import type { TextareaSize } from '$lib/components/base/textarea';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	const sizes: TextareaSize[] = ['sm', 'md'];
</script>

<svelte:head>
	<title>Textarea components — Facade UI</title>
</svelte:head>

<PageHeader
	title="Textarea components"
	copyText="npx facade-ui add textarea"
	description="Free and open-source Svelte textarea components built for modern applications and websites. These textareas are built using Bits UI patterns and styled with Tailwind CSS."
/>

<ExampleFrame>
	<Textarea
		label="Description"
		placeholder="Enter a description..."
		hint="This is a hint text to help user."
		isRequired
		class="max-w-sm"
		rows={3}
	/>
</ExampleFrame>

<InstallTabs item="textarea" />

<section class="max-w-3xl">
	<h2 id="textarea-examples" class="mt-10 text-lg font-semibold text-primary">Textarea examples</h2>
	<p class="mt-2 text-tertiary">Below are examples and variations of this textarea component:</p>
</section>

<ExampleFrame title="Sizes" center={false}>
	<div class="mx-auto flex w-full max-w-sm flex-col gap-4">
		{#each sizes as size (size)}
			<Textarea {size} label={size} placeholder="Enter a description..." rows={3} />
		{/each}
	</div>
</ExampleFrame>

<ExampleFrame title="Invalid">
	<Textarea
		label="Description"
		placeholder="Enter a description..."
		isInvalid
		hint="This field is required."
		class="max-w-sm"
		rows={3}
	/>
</ExampleFrame>

<ExampleFrame title="Disabled">
	<Textarea
		label="Description"
		placeholder="Enter a description..."
		isDisabled
		hint="This field is locked."
		class="max-w-sm"
		rows={3}
	/>
</ExampleFrame>

<ExampleFrame title="Required">
	<Textarea
		label="Description"
		placeholder="Enter a description..."
		isRequired
		tooltip="Shown on your public profile."
		class="max-w-sm"
		rows={3}
	/>
</ExampleFrame>

<ExampleFrame title="With hint">
	<Textarea
		label="Description"
		placeholder="Enter a description..."
		hint="This is a hint text to help the user."
		class="max-w-sm"
		rows={3}
	/>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'What sizes are available for textareas?',
			answer: 'Textareas support sm and md. Set size on the component; sm is the default.'
		},
		{
			question: 'How do I validate a textarea?',
			answer:
				'Set isInvalid and pass hint for the error message. The field shows error styling when isInvalid is true.'
		},
		{
			question: 'How do I disable a textarea?',
			answer: 'Set isDisabled to true. The field applies disabled styling and ignores input.'
		},
		{
			question: 'How do I add a label, hint, or tooltip?',
			answer:
				'Pass label for the field title, hint for persistent help text, and tooltip for a help icon on the label. Use isRequired to mark the field required.'
		},
		{
			question: 'How do I bind textarea values in Svelte 5?',
			answer:
				'Use bind:value on Textarea. The control is a native textarea, so the bound value is a string.'
		}
	]}
/>
