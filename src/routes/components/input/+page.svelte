<script lang="ts">
	import { Button } from '$lib/components/base/buttons';
	import {
		Input,
		InputBase,
		InputDate,
		InputFile,
		InputGroup,
		InputNumber,
		InputPayment,
		InputPrefix,
		InputTags,
		InputTagsOuter
	} from '$lib/components/base/input';
	import type { InputSize } from '$lib/components/base/input';
	import { Select } from '$lib/components/base/select';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
	import PlaceholderIcon from '$lib/icons/placeholder.svelte';

	const sizes: InputSize[] = ['sm', 'md', 'lg'];
	const phoneOptions = [
		{ label: 'US', value: 'US' },
		{ label: 'CA', value: 'CA' },
		{ label: 'EU', value: 'EU' }
	];

	let phone = $state('US');
	let currency = $state('USD');
	let numberVertical = $state<number | undefined>(1);
	let numberHorizontal = $state<number | undefined>(8);
	let payment = $state('4242424242424242');
	let date = $state('');
	let tags = $state(['Design', 'Engineering']);
	let tagsOuter = $state(['Design', 'Marketing']);
</script>

<svelte:head>
	<title>Input components — Facade UI</title>
</svelte:head>

<PageHeader
	title="Input components"
	copyText="npx facade-ui add input"
	description="Free and open-source Svelte input field components built for modern applications and websites. These input fields are built using Bits UI patterns and styled with Tailwind CSS."
/>

<ExampleFrame>
	<Input
		label="Email"
		placeholder="olivia@untitledui.com"
		hint="This is a hint text to help user."
		isRequired
		class="max-w-sm"
	/>
</ExampleFrame>

<InstallTabs item="input" />

<section class="max-w-3xl">
	<h2 id="input-examples" class="mt-10 text-lg font-semibold text-primary">Input examples</h2>
	<p class="mt-2 text-tertiary">Below are examples and variations of this input component:</p>
</section>

