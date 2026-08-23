<script lang="ts">
	import { MultiSelect } from '$lib/components/base/select';
	import type { SelectItemType, SelectSize } from '$lib/components/base/select';
	import Preview from '$lib/docs/preview.svelte';

	const sizes: SelectSize[] = ['sm', 'md', 'lg'];

	const members: SelectItemType[] = [
		{ id: '@phoenix', label: 'Phoenix Baker', supportingText: '@phoenix' },
		{ id: '@olivia', label: 'Olivia Rhye', supportingText: '@olivia' },
		{ id: '@lana', label: 'Lana Steiner', supportingText: '@lana', isDisabled: true },
		{ id: '@demi', label: 'Demi Wilkinson', supportingText: '@demi' },
		{ id: '@candice', label: 'Candice Wu', supportingText: '@candice' },
		{ id: '@natali', label: 'Natali Craig', supportingText: '@natali' }
	];

	let defaultLight = $state<string[]>([]);
	let defaultDark = $state<string[]>([]);
	let sizeLight = $state<Record<SelectSize, string[]>>({ sm: [], md: [], lg: [] });
	let sizeDark = $state<Record<SelectSize, string[]>>({ sm: [], md: [], lg: [] });
	let disabledLight = $state<string[]>(['@olivia']);
	let disabledDark = $state<string[]>(['@olivia']);
	let searchOnLight = $state<string[]>([]);
	let searchOnDark = $state<string[]>([]);
	let searchOffLight = $state<string[]>([]);
	let searchOffDark = $state<string[]>([]);
	let footerLight = $state<string[]>(['@phoenix', '@demi']);
	let footerDark = $state<string[]>(['@phoenix', '@demi']);
	let noFooterLight = $state<string[]>([]);
	let noFooterDark = $state<string[]>([]);
	let selectAllLight = $state<string[]>([]);
	let selectAllDark = $state<string[]>([]);
	let supportingLight = $state<string[]>(['@phoenix', '@olivia']);
	let supportingDark = $state<string[]>(['@phoenix', '@olivia']);
</script>

<svelte:head>
	<title>Multi-select — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Multi-select</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI multi-select on Bits UI.
		<code class="text-secondary">bind:value</code>
		is
		<code class="text-secondary">string[]</code>. Search, footer actions, and
		<code class="text-secondary">supportingText</code>
		match the public Untitled API.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Default</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Default">
			<MultiSelect
				bind:value={defaultLight}
				items={members}
				label="Team members"
				hint="Select everyone who should be notified."
				placeholder="Select team members"
				class="w-full max-w-sm"
			/>
		</Preview>
		<Preview title="Default" dark={true}>
			<MultiSelect
				bind:value={defaultDark}
				items={members}
				label="Team members"
				hint="Select everyone who should be notified."
				placeholder="Select team members"
				class="w-full max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Sizes">
			{#each sizes as size (size)}
				<MultiSelect
					{size}
					bind:value={sizeLight[size]}
					items={members}
					label={size}
					placeholder="Select team members"
					class="w-full max-w-sm"
				/>
			{/each}
		</Preview>
		<Preview title="Sizes" dark={true}>
			{#each sizes as size (size)}
				<MultiSelect
					{size}
					bind:value={sizeDark[size]}
					items={members}
					label={size}
					placeholder="Select team members"
					class="w-full max-w-sm"
				/>
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Disabled</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Disabled">
			<MultiSelect
				bind:value={disabledLight}
				items={members}
				label="Team members"
				hint="This field is locked."
				placeholder="Select team members"
				isDisabled
				class="w-full max-w-sm"
			/>
		</Preview>
		<Preview title="Disabled" dark={true}>
			<MultiSelect
				bind:value={disabledDark}
				items={members}
				label="Team members"
				hint="This field is locked."
				placeholder="Select team members"
				isDisabled
				class="w-full max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Search</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Search">
			<MultiSelect
				bind:value={searchOnLight}
				items={members}
				label="Team members"
				hint="Filter the list from the popover search field."
				placeholder="Select team members"
				class="w-full max-w-sm"
			/>
		</Preview>
		<Preview title="Search" dark={true}>
			<MultiSelect
				bind:value={searchOnDark}
				items={members}
				label="Team members"
				hint="Filter the list from the popover search field."
				placeholder="Select team members"
				class="w-full max-w-sm"
			/>
		</Preview>
		<Preview title="Search hidden">
			<MultiSelect
				bind:value={searchOffLight}
				items={members}
				label="Team members"
				hint="Search is hidden with showSearch false."
				placeholder="Select team members"
				showSearch={false}
				class="w-full max-w-sm"
			/>
		</Preview>
		<Preview title="Search hidden" dark={true}>
			<MultiSelect
				bind:value={searchOffDark}
				items={members}
				label="Team members"
				hint="Search is hidden with showSearch false."
				placeholder="Select team members"
				showSearch={false}
				class="w-full max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Footer</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Footer">
			<MultiSelect
				bind:value={footerLight}
				items={members}
				label="Team members"
				hint="Reset and Select all appear in the footer."
				placeholder="Select team members"
				class="w-full max-w-sm"
			/>
		</Preview>
		<Preview title="Footer" dark={true}>
			<MultiSelect
				bind:value={footerDark}
				items={members}
				label="Team members"
				hint="Reset and Select all appear in the footer."
				placeholder="Select team members"
				class="w-full max-w-sm"
			/>
		</Preview>
		<Preview title="Footer hidden">
			<MultiSelect
				bind:value={noFooterLight}
				items={members}
				label="Team members"
				hint="Footer is hidden with showFooter false."
				placeholder="Select team members"
				showFooter={false}
				class="w-full max-w-sm"
			/>
		</Preview>
		<Preview title="Footer hidden" dark={true}>
			<MultiSelect
				bind:value={noFooterDark}
				items={members}
				label="Team members"
				hint="Footer is hidden with showFooter false."
				placeholder="Select team members"
				showFooter={false}
				class="w-full max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Select all</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Select all">
			<MultiSelect
				bind:value={selectAllLight}
				items={members}
				label="Team members"
				hint="Select all skips disabled items."
				placeholder="Select team members"
				class="w-full max-w-sm"
			/>
		</Preview>
		<Preview title="Select all" dark={true}>
			<MultiSelect
				bind:value={selectAllDark}
				items={members}
				label="Team members"
				hint="Select all skips disabled items."
				placeholder="Select team members"
				class="w-full max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Supporting text</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Supporting text">
			<MultiSelect
				bind:value={supportingLight}
				items={members}
				label="Teams"
				hint="supportingText sits next to the selected count."
				placeholder="Select teams"
				supportingText="16 users"
				class="w-full max-w-sm"
			/>
		</Preview>
		<Preview title="Supporting text" dark={true}>
			<MultiSelect
				bind:value={supportingDark}
				items={members}
				label="Teams"
				hint="supportingText sits next to the selected count."
				placeholder="Select teams"
				supportingText="16 users"
				class="w-full max-w-sm"
			/>
		</Preview>
	</div>
</div>
