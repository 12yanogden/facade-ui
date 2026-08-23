<script lang="ts">
	import { Toggle } from '$lib/components/base/toggle';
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
	let slimOff = $state(false);
	let slimOn = $state(true);
</script>

<svelte:head>
	<title>Toggle components — Facade UI</title>
</svelte:head>

<PageHeader
	title="Toggle components"
	copyText="npx facade-ui add toggle"
	description="Free and open-source Svelte toggle components built for modern applications and websites. These toggles are built using Bits UI Switch and styled with Tailwind CSS."
/>

<ExampleFrame>
	<Toggle bind:checked={remember} label="Remember me" hint="Save my login details for next time." />
</ExampleFrame>

<InstallTabs item="toggle" />

<section class="max-w-3xl">
	<h2 id="toggle-examples" class="mt-10 text-lg font-semibold text-primary">Toggle examples</h2>
	<p class="mt-2 text-tertiary">Below are examples and variations of this toggle component:</p>
</section>

<ExampleFrame title="Sizes">
	<Toggle bind:checked={sm} size="sm" label="Small" hint="Default size." />
	<Toggle bind:checked={md} size="md" label="Medium" hint="Larger track." />
</ExampleFrame>

<ExampleFrame title="Selected">
	<Toggle bind:checked={unselected} label="Off" />
	<Toggle bind:checked={selected} label="On" />
</ExampleFrame>

<ExampleFrame title="Disabled">
	<Toggle bind:checked={disabledOff} isDisabled label="Disabled" />
	<Toggle bind:checked={disabledOn} isDisabled label="Disabled on" />
</ExampleFrame>

<ExampleFrame title="Slim">
	<Toggle bind:checked={slimOff} slim label="Slim off" hint="Narrow track." />
	<Toggle bind:checked={slimOn} slim size="md" label="Slim on" hint="Medium slim." />
</ExampleFrame>

<Faq
	items={[
		{
			question: 'What sizes are available for toggles?',
			answer: 'Toggles support sm and md. Set size on the component; sm is the default.'
		},
		{
			question: 'How do I control toggle state in Svelte 5?',
			answer: 'Use bind:checked. The binding is a boolean. Set isDisabled to prevent interaction.'
		},
		{
			question: 'What is the slim variant?',
			answer:
				'Set slim for a narrower track. Slim works with both sm and md sizes and still accepts label and hint.'
		},
		{
			question: 'Can I add a label or hint text?',
			answer:
				'Yes. Pass label for the main text and hint for supporting copy below the label. Both are optional.'
		},
		{
			question: 'Are toggles accessible?',
			answer:
				'Yes. The toggle is built on Bits UI Switch, which provides keyboard support, ARIA attributes, and focus management. Space toggles the control.'
		}
	]}
/>
