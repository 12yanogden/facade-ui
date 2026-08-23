<script lang="ts">
	import { MultiSelect, Select } from '$lib/components/base/select';
	import type { SelectItemType, SelectSize } from '$lib/components/base/select';
	import Preview from '$lib/docs/preview.svelte';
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

	let sizeValues = $state<Record<SelectSize, string>>({ sm: '', md: '', lg: '' });
	let supporting = $state('');
	let avatarValue = $state('');
	let iconValue = $state('');
	let disabledValue = $state('');
	let invalidValue = $state('');
	let nativeValue = $state('olivia');
	let multiValues = $state<string[]>([]);
	let multiSizeValues = $state<Record<SelectSize, string[]>>({ sm: [], md: [], lg: [] });

	let comboSizesLight = $state<Record<SelectSize, string>>({ sm: '', md: '', lg: '' });
	let comboSizesDark = $state<Record<SelectSize, string>>({ sm: '', md: '', lg: '' });
	let comboIconLight = $state('');
	let comboIconDark = $state('');
	let comboDisabledLight = $state('');
	let comboDisabledDark = $state('');
	let comboInvalidLight = $state('');
	let comboInvalidDark = $state('');
</script>

<svelte:head>
	<title>Select — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Select</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI select and multi-select on Bits UI. Single
		<code class="text-secondary">bind:value</code>
		is a string; multi-select binds
		<code class="text-secondary">string[]</code>. Use
		<code class="text-secondary">Select.ComboBox</code>
		for searchable typeahead.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Sizes">
			{#each sizes as size (size)}
				<Select
					{size}
					bind:value={sizeValues[size]}
					items={members}
					label={size}
					placeholder="Select team member"
					class="w-full max-w-sm"
				/>
			{/each}
		</Preview>
		<Preview title="Sizes" dark={true}>
			{#each sizes as size (size)}
				<Select
					{size}
					bind:value={sizeValues[size]}
					items={members}
					label={size}
					placeholder="Select team member"
					class="w-full max-w-sm"
				/>
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Supporting text</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Supporting text">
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
		</Preview>
		<Preview title="Supporting text" dark={true}>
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
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Avatar and icon</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Avatar and icon">
			<Select
				bind:value={avatarValue}
				items={avatars}
				label="Assignee"
				placeholder="Select teammate"
				class="w-full max-w-sm"
			/>
			<Select
				bind:value={iconValue}
				items={withIcons}
				label="Department"
				placeholder="Select department"
				class="w-full max-w-sm"
			/>
		</Preview>
		<Preview title="Avatar and icon" dark={true}>
			<Select
				bind:value={avatarValue}
				items={avatars}
				label="Assignee"
				placeholder="Select teammate"
				class="w-full max-w-sm"
			/>
			<Select
				bind:value={iconValue}
				items={withIcons}
				label="Department"
				placeholder="Select department"
				class="w-full max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Disabled</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Disabled">
			<Select
				bind:value={disabledValue}
				items={members}
				label="Team member"
				placeholder="Select team member"
				hint="This field is locked."
				isDisabled
				class="w-full max-w-sm"
			/>
		</Preview>
		<Preview title="Disabled" dark={true}>
			<Select
				bind:value={disabledValue}
				items={members}
				label="Team member"
				placeholder="Select team member"
				hint="This field is locked."
				isDisabled
				class="w-full max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Invalid</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Invalid">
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
		</Preview>
		<Preview title="Invalid" dark={true}>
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
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">ComboBox</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="ComboBox sizes">
			{#each sizes as size (size)}
				<Select.ComboBox
					{size}
					bind:value={comboSizesLight[size]}
					items={members}
					label={size}
					placeholder="Search"
					class="w-full max-w-sm"
				/>
			{/each}
		</Preview>
		<Preview title="ComboBox sizes" dark={true}>
			{#each sizes as size (size)}
				<Select.ComboBox
					{size}
					bind:value={comboSizesDark[size]}
					items={members}
					label={size}
					placeholder="Search"
					class="w-full max-w-sm"
				/>
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">ComboBox icon</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="ComboBox icon">
			<Select.ComboBox
				bind:value={comboIconLight}
				items={members}
				icon={Mail01}
				label="Search"
				hint="This is a hint text to help the user."
				tooltip="Type to filter team members."
				placeholder="Search"
				isRequired
				class="w-full max-w-sm"
			/>
		</Preview>
		<Preview title="ComboBox icon" dark={true}>
			<Select.ComboBox
				bind:value={comboIconDark}
				items={members}
				icon={Mail01}
				label="Search"
				hint="This is a hint text to help the user."
				tooltip="Type to filter team members."
				placeholder="Search"
				isRequired
				class="w-full max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">ComboBox disabled</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="ComboBox disabled">
			<Select.ComboBox
				bind:value={comboDisabledLight}
				items={members}
				label="Search"
				placeholder="Search"
				hint="This field is locked."
				isDisabled
				class="w-full max-w-sm"
			/>
		</Preview>
		<Preview title="ComboBox disabled" dark={true}>
			<Select.ComboBox
				bind:value={comboDisabledDark}
				items={members}
				label="Search"
				placeholder="Search"
				hint="This field is locked."
				isDisabled
				class="w-full max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">ComboBox invalid</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="ComboBox invalid">
			<Select.ComboBox
				bind:value={comboInvalidLight}
				items={members}
				label="Search"
				placeholder="Search"
				hint="Please select a team member."
				isInvalid
				isRequired
				class="w-full max-w-sm"
			/>
		</Preview>
		<Preview title="ComboBox invalid" dark={true}>
			<Select.ComboBox
				bind:value={comboInvalidDark}
				items={members}
				label="Search"
				placeholder="Search"
				hint="Please select a team member."
				isInvalid
				isRequired
				class="w-full max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Multi-select</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Multi-select">
			<MultiSelect
				bind:value={multiValues}
				items={members}
				label="Team members"
				hint="Select everyone who should be notified."
				placeholder="Select team members"
				class="w-full max-w-sm"
			/>
		</Preview>
		<Preview title="Multi-select" dark={true}>
			<MultiSelect
				bind:value={multiValues}
				items={members}
				label="Team members"
				hint="Select everyone who should be notified."
				placeholder="Select team members"
				class="w-full max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Multi-select sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Multi-select sizes">
			{#each sizes as size (size)}
				<MultiSelect
					{size}
					bind:value={multiSizeValues[size]}
					items={members}
					label={size}
					placeholder="Select team members"
					class="w-full max-w-sm"
				/>
			{/each}
		</Preview>
		<Preview title="Multi-select sizes" dark={true}>
			{#each sizes as size (size)}
				<MultiSelect
					{size}
					bind:value={multiSizeValues[size]}
					items={members}
					label={size}
					placeholder="Select team members"
					class="w-full max-w-sm"
				/>
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Native</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Native">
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
		</Preview>
		<Preview title="Native" dark={true}>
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
		</Preview>
	</div>
</div>
