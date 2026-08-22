<script lang="ts">
	import { Checkbox } from '$lib/components/base/checkbox';
	import Preview from '$lib/docs/preview.svelte';

	let sm = $state(false);
	let md = $state(true);
	let selected = $state(true);
	let unselected = $state(false);
	let disabledOff = $state(false);
	let disabledOn = $state(true);
	let indeterminate = $state(false);
	let indeterminateFlag = $state(true);
</script>

<svelte:head>
	<title>Checkbox — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Checkbox</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI checkbox on Bits UI. Sizes
		<code class="text-secondary">sm</code>
		and
		<code class="text-secondary">md</code>, with
		<code class="text-secondary">bind:checked</code>
		and indeterminate.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Sizes">
			<Checkbox bind:checked={sm} size="sm" label="Small" hint="Default size." />
			<Checkbox bind:checked={md} size="md" label="Medium" hint="Larger hit target." />
		</Preview>
		<Preview title="Sizes" dark={true}>
			<Checkbox bind:checked={sm} size="sm" label="Small" hint="Default size." />
			<Checkbox bind:checked={md} size="md" label="Medium" hint="Larger hit target." />
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Selected</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Selected">
			<Checkbox bind:checked={unselected} label="Unchecked" />
			<Checkbox bind:checked={selected} label="Checked" />
		</Preview>
		<Preview title="Selected" dark={true}>
			<Checkbox bind:checked={unselected} label="Unchecked" />
			<Checkbox bind:checked={selected} label="Checked" />
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Disabled</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Disabled">
			<Checkbox bind:checked={disabledOff} isDisabled label="Disabled" />
			<Checkbox bind:checked={disabledOn} isDisabled label="Disabled checked" />
		</Preview>
		<Preview title="Disabled" dark={true}>
			<Checkbox bind:checked={disabledOff} isDisabled label="Disabled" />
			<Checkbox bind:checked={disabledOn} isDisabled label="Disabled checked" />
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Indeterminate</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Indeterminate">
			<Checkbox
				bind:checked={indeterminate}
				bind:isIndeterminate={indeterminateFlag}
				label="Partially selected"
				hint="Parent of a mixed group."
			/>
		</Preview>
		<Preview title="Indeterminate" dark={true}>
			<Checkbox
				bind:checked={indeterminate}
				bind:isIndeterminate={indeterminateFlag}
				label="Partially selected"
				hint="Parent of a mixed group."
			/>
		</Preview>
	</div>
</div>
