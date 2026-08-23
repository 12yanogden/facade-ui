<script lang="ts">
	import { Form, HintText, Label } from '$lib/components/base/form';
	import { Input } from '$lib/components/base/input';
	import { Textarea } from '$lib/components/base/textarea';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	let label = $state({
		required: '',
		invalid: 'not-an-email',
		tooltip: ''
	});
	let hint = $state({
		normal: '',
		invalid: '',
		sm: ''
	});
	let textarea = $state({
		required: '',
		invalid: ''
	});
	let form = $state({
		email: '',
		bio: ''
	});
</script>

<svelte:head>
	<title>Form — Facade UI</title>
</svelte:head>

<PageHeader
	title="Form"
	copyText="npx facade-ui add form"
	description="Free and open-source Svelte form primitives built for modern applications and websites. Compose Label, HintText, and Form with inputs and textareas, styled with Tailwind CSS."
/>

<ExampleFrame>
	<Form class="flex w-full max-w-sm flex-col gap-4" onsubmit={(event) => event.preventDefault()}>
		<div class="flex w-full flex-col gap-1.5">
			<Label for="hero-email" isRequired>Email</Label>
			<Input
				id="hero-email"
				type="email"
				placeholder="you@example.com"
				isRequired
				bind:value={form.email}
			/>
			<HintText>We'll never share your email.</HintText>
		</div>
	</Form>
</ExampleFrame>

<InstallTabs item="form" />

<section class="max-w-3xl">
	<h2 id="form-examples" class="mt-10 text-lg font-semibold text-primary">Form examples</h2>
	<p class="mt-2 text-tertiary">Below are examples and variations of these form primitives:</p>
</section>

<ExampleFrame title="Label">
	<Form class="flex w-full max-w-sm flex-col gap-4">
		<div class="flex w-full flex-col gap-1.5">
			<Label for="label-required" isRequired>Email</Label>
			<Input
				id="label-required"
				type="email"
				placeholder="you@example.com"
				isRequired
				bind:value={label.required}
			/>
		</div>
		<div class="flex w-full flex-col gap-1.5">
			<Label for="label-invalid" isInvalid isRequired>Email</Label>
			<Input id="label-invalid" type="email" isInvalid isRequired bind:value={label.invalid} />
		</div>
		<div class="flex w-full flex-col gap-1.5">
			<Label
				for="label-tooltip"
				tooltip="We'll never share your email."
				tooltipDescription="Used only for account recovery."
			>
				Email
			</Label>
			<Input id="label-tooltip" type="email" bind:value={label.tooltip} />
		</div>
	</Form>
</ExampleFrame>

<ExampleFrame title="Hint text">
	<div class="flex w-full max-w-sm flex-col gap-4">
		<div class="flex w-full flex-col gap-1.5">
			<Label for="hint-normal">Workspace name</Label>
			<Input id="hint-normal" bind:value={hint.normal} />
			<HintText>This is shown to your team.</HintText>
		</div>
		<div class="flex w-full flex-col gap-1.5">
			<Label for="hint-invalid" isInvalid>Workspace name</Label>
			<Input id="hint-invalid" isInvalid bind:value={hint.invalid} />
			<HintText isInvalid>Name is already taken.</HintText>
		</div>
		<div class="flex w-full flex-col gap-1.5">
			<Label for="hint-sm">Workspace name</Label>
			<Input id="hint-sm" bind:value={hint.sm} />
			<HintText size="sm">Small hint under the field.</HintText>
		</div>
	</div>
</ExampleFrame>

<ExampleFrame title="Textarea">
	<div class="flex w-full max-w-sm flex-col gap-4">
		<div class="flex w-full flex-col gap-1.5">
			<Label
				for="textarea-required"
				isRequired
				tooltip="Shown on your public profile."
				tooltipDescription="Keep it short and friendly."
			>
				Bio
			</Label>
			<Textarea
				id="textarea-required"
				placeholder="Enter a description..."
				isRequired
				rows={3}
				bind:value={textarea.required}
			/>
			<HintText>This appears on your public profile.</HintText>
		</div>
		<div class="flex w-full flex-col gap-1.5">
			<Label for="textarea-invalid" isInvalid isRequired>Bio</Label>
			<Textarea
				id="textarea-invalid"
				placeholder="Enter a description..."
				isInvalid
				isRequired
				rows={3}
				bind:value={textarea.invalid}
			/>
			<HintText isInvalid>Description is required.</HintText>
		</div>
	</div>
</ExampleFrame>

<ExampleFrame title="Form">
	<Form class="flex w-full max-w-sm flex-col gap-4" onsubmit={(event) => event.preventDefault()}>
		<div class="flex w-full flex-col gap-1.5">
			<Label for="form-email" isRequired>Email</Label>
			<Input
				id="form-email"
				type="email"
				placeholder="you@example.com"
				isRequired
				bind:value={form.email}
			/>
			<HintText>We'll never share your email.</HintText>
		</div>
		<div class="flex w-full flex-col gap-1.5">
			<Label for="form-bio" tooltip="Shown on your public profile.">Bio</Label>
			<Textarea id="form-bio" placeholder="Enter a description..." rows={3} bind:value={form.bio} />
			<HintText size="sm">Optional. Keep it under a few sentences.</HintText>
		</div>
	</Form>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'What primitives are included?',
			answer:
				'Form is a thin form wrapper. Label marks a field as required or invalid and can show a tooltip. HintText renders helper or error text under a field.'
		},
		{
			question: 'How do I show a required field?',
			answer:
				'Set isRequired on Label. An asterisk appears next to the label. Pair it with isRequired on the input so the native field is also required.'
		},
		{
			question: 'How do I show an invalid field?',
			answer:
				'Set isInvalid on Label, the input, and HintText. The label asterisk and hint switch to the error color.'
		},
		{
			question: 'How do I add a tooltip to a label?',
			answer:
				'Pass tooltip for the title and tooltipDescription for supporting text. Label renders a help icon that opens the tooltip.'
		},
		{
			question: 'What sizes does HintText support?',
			answer: 'HintText supports sm and md. md is the default. Use sm for secondary helper copy.'
		}
	]}
/>
