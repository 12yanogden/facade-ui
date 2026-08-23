<script lang="ts">
	import { RadioButton, RadioGroup } from '$lib/components/base/radio-buttons';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	let heroValue = $state('basic');
	let smValue = $state('email');
	let mdValue = $state('email');
	let selectedValue = $state('weekly');
	let disabledValue = $state('on');
</script>

<svelte:head>
	<title>Radio button components — Facade UI</title>
</svelte:head>

<PageHeader
	title="Radio button components"
	copyText="npx facade-ui add radio-buttons"
	description="Free and open-source Svelte radio button components built for modern applications and websites. These radio buttons are built using Bits UI and styled with Tailwind CSS."
/>

<ExampleFrame>
	<RadioGroup bind:value={heroValue} class="w-full max-w-sm">
		<RadioButton value="basic" label="Basic plan" hint="Up to 10 users and 20 GB data." />
		<RadioButton value="business" label="Business plan" hint="Up to 20 users and 40 GB data." />
		<RadioButton
			value="enterprise"
			label="Enterprise plan"
			hint="Unlimited users and unlimited data."
		/>
	</RadioGroup>
</ExampleFrame>

<InstallTabs item="radio-buttons" />

<section class="max-w-3xl">
	<h2 id="radio-button-examples" class="mt-10 text-lg font-semibold text-primary">
		Radio button examples
	</h2>
	<p class="mt-2 text-tertiary">
		Below are examples and variations of this radio button component:
	</p>
</section>

<ExampleFrame title="Sizes">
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
</ExampleFrame>

<ExampleFrame title="Selected">
	<RadioGroup bind:value={selectedValue} class="w-full max-w-sm">
		<RadioButton value="daily" label="Daily" />
		<RadioButton value="weekly" label="Weekly" />
		<RadioButton value="monthly" label="Monthly" />
	</RadioGroup>
</ExampleFrame>

<ExampleFrame title="Disabled">
	<RadioGroup bind:value={disabledValue} class="w-full max-w-sm">
		<RadioButton value="on" isDisabled label="Disabled selected" />
		<RadioButton value="off" isDisabled label="Disabled" />
	</RadioGroup>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'What sizes are available for radio buttons?',
			answer:
				'Radio groups support sm and md. Set size on RadioGroup; child RadioButton controls inherit it. The default size is sm.'
		},
		{
			question: 'How do I bind the selected option in Svelte 5?',
			answer:
				'Use bind:value on RadioGroup. The bound value is the string value of the selected RadioButton.'
		},
		{
			question: 'How do I disable radio buttons?',
			answer:
				'Set isDisabled on a RadioButton to disable that option. Disable every option in the group to lock the whole set.'
		},
		{
			question: 'Can I add a description or hint text?',
			answer:
				'Yes. Pass label for the option title and hint for supporting copy. Both are optional.'
		},
		{
			question: 'Are radio buttons accessible?',
			answer:
				'Yes. The group is built on Bits UI, which provides arrow-key navigation, ARIA attributes, and focus management within the group.'
		}
	]}
/>
