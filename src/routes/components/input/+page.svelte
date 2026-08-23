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
	import Preview from '$lib/docs/preview.svelte';
	import PlaceholderIcon from '$lib/icons/placeholder.svelte';

	const sizes: InputSize[] = ['sm', 'md', 'lg'];
	const phoneOptions = [
		{ label: 'US', value: 'US' },
		{ label: 'CA', value: 'CA' },
		{ label: 'EU', value: 'EU' }
	];

	let phoneLight = $state('US');
	let phoneDark = $state('US');
	let currencyLight = $state('USD');
	let currencyDark = $state('USD');
	let numberVerticalLight = $state<number | undefined>(1);
	let numberVerticalDark = $state<number | undefined>(1);
	let numberHorizontalLight = $state<number | undefined>(8);
	let numberHorizontalDark = $state<number | undefined>(8);
	let paymentLight = $state('4242424242424242');
	let paymentDark = $state('4242424242424242');
	let dateLight = $state('');
	let dateDark = $state('');
	let tagsLight = $state(['Design', 'Engineering']);
	let tagsDark = $state(['Design', 'Engineering']);
	let tagsOuterLight = $state(['Design', 'Marketing']);
	let tagsOuterDark = $state(['Design', 'Marketing']);
</script>

<svelte:head>
	<title>Input — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Input</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI text input with sizes, validation, icons, password toggle, shortcut, InputGroup
		addons, and specialized variants. Native
		<code class="text-secondary">&lt;input&gt;</code>
		with
		<code class="text-secondary">bind:value</code>.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Sizes">
			{#each sizes as size (size)}
				<Input {size} label={size} placeholder="olivia@untitledui.com" class="max-w-sm" />
			{/each}
		</Preview>
		<Preview title="Sizes" dark>
			{#each sizes as size (size)}
				<Input {size} label={size} placeholder="olivia@untitledui.com" class="max-w-sm" />
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Invalid</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Invalid">
			<Input
				label="Email"
				placeholder="olivia@untitledui.com"
				isInvalid
				hint="Please enter a valid email."
				class="max-w-sm"
			/>
		</Preview>
		<Preview title="Invalid" dark>
			<Input
				label="Email"
				placeholder="olivia@untitledui.com"
				isInvalid
				hint="Please enter a valid email."
				class="max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Disabled</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Disabled">
			<Input
				label="Email"
				placeholder="olivia@untitledui.com"
				isDisabled
				hint="This field is locked."
				class="max-w-sm"
			/>
		</Preview>
		<Preview title="Disabled" dark>
			<Input
				label="Email"
				placeholder="olivia@untitledui.com"
				isDisabled
				hint="This field is locked."
				class="max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Required</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Required">
			<Input
				label="Email"
				placeholder="olivia@untitledui.com"
				isRequired
				hint="We'll never share your email."
				class="max-w-sm"
			/>
		</Preview>
		<Preview title="Required" dark>
			<Input
				label="Email"
				placeholder="olivia@untitledui.com"
				isRequired
				hint="We'll never share your email."
				class="max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">With icon</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Leading icon">
			<Input
				label="Email"
				placeholder="olivia@untitledui.com"
				icon={PlaceholderIcon}
				tooltip="We'll never share your email."
				class="max-w-sm"
			/>
		</Preview>
		<Preview title="Leading icon" dark>
			<Input
				label="Email"
				placeholder="olivia@untitledui.com"
				icon={PlaceholderIcon}
				tooltip="We'll never share your email."
				class="max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Shortcut</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Shortcut">
			<Input label="Search" placeholder="Search" icon={PlaceholderIcon} shortcut class="max-w-sm" />
			<Input label="Jump to" placeholder="Go to page" shortcut="⌘/" class="max-w-sm" />
		</Preview>
		<Preview title="Shortcut" dark>
			<Input label="Search" placeholder="Search" icon={PlaceholderIcon} shortcut class="max-w-sm" />
			<Input label="Jump to" placeholder="Go to page" shortcut="⌘/" class="max-w-sm" />
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">With hint</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Hint">
			<Input
				label="Email"
				placeholder="olivia@untitledui.com"
				hint="This is a hint text to help the user."
				class="max-w-sm"
			/>
		</Preview>
		<Preview title="Hint" dark>
			<Input
				label="Email"
				placeholder="olivia@untitledui.com"
				hint="This is a hint text to help the user."
				class="max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Password</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Password toggle">
			<Input
				label="Password"
				type="password"
				placeholder="••••••••"
				icon={PlaceholderIcon}
				isRequired
				class="max-w-sm"
			/>
		</Preview>
		<Preview title="Password toggle" dark>
			<Input
				label="Password"
				type="password"
				placeholder="••••••••"
				icon={PlaceholderIcon}
				isRequired
				class="max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Leading and trailing addons</h2>
	<p class="mt-2 text-sm text-tertiary">
		<code class="text-secondary">InputGroup</code>
		accepts
		<code class="text-secondary">prefix</code>,
		<code class="text-secondary">leadingAddon</code>, and
		<code class="text-secondary">trailingAddon</code>
		snippets — text prefixes, native selects, and buttons.
	</p>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Prefix, dropdowns, and button">
			<div class="flex w-full max-w-sm flex-col gap-4">
				<InputGroup label="Website" prefix="https://" hint="Enter your site." isRequired>
					<InputBase placeholder="untitledui.com" />
				</InputGroup>
				<InputGroup label="Phone number" hint="Leading native select." isRequired>
					{#snippet leadingAddon()}
						<Select.Native options={phoneOptions} bind:value={phoneLight} />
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
							bind:value={currencyLight}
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
		</Preview>
		<Preview title="Prefix, dropdowns, and button" dark>
			<div class="flex w-full max-w-sm flex-col gap-4">
				<InputGroup label="Website" prefix="https://" hint="Enter your site." isRequired>
					<InputBase placeholder="untitledui.com" />
				</InputGroup>
				<InputGroup label="Phone number" hint="Leading native select." isRequired>
					{#snippet leadingAddon()}
						<Select.Native options={phoneOptions} bind:value={phoneDark} />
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
							bind:value={currencyDark}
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
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Number</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Vertical and horizontal">
			<div class="flex w-full max-w-sm flex-col gap-4">
				<InputNumber
					label="Number"
					hint="Stepper on the right."
					isRequired
					min={0}
					max={99}
					bind:value={numberVerticalLight}
				/>
				<InputNumber
					label="Number"
					orientation="horizontal"
					hint="Minus and plus on the sides."
					isRequired
					min={0}
					max={99}
					bind:value={numberHorizontalLight}
				/>
			</div>
		</Preview>
		<Preview title="Vertical and horizontal" dark>
			<div class="flex w-full max-w-sm flex-col gap-4">
				<InputNumber
					label="Number"
					hint="Stepper on the right."
					isRequired
					min={0}
					max={99}
					bind:value={numberVerticalDark}
				/>
				<InputNumber
					label="Number"
					orientation="horizontal"
					hint="Minus and plus on the sides."
					isRequired
					min={0}
					max={99}
					bind:value={numberHorizontalDark}
				/>
			</div>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Payment</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Card number">
			<InputPayment
				label="Card number"
				hint="Brand icon updates as you type."
				isRequired
				bind:value={paymentLight}
				class="max-w-sm"
			/>
		</Preview>
		<Preview title="Card number" dark>
			<InputPayment
				label="Card number"
				hint="Brand icon updates as you type."
				isRequired
				bind:value={paymentDark}
				class="max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Date</h2>
	<p class="mt-2 text-sm text-tertiary">
		Native
		<code class="text-secondary">&lt;input type="date"&gt;</code>
		— not the application date picker.
	</p>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Date">
			<InputDate
				label="Date"
				hint="Browser date control."
				isRequired
				bind:value={dateLight}
				class="max-w-sm"
			/>
		</Preview>
		<Preview title="Date" dark>
			<InputDate
				label="Date"
				hint="Browser date control."
				isRequired
				bind:value={dateDark}
				class="max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Tags</h2>
	<p class="mt-2 text-sm text-tertiary">
		Press Enter to add a tag. Backspace removes the last tag.
	</p>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Tags inside">
			<InputTags
				label="Tags"
				placeholder="Add a tag"
				hint="Design and engineering."
				isRequired
				bind:value={tagsLight}
				class="max-w-sm"
			/>
		</Preview>
		<Preview title="Tags inside" dark>
			<InputTags
				label="Tags"
				placeholder="Add a tag"
				hint="Design and engineering."
				isRequired
				bind:value={tagsDark}
				class="max-w-sm"
			/>
		</Preview>
		<Preview title="Tags outer">
			<InputTagsOuter
				label="Tags"
				placeholder="Add a tag"
				hint="Tags render below the field."
				isRequired
				bind:value={tagsOuterLight}
				class="max-w-sm"
			/>
		</Preview>
		<Preview title="Tags outer" dark>
			<InputTagsOuter
				label="Tags"
				placeholder="Add a tag"
				hint="Tags render below the field."
				isRequired
				bind:value={tagsOuterDark}
				class="max-w-sm"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">File</h2>
	<p class="mt-2 text-sm text-tertiary">
		Composes
		<a href="/components/file-upload-trigger" class="font-medium text-brand-secondary">
			File upload trigger
		</a>
		— not a dropzone. Each card owns its own selected-file state.
	</p>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="File">
			<InputFile
				label="Upload file"
				hint="SVG, PNG, JPG or GIF (max. 800×400px)."
				isRequired
				acceptedFileTypes={['image/svg+xml', 'image/png', 'image/jpeg', 'image/gif']}
				class="max-w-sm"
			/>
		</Preview>
		<Preview title="File" dark>
			<InputFile
				label="Upload file"
				hint="SVG, PNG, JPG or GIF (max. 800×400px)."
				isRequired
				acceptedFileTypes={['image/svg+xml', 'image/png', 'image/jpeg', 'image/gif']}
				class="max-w-sm"
			/>
		</Preview>
	</div>
</div>