<ExampleFrame title="Sizes" center={false}>
	<div class="mx-auto flex w-full max-w-sm flex-col gap-4">
		{#each sizes as size (size)}
			<Input {size} label={size} placeholder="olivia@untitledui.com" />
		{/each}
	</div>
</ExampleFrame>

<ExampleFrame title="Invalid">
	<Input
		label="Email"
		placeholder="olivia@untitledui.com"
		isInvalid
		hint="Please enter a valid email."
		class="max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="Disabled">
	<Input
		label="Email"
		placeholder="olivia@untitledui.com"
		isDisabled
		hint="This field is locked."
		class="max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="Required">
	<Input
		label="Email"
		placeholder="olivia@untitledui.com"
		isRequired
		hint="We'll never share your email."
		class="max-w-sm"
	/>
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="with-icon" class="mt-10 text-lg font-semibold text-primary">With icon</h2>
	<p class="mt-3 text-tertiary">
		Pass
		<code class="text-secondary">icon</code>
		as a Svelte icon component. The icon sits on the leading side of the field.
	</p>
</section>

<ExampleFrame>
	<Input
		label="Email"
		placeholder="olivia@untitledui.com"
		icon={PlaceholderIcon}
		tooltip="We'll never share your email."
		class="max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="Shortcut">
	<Input label="Search" placeholder="Search" icon={PlaceholderIcon} shortcut class="max-w-sm" />
	<Input label="Jump to" placeholder="Go to page" shortcut="⌘/" class="max-w-sm" />
</ExampleFrame>

<ExampleFrame title="With hint">
	<Input
		label="Email"
		placeholder="olivia@untitledui.com"
		hint="This is a hint text to help the user."
		class="max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="Password">
	<Input
		label="Password"
		type="password"
		placeholder="••••••••"
		icon={PlaceholderIcon}
		isRequired
		class="max-w-sm"
	/>
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="leading-and-trailing-addons" class="mt-10 text-lg font-semibold text-primary">
		Leading and trailing addons
	</h2>
	<p class="mt-3 text-tertiary">
		<code class="text-secondary">InputGroup</code>
		accepts
		<code class="text-secondary">prefix</code>,
		<code class="text-secondary">leadingAddon</code>, and
		<code class="text-secondary">trailingAddon</code>
		snippets — text prefixes, native selects, and buttons.
	</p>
</section>

<ExampleFrame center={false}>
	<div class="mx-auto flex w-full max-w-sm flex-col gap-4">
		<InputGroup label="Website" prefix="https://" hint="Enter your site." isRequired>
			<InputBase placeholder="untitledui.com" />
		</InputGroup>
		<InputGroup label="Phone number" hint="Leading native select." isRequired>
			{#snippet leadingAddon()}
				<Select.Native options={phoneOptions} bind:value={phone} />
			{/snippet}
			<InputBase placeholder="+1 (555) 000-0000" />
		</InputGroup>
		<InputGroup label="Sale amount" prefix="$" hint="Trailing currency.">
			{#snippet trailingAddon()}
				<Select.Native
					options={[
						{ label: 'USD', value: 'USD' },
						{ label: 'CAD', value: 'CAD' },
						{ label: 'EUR', value: 'EUR' }
					]}
					bind:value={currency}
				/>
			{/snippet}
			<InputBase placeholder="1,000.00" />
		</InputGroup>
		<InputGroup label="Website" hint="Copy your public URL.">
			{#snippet leadingAddon()}
				<InputPrefix>https://</InputPrefix>
			{/snippet}
			{#snippet trailingAddon()}
				<Button color="secondary">Copy</Button>
			{/snippet}
			<InputBase placeholder="www.untitledui.com" />
		</InputGroup>
	</div>
</ExampleFrame>

<ExampleFrame title="Number" center={false}>
	<div class="mx-auto flex w-full max-w-sm flex-col gap-4">
		<InputNumber
			label="Number"
			hint="Stepper on the right."
			isRequired
			min={0}
			max={99}
			bind:value={numberVertical}
		/>
		<InputNumber
			label="Number"
			orientation="horizontal"
			hint="Minus and plus on the sides."
			isRequired
			min={0}
			max={99}
			bind:value={numberHorizontal}
		/>
	</div>
</ExampleFrame>

<ExampleFrame title="Payment">
	<InputPayment
		label="Card number"
		hint="Brand icon updates as you type."
		isRequired
		bind:value={payment}
		class="max-w-sm"
	/>
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="date" class="mt-10 text-lg font-semibold text-primary">Date</h2>
	<p class="mt-3 text-tertiary">
		Native
		<code class="text-secondary">&lt;input type="date"&gt;</code>
		— not the application date picker.
	</p>
</section>

<ExampleFrame>
	<InputDate
		label="Date"
		hint="Browser date control."
		isRequired
		bind:value={date}
		class="max-w-sm"
	/>
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="tags" class="mt-10 text-lg font-semibold text-primary">Tags</h2>
	<p class="mt-3 text-tertiary">Press Enter to add a tag. Backspace removes the last tag.</p>
</section>

<ExampleFrame title="Tags inside">
	<InputTags
		label="Tags"
		placeholder="Add a tag"
		hint="Design and engineering."
		isRequired
		bind:value={tags}
		class="max-w-sm"
	/>
</ExampleFrame>

<ExampleFrame title="Tags outer">
	<InputTagsOuter
		label="Tags"
		placeholder="Add a tag"
		hint="Tags render below the field."
		isRequired
		bind:value={tagsOuter}
		class="max-w-sm"
	/>
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="file" class="mt-10 text-lg font-semibold text-primary">File</h2>
	<p class="mt-3 text-tertiary">
		Composes
		<a href="/components/file-upload-trigger" class="font-medium text-brand-secondary">
			File upload trigger
		</a>
		— not a dropzone. Each card owns its own selected-file state.
	</p>
</section>

<ExampleFrame>
	<InputFile
		label="Upload file"
		hint="SVG, PNG, JPG or GIF (max. 800×400px)."
		isRequired
		acceptedFileTypes={['image/svg+xml', 'image/png', 'image/jpeg', 'image/gif']}
		class="max-w-sm"
	/>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'How do I validate input fields?',
			answer:
				'Set isInvalid to mark the field as invalid and pass hint for the validation message. The field shows error styling when isInvalid is true.'
		},
		{
			question: 'Can I use custom icons in input fields?',
			answer:
				'Yes. Pass a Svelte icon component to icon. The icon is sized to the field and sits on the leading side.'
		},
		{
			question: 'What sizes are available for input fields?',
			answer: 'Inputs support sm, md, and lg. Set size on the component; sm is the default.'
		},
		{
			question: 'How do I add tooltips and help text to inputs?',
			answer:
				'Use tooltip for a help icon on the label, and hint for persistent text below the field. Both can be used together.'
		},
		{
			question: 'Can I add buttons or dropdowns to input fields?',
			answer:
				'Yes. Use InputGroup with prefix, leadingAddon, or trailingAddon snippets for text prefixes, Select.Native dropdowns, and action buttons.'
		},
		{
			question: 'How do I bind input values in Svelte 5?',
			answer:
				'Use bind:value on Input, InputNumber, InputPayment, InputDate, and tag inputs. Specialized fields keep the same binding; InputTags binds a string array.'
		}
	]}
/>
