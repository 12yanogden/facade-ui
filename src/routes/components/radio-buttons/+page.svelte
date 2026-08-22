<script lang="ts">
	import { RadioButton, RadioGroup } from '$lib/components/base/radio-buttons';
	import Preview from '$lib/docs/preview.svelte';

	let smValue = $state('email');
	let mdValue = $state('email');
	let selectedValue = $state('weekly');
	let disabledValue = $state('on');
</script>

<svelte:head>
	<title>Radio buttons — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Radio buttons</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI radio group on Bits UI. Sizes
		<code class="text-secondary">sm</code>
		and
		<code class="text-secondary">md</code>, with
		<code class="text-secondary">bind:value</code>
		on the group.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Sizes">
			<div class="flex w-full flex-col gap-6 sm:flex-row">
				<RadioGroup bind:value={smValue} size="sm" class="flex-1">
					<RadioButton value="email" label="Email" hint="Small size." />
					<RadioButton value="sms" label="SMS" hint="Account alerts." />
				</RadioGroup>
				<RadioGroup bind:value={mdValue} size="md" class="flex-1">
					<RadioButton value="email" label="Email" hint="Medium size." />
					<RadioButton value="sms" label="SMS" hint="Account alerts." />
				</RadioGroup>
			</div>
		</Preview>
		<Preview title="Sizes" dark={true}>
			<div class="flex w-full flex-col gap-6 sm:flex-row">
				<RadioGroup bind:value={smValue} size="sm" class="flex-1">
					<RadioButton value="email" label="Email" hint="Small size." />
					<RadioButton value="sms" label="SMS" hint="Account alerts." />
				</RadioGroup>
				<RadioGroup bind:value={mdValue} size="md" class="flex-1">
					<RadioButton value="email" label="Email" hint="Medium size." />
					<RadioButton value="sms" label="SMS" hint="Account alerts." />
				</RadioGroup>
			</div>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Selected</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Selected">
			<RadioGroup bind:value={selectedValue} class="w-full">
				<RadioButton value="daily" label="Daily" />
				<RadioButton value="weekly" label="Weekly" />
				<RadioButton value="monthly" label="Monthly" />
			</RadioGroup>
		</Preview>
		<Preview title="Selected" dark={true}>
			<RadioGroup bind:value={selectedValue} class="w-full">
				<RadioButton value="daily" label="Daily" />
				<RadioButton value="weekly" label="Weekly" />
				<RadioButton value="monthly" label="Monthly" />
			</RadioGroup>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Disabled</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Disabled">
			<RadioGroup bind:value={disabledValue} class="w-full">
				<RadioButton value="on" isDisabled label="Disabled selected" />
				<RadioButton value="off" isDisabled label="Disabled" />
			</RadioGroup>
		</Preview>
		<Preview title="Disabled" dark={true}>
			<RadioGroup bind:value={disabledValue} class="w-full">
				<RadioButton value="on" isDisabled label="Disabled selected" />
				<RadioButton value="off" isDisabled label="Disabled" />
			</RadioGroup>
		</Preview>
	</div>
</div>
