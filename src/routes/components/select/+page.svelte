<script lang="ts">
	import { MultiSelect, Select } from '$lib/components/base/select';
	import type { SelectItemType, SelectSize } from '$lib/components/base/select';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
	import { Mail01 } from '$lib/icons';
	import PlaceholderIcon from '$lib/icons/placeholder.svelte';

	const sizes: SelectSize[] = ['sm', 'md', 'lg'];

	const members: SelectItemType[] = [
		{ id: '@phoenix', label: 'Phoenix Baker', supportingText: '@phoenix' },
		{ id: '@olivia', label: 'Olivia Rhye', supportingText: '@olivia' },
		{ id: '@lana', label: 'Lana Steiner', supportingText: '@lana', isDisabled: true },
		{ id: '@demi', label: 'Demi Wilkinson', supportingText: '@demi' },
		{ id: '@candice', label: 'Candice Wu', supportingText: '@candice' },
		{ id: '@natali', label: 'Natali Craig', supportingText: '@natali' }
	];

	const avatars: SelectItemType[] = [
		{
			id: '@phoenix',
			label: 'Phoenix Baker',
			supportingText: '@phoenix',
			avatarUrl: 'https://www.untitledui.com/images/avatars/phoenix-baker?fm=webp&q=80'
		},
		{
			id: '@olivia',
			label: 'Olivia Rhye',
			supportingText: '@olivia',
			avatarUrl: 'https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80'
		},
		{
			id: '@lana',
			label: 'Lana Steiner',
			supportingText: '@lana',
			avatarUrl: 'https://www.untitledui.com/images/avatars/lana-steiner?fm=webp&q=80'
		}
	];

	const withIcons: SelectItemType[] = [
		{ id: 'design', label: 'Design', icon: PlaceholderIcon },
		{ id: 'engineering', label: 'Engineering', icon: PlaceholderIcon },
		{ id: 'marketing', label: 'Marketing', icon: PlaceholderIcon }
	];

	let hero = $state('');
	let sizeValues = $state<Record<SelectSize, string>>({ sm: '', md: '', lg: '' });
	let supporting = $state('');
	let avatarValue = $state('');
	let iconValue = $state('');
	let disabledValue = $state('');
	let invalidValue = $state('');
	let nativeValue = $state('olivia');
	let multiValues = $state<string[]>([]);
	let multiSizeValues = $state<Record<SelectSize, string[]>>({ sm: [], md: [], lg: [] });
	let comboSizes = $state<Record<SelectSize, string>>({ sm: '', md: '', lg: '' });
	let comboIcon = $state('');
	let comboDisabled = $state('');
	let comboInvalid = $state('');
</script>

<svelte:head>
	<title>Select components — Facade UI</title>
</svelte:head>

<PageHeader
	title="Select components"
	copyText="npx facade-ui add select"
	description="Free and open-source Svelte select components built for modern applications and websites. These select components are built using Bits UI and styled with Tailwind CSS."
/>

<ExampleFrame>
	<Select
		bind:value={hero}
		items={members}
		label="Team member"
		hint="This is a hint text to help user."
		placeholder="Select team member"
		isRequired
		class="w-full max-w-sm"
	/>
</ExampleFrame>

<InstallTabs item="select" />

<section class="max-w-3xl">
	<h2 id="select-examples" class="mt-10 text-lg font-semibold text-primary">Select examples</h2>
	<p class="mt-2 text-tertiary">Below are examples and variations of this select component:</p>
</section>

