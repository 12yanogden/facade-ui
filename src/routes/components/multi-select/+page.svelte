<script lang="ts">
	import { MultiSelect } from '$lib/components/base/select';
	import type { SelectItemType, SelectSize } from '$lib/components/base/select';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	const sizes: SelectSize[] = ['sm', 'md', 'lg'];

	const members: SelectItemType[] = [
		{ id: '@phoenix', label: 'Phoenix Baker', supportingText: '@phoenix' },
		{ id: '@olivia', label: 'Olivia Rhye', supportingText: '@olivia' },
		{ id: '@lana', label: 'Lana Steiner', supportingText: '@lana', isDisabled: true },
		{ id: '@demi', label: 'Demi Wilkinson', supportingText: '@demi' },
		{ id: '@candice', label: 'Candice Wu', supportingText: '@candice' },
		{ id: '@natali', label: 'Natali Craig', supportingText: '@natali' }
	];

	let hero = $state<string[]>(['@phoenix', '@olivia']);
	let defaultValue = $state<string[]>([]);
	let sizeValues = $state<Record<SelectSize, string[]>>({ sm: [], md: [], lg: [] });
	let disabledValue = $state<string[]>(['@olivia']);
	let searchOn = $state<string[]>([]);
	let searchOff = $state<string[]>([]);
	let footerValue = $state<string[]>(['@phoenix', '@demi']);
	let noFooter = $state<string[]>([]);
	let selectAll = $state<string[]>([]);
	let supporting = $state<string[]>(['@phoenix', '@olivia']);
</script>

<svelte:head>
	<title>Multi select components — Facade UI</title>
</svelte:head>

<PageHeader
	title="Multi select components"
	copyText="npx facade-ui add multi-select"
	description="Free and open-source Svelte multi select components built for modern applications and websites. These multi select components are built using Bits UI and styled with Tailwind CSS."
/>

<ExampleFrame>
	<MultiSelect
		bind:value={hero}
		items={members}
		label="Teams"
		hint="This is a hint text to help user."
		placeholder="Select teams"
		supportingText="16 users"
		isRequired
		class="w-full max-w-sm"
	/>
</ExampleFrame>

<InstallTabs item="multi-select" />

<section class="max-w-3xl">
	<h2 id="multi-select-examples" class="mt-10 text-lg font-semibold text-primary">
		Multi-select examples
	</h2>
	<p class="mt-2 text-tertiary">
		Below are examples and variations of this multi-select component:
	</p>
</section>

<ExampleFrame title="Default">
	<MultiSelect
		bind:value={defaultValue}
		items={members}
		label="Team members"
		hint="Select everyone who should be notified."
		placeholder="Select team members"
		class="w-full max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="Sizes" center={false}>
	<div class="mx-auto flex w-full max-w-sm flex-col gap-4">
		{#each sizes as size (size)}
			<MultiSelect
				{size}
				bind:value={sizeValues[size]}
				items={members}
				label={size}
				placeholder="Select team members"
			/>
		{/each}
	</div>
</ExampleFrame>

<ExampleFrame title="Disabled">
	<MultiSelect
		bind:value={disabledValue}
		items={members}
		label="Team members"
		hint="This field is locked."
		placeholder="Select team members"
		isDisabled
		class="w-full max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="Search">
	<MultiSelect
		bind:value={searchOn}
		items={members}
		label="Team members"
		hint="Filter the list from the popover search field."
		placeholder="Select team members"
		class="w-full max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="Search hidden">
	<MultiSelect
		bind:value={searchOff}
		items={members}
		label="Team members"
		hint="Search is hidden with showSearch false."
		placeholder="Select team members"
		showSearch={false}
		class="w-full max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="Footer">
	<MultiSelect
		bind:value={footerValue}
		items={members}
		label="Team members"
		hint="Reset and Select all appear in the footer."
		placeholder="Select team members"
		class="w-full max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="Footer hidden">
	<MultiSelect
		bind:value={noFooter}
		items={members}
		label="Team members"
		hint="Footer is hidden with showFooter false."
		placeholder="Select team members"
		showFooter={false}
		class="w-full max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="Select all">
	<MultiSelect
		bind:value={selectAll}
		items={members}
		label="Team members"
		hint="Select all skips disabled items."
		placeholder="Select team members"
		class="w-full max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="Supporting text">
	<MultiSelect
		bind:value={supporting}
		items={members}
		label="Teams"
		hint="supportingText sits next to the selected count."
		placeholder="Select teams"
		supportingText="16 users"
		class="w-full max-w-sm"
	/>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'What sizes are available for the multi-select?',
			answer: 'The multi-select supports sm, md, and lg. The default size is md.'
		},
		{
			question: 'How do I disable the multi-select?',
			answer: 'Set isDisabled to true. The trigger applies disabled styling and does not open.'
		},
		{
			question: 'How do I add a select all option?',
			answer:
				'Reset and Select all appear in the dropdown footer by default. Select all skips disabled items. Set showFooter to false to hide the footer.'
		},
		{
			question: 'How do I display supporting text next to the selected count?',
			answer:
				'Use supportingText to show additional context next to the selected items count, such as "16 users".'
		},
		{
			question: 'How do I hide the search input?',
			answer:
				'Set showSearch to false to remove the search field from the popover. Search is on by default.'
		},
		{
			question: 'How do I bind the selection in Svelte 5?',
			answer:
				'Use bind:value. The bound value is a string array of selected item ids — not a React Aria Selection set.'
		}
	]}
/>
