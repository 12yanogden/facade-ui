<script lang="ts">
	import { Checkbox } from '$lib/components/base/checkbox';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	let remember = $state(false);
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
	<title>Checkbox components — Facade UI</title>
</svelte:head>

<PageHeader
	title="Checkbox components"
	copyText="npx facade-ui add checkbox"
	description="Free and open-source Svelte checkbox components built for modern applications and websites. These checkboxes are built using Bits UI and styled with Tailwind CSS."
/>

<ExampleFrame>
	<Checkbox
		bind:checked={remember}
		label="Remember me"
		hint="Save my login details for next time."
	/>
</ExampleFrame>

<InstallTabs item="checkbox" />

<section class="max-w-3xl">
	<h2 id="checkbox-examples" class="mt-10 text-lg font-semibold text-primary">Checkbox examples</h2>
	<p class="mt-2 text-tertiary">Below are examples and variations of this checkbox component:</p>
</section>

<ExampleFrame title="Sizes">
	<Checkbox bind:checked={sm} size="sm" label="Small" hint="Default size." />
	<Checkbox bind:checked={md} size="md" label="Medium" hint="Larger hit target." />
</ExampleFrame>

<ExampleFrame title="Selected">
	<Checkbox bind:checked={unselected} label="Unchecked" />
	<Checkbox bind:checked={selected} label="Checked" />
</ExampleFrame>

<ExampleFrame title="Disabled">
	<Checkbox bind:checked={disabledOff} isDisabled label="Disabled" />
	<Checkbox bind:checked={disabledOn} isDisabled label="Disabled checked" />
</ExampleFrame>

<ExampleFrame title="Indeterminate">
	<Checkbox
		bind:checked={indeterminate}
		bind:isIndeterminate={indeterminateFlag}
		label="Partially selected"
		hint="Parent of a mixed group."
	/>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'What sizes are available for checkboxes?',
			answer: 'Checkboxes support sm and md. Set size on the component; sm is the default.'
		},
		{
			question: 'How do I handle indeterminate state in checkboxes?',
			answer:
				'Bind isIndeterminate for a mixed parent state. This is useful when some but not all child items are selected.'
		},
		{
			question: 'Can I add a description or hint text to checkboxes?',
			answer:
				'Yes. Pass label for the main text and hint for supporting copy below the label. Both are optional.'
		},
		{
			question: 'How do I control checkbox state in Svelte 5?',
			answer:
				'Use bind:checked. Set isDisabled to prevent interaction. The checked binding is a boolean.'
		},
		{
			question: 'How do I create a checkbox group?',
			answer:
				'Render multiple Checkbox components, each with its own bind:checked. Give each input a unique value or name when submitting a form.'
		},
		{
			question: 'Are checkboxes accessible?',
			answer:
				'Yes. The checkbox is built on Bits UI, which provides keyboard support, ARIA attributes, and focus management. Space toggles the control.'
		}
	]}
/>