<ExampleFrame title="Sizes" center={false}>
	<div class="mx-auto flex w-full max-w-sm flex-col gap-4">
		{#each sizes as size (size)}
			<Select
				{size}
				bind:value={sizeValues[size]}
				items={members}
				label={size}
				placeholder="Select team member"
			/>
		{/each}
	</div>
</ExampleFrame>

<ExampleFrame title="Supporting text">
	<Select
		bind:value={supporting}
		items={members}
		label="Team member"
		hint="This is a hint text to help the user."
		tooltip="Choose who should receive this invite."
		placeholder="Select team member"
		isRequired
		class="w-full max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="Avatar and icon" center={false}>
	<div class="mx-auto flex w-full max-w-sm flex-col gap-4">
		<Select
			bind:value={avatarValue}
			items={avatars}
			label="Assignee"
			placeholder="Select teammate"
		/>
		<Select
			bind:value={iconValue}
			items={withIcons}
			label="Department"
			placeholder="Select department"
		/>
	</div>
</ExampleFrame>

<ExampleFrame title="Disabled">
	<Select
		bind:value={disabledValue}
		items={members}
		label="Team member"
		placeholder="Select team member"
		hint="This field is locked."
		isDisabled
		class="w-full max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="Invalid">
	<Select
		bind:value={invalidValue}
		items={members}
		label="Team member"
		placeholder="Select team member"
		hint="Please select a team member."
		isInvalid
		isRequired
		class="w-full max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="ComboBox" center={false}>
	<div class="mx-auto flex w-full max-w-sm flex-col gap-4">
		{#each sizes as size (size)}
			<Select.ComboBox
				{size}
				bind:value={comboSizes[size]}
				items={members}
				label={size}
				placeholder="Search"
			/>
		{/each}
	</div>
</ExampleFrame>

<ExampleFrame title="ComboBox icon">
	<Select.ComboBox
		bind:value={comboIcon}
		items={members}
		icon={Mail01}
		label="Search"
		hint="This is a hint text to help the user."
		tooltip="Type to filter team members."
		placeholder="Search"
		isRequired
		class="w-full max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="ComboBox disabled">
	<Select.ComboBox
		bind:value={comboDisabled}
		items={members}
		label="Search"
		placeholder="Search"
		hint="This field is locked."
		isDisabled
		class="w-full max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="ComboBox invalid">
	<Select.ComboBox
		bind:value={comboInvalid}
		items={members}
		label="Search"
		placeholder="Search"
		hint="Please select a team member."
		isInvalid
		isRequired
		class="w-full max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="Multi-select">
	<MultiSelect
		bind:value={multiValues}
		items={members}
		label="Team members"
		hint="Select everyone who should be notified."
		placeholder="Select team members"
		class="w-full max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="Multi-select sizes" center={false}>
	<div class="mx-auto flex w-full max-w-sm flex-col gap-4">
		{#each sizes as size (size)}
			<MultiSelect
				{size}
				bind:value={multiSizeValues[size]}
				items={members}
				label={size}
				placeholder="Select team members"
			/>
		{/each}
	</div>
</ExampleFrame>

<ExampleFrame title="Native">
	<Select.Native
		bind:value={nativeValue}
		label="Team member"
		hint="Native select fallback."
		class="w-full max-w-sm"
		options={[
			{ label: 'Olivia Rhye', value: 'olivia' },
			{ label: 'Phoenix Baker', value: 'phoenix' },
			{ label: 'Lana Steiner', value: 'lana' }
		]}
	/>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'What sizes are available for the select?',
			answer: 'The select supports sm, md, and lg. The default size is sm.'
		},
		{
			question: 'How do I disable the select?',
			answer: 'Set isDisabled to true. The trigger applies disabled styling and does not open.'
		},
		{
			question: 'Can I add a search to the select?',
			answer:
				'Yes. Use Select.ComboBox instead of Select for searchable typeahead. Bind the selected id with bind:value.'
		},
		{
			question: 'How do I add icons or avatars to select items?',
			answer:
				'Pass icon for a leading icon or avatarUrl for a leading avatar on each item. You can also pass icon on Select.ComboBox to show an icon in the trigger.'
		},
		{
			question: 'How do I bind the selected value in Svelte 5?',
			answer:
				'Use bind:value. Single select binds a string id. MultiSelect binds a string array. Select.Native binds the option value.'
		},
		{
			question: 'Is the select accessible?',
			answer:
				'Yes. The select is built on Bits UI, which provides keyboard navigation, screen reader support, and ARIA attributes.'
		}
	]}
/>
