<script lang="ts">
	import { Textarea } from '$lib/components/base/textarea';
	import type { TextareaSize } from '$lib/components/base/textarea';
	import Preview from '$lib/docs/preview.svelte';

	const sizes: TextareaSize[] = ['sm', 'md'];
</script>

<svelte:head>
	<title>Textarea — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Textarea</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI textarea with sizes, validation, and hint text. Native
		<code class="text-secondary">&lt;textarea&gt;</code>
		with
		<code class="text-secondary">bind:value</code>.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Sizes">
			{#each sizes as size (size)}
				<Textarea
					{size}
					label={size}
					placeholder="Enter a description..."
					class="max-w-sm"
					rows={3}
				/>
			{/each}
		</Preview>
		<Preview title="Sizes" dark={true}>
			{#each sizes as size (size)}
				<Textarea
					{size}
					label={size}
					placeholder="Enter a description..."
					class="max-w-sm"
					rows={3}
				/>
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Invalid</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Invalid">
			<Textarea
				label="Description"
				placeholder="Enter a description..."
				isInvalid
				hint="This field is required."
				class="max-w-sm"
				rows={3}
			/>
		</Preview>
		<Preview title="Invalid" dark={true}>
			<Textarea
				label="Description"
				placeholder="Enter a description..."
				isInvalid
				hint="This field is required."
				class="max-w-sm"
				rows={3}
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Disabled</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Disabled">
			<Textarea
				label="Description"
				placeholder="Enter a description..."
				isDisabled
				hint="This field is locked."
				class="max-w-sm"
				rows={3}
			/>
		</Preview>
		<Preview title="Disabled" dark={true}>
			<Textarea
				label="Description"
				placeholder="Enter a description..."
				isDisabled
				hint="This field is locked."
				class="max-w-sm"
				rows={3}
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Required</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Required">
			<Textarea
				label="Description"
				placeholder="Enter a description..."
				isRequired
				tooltip="Shown on your public profile."
				class="max-w-sm"
				rows={3}
			/>
		</Preview>
		<Preview title="Required" dark={true}>
			<Textarea
				label="Description"
				placeholder="Enter a description..."
				isRequired
				tooltip="Shown on your public profile."
				class="max-w-sm"
				rows={3}
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">With hint</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Hint">
			<Textarea
				label="Description"
				placeholder="Enter a description..."
				hint="This is a hint text to help the user."
				class="max-w-sm"
				rows={3}
			/>
		</Preview>
		<Preview title="Hint" dark={true}>
			<Textarea
				label="Description"
				placeholder="Enter a description..."
				hint="This is a hint text to help the user."
				class="max-w-sm"
				rows={3}
			/>
		</Preview>
	</div>
</div>
