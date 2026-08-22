<script lang="ts">
	import { Toggle } from '$lib/components/base/toggle';
	import Preview from '$lib/docs/preview.svelte';

	let sm = $state(false);
	let md = $state(true);
	let selected = $state(true);
	let unselected = $state(false);
	let disabledOff = $state(false);
	let disabledOn = $state(true);
	let slimOff = $state(false);
	let slimOn = $state(true);
</script>

<svelte:head>
	<title>Toggle — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Toggle</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI toggle on Bits UI Switch. Sizes
		<code class="text-secondary">sm</code>
		and
		<code class="text-secondary">md</code>, plus a slim variant, with
		<code class="text-secondary">bind:checked</code>.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Sizes">
			<Toggle bind:checked={sm} size="sm" label="Small" hint="Default size." />
			<Toggle bind:checked={md} size="md" label="Medium" hint="Larger track." />
		</Preview>
		<Preview title="Sizes" dark={true}>
			<Toggle bind:checked={sm} size="sm" label="Small" hint="Default size." />
			<Toggle bind:checked={md} size="md" label="Medium" hint="Larger track." />
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Selected</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Selected">
			<Toggle bind:checked={unselected} label="Off" />
			<Toggle bind:checked={selected} label="On" />
		</Preview>
		<Preview title="Selected" dark={true}>
			<Toggle bind:checked={unselected} label="Off" />
			<Toggle bind:checked={selected} label="On" />
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Disabled</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Disabled">
			<Toggle bind:checked={disabledOff} isDisabled label="Disabled" />
			<Toggle bind:checked={disabledOn} isDisabled label="Disabled on" />
		</Preview>
		<Preview title="Disabled" dark={true}>
			<Toggle bind:checked={disabledOff} isDisabled label="Disabled" />
			<Toggle bind:checked={disabledOn} isDisabled label="Disabled on" />
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Slim</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Slim">
			<Toggle bind:checked={slimOff} slim label="Slim off" hint="Narrow track." />
			<Toggle bind:checked={slimOn} slim size="md" label="Slim on" hint="Medium slim." />
		</Preview>
		<Preview title="Slim" dark={true}>
			<Toggle bind:checked={slimOff} slim label="Slim off" hint="Narrow track." />
			<Toggle bind:checked={slimOn} slim size="md" label="Slim on" hint="Medium slim." />
		</Preview>
	</div>
</div>
