<script lang="ts">
	import ButtonGroup from '$lib/components/base/button-group';
	import type { ButtonGroupSize } from '$lib/components/base/button-group';
	import { Dot } from '$lib/components/foundations/dot-icon';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
	import PlaceholderIcon from '$lib/icons/placeholder.svelte';

	const sizes: ButtonGroupSize[] = ['sm', 'md', 'lg'];

	let sizeSelected = $state<string | undefined>('archive');
	let iconSelected = $state<string | undefined>('edit');
	let dotSelected = $state<string | undefined>('one');
	let singleSelected = $state<string | undefined>('today');
	let multipleSelected = $state<string[]>(['today']);
	let disabledItemSelected = $state<string | undefined>('archive');
</script>

<svelte:head>
	<title>Button groups — Facade UI</title>
</svelte:head>

<PageHeader
	title="Button group components"
	copyText="npx facade-ui add button-group"
	description="Free and open-source Svelte button groups built with Bits UI patterns and Tailwind CSS."
/>

<ExampleFrame>
	<ButtonGroup bind:value={sizeSelected}>
		<ButtonGroup.Item value="archive">Archive</ButtonGroup.Item>
		<ButtonGroup.Item value="edit">Edit</ButtonGroup.Item>
		<ButtonGroup.Item value="delete">Delete</ButtonGroup.Item>
	</ButtonGroup>
</ExampleFrame>

<InstallTabs item="button-group" />

<section class="max-w-3xl">
	<h2 id="button-group-examples" class="mt-10 text-lg font-semibold text-primary">
		Button group examples
	</h2>
	<p class="mt-2 text-tertiary">
		Below are examples and variations of this button group component:
	</p>
</section>

<ExampleFrame title="Sizes">
	{#each sizes as size (size)}
		<ButtonGroup {size} bind:value={sizeSelected}>
			<ButtonGroup.Item value="archive">Archive</ButtonGroup.Item>
			<ButtonGroup.Item value="edit">Edit</ButtonGroup.Item>
			<ButtonGroup.Item value="delete">Delete</ButtonGroup.Item>
		</ButtonGroup>
	{/each}
</ExampleFrame>

<ExampleFrame title="Leading icon">
	<ButtonGroup bind:value={iconSelected}>
		<ButtonGroup.Item value="archive" iconLeading={PlaceholderIcon}>Archive</ButtonGroup.Item>
		<ButtonGroup.Item value="edit" iconTrailing={PlaceholderIcon}>Edit</ButtonGroup.Item>
		<ButtonGroup.Item value="add" iconLeading={PlaceholderIcon} aria-label="Add" />
	</ButtonGroup>
</ExampleFrame>

<ExampleFrame title="With dot">
	<ButtonGroup bind:value={dotSelected}>
		<ButtonGroup.Item value="one" iconLeading={Dot}>Text</ButtonGroup.Item>
		<ButtonGroup.Item value="two" iconLeading={Dot}>Text</ButtonGroup.Item>
		<ButtonGroup.Item value="three" iconLeading={Dot}>Text</ButtonGroup.Item>
	</ButtonGroup>
</ExampleFrame>

<ExampleFrame title="Single selection">
	<ButtonGroup bind:value={singleSelected}>
		<ButtonGroup.Item value="today">Today</ButtonGroup.Item>
		<ButtonGroup.Item value="tomorrow">Tomorrow</ButtonGroup.Item>
		<ButtonGroup.Item value="thisweek">This week</ButtonGroup.Item>
	</ButtonGroup>
</ExampleFrame>

<ExampleFrame title="Multiple selection">
	<ButtonGroup selectionMode="multiple" bind:value={multipleSelected}>
		<ButtonGroup.Item value="today">Today</ButtonGroup.Item>
		<ButtonGroup.Item value="tomorrow">Tomorrow</ButtonGroup.Item>
		<ButtonGroup.Item value="thisweek">This week</ButtonGroup.Item>
	</ButtonGroup>
</ExampleFrame>

<ExampleFrame title="Disabled">
	<ButtonGroup isDisabled value="archive">
		<ButtonGroup.Item value="archive">Archive</ButtonGroup.Item>
		<ButtonGroup.Item value="edit">Edit</ButtonGroup.Item>
		<ButtonGroup.Item value="delete">Delete</ButtonGroup.Item>
	</ButtonGroup>
</ExampleFrame>

<ExampleFrame title="Disabled individual item">
	<ButtonGroup bind:value={disabledItemSelected}>
		<ButtonGroup.Item value="archive">Archive</ButtonGroup.Item>
		<ButtonGroup.Item value="edit">Edit</ButtonGroup.Item>
		<ButtonGroup.Item value="delete" isDisabled>Delete</ButtonGroup.Item>
	</ButtonGroup>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'What sizes are available for button groups?',
			answer:
				'Button groups support sm, md, and lg. Set size on ButtonGroup; items inherit size from context. The default size is md.'
		},
		{
			question: 'How do I handle selection?',
			answer:
				'Bind value on ButtonGroup. In single mode, value is a string. Clicking a selected item clears it. Use onclick on ButtonGroup.Item only when you need an extra handler besides selection.'
		},
		{
			question: 'How do I enable multiple selection?',
			answer:
				'Set selectionMode="multiple" and bind value to a string array. Each item toggles independently.'
		},
		{
			question: 'Can I use icons in button groups?',
			answer:
				'Yes. Pass a Svelte icon component or a snippet with data-icon to iconLeading or iconTrailing. Omit children and set aria-label for icon-only items.'
		},
		{
			question: 'How do I disable a button group?',
			answer:
				'Set isDisabled on ButtonGroup to disable every item, or set isDisabled on a single ButtonGroup.Item.'
		},
		{
			question: 'Can button group items navigate with href?',
			answer:
				'No. Items render native buttons and manage selection through bind:value. Use a Button with href when the control should navigate instead of toggle.'
		}
	]}
/>
