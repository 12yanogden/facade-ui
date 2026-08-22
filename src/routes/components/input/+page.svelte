<script lang="ts">
	import { Button } from '$lib/components/base/buttons';
	import { Input, InputBase, InputGroup, InputPrefix } from '$lib/components/base/input';
	import type { InputSize } from '$lib/components/base/input';
	import Preview from '$lib/docs/preview.svelte';
	import PlaceholderIcon from '$lib/icons/placeholder.svelte';

	const sizes: InputSize[] = ['sm', 'md', 'lg'];
</script>

<svelte:head>
	<title>Input — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Input</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI text input with sizes, validation, icons, password toggle, and InputGroup addons.
		Native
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
		<Preview title="Sizes" dark={true}>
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
		<Preview title="Invalid" dark={true}>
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
		<Preview title="Disabled" dark={true}>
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
		<Preview title="Required" dark={true}>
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
		<Preview title="Leading icon" dark={true}>
			<Input
				label="Email"
				placeholder="olivia@untitledui.com"
				icon={PlaceholderIcon}
				tooltip="We'll never share your email."
				class="max-w-sm"
			/>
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
		<Preview title="Hint" dark={true}>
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
		<Preview title="Password toggle" dark={true}>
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

	<h2 class="mt-10 text-lg font-semibold text-primary">Input group</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Prefix and trailing button">
			<div class="flex w-full max-w-sm flex-col gap-4">
				<InputGroup label="Website" prefix="https://" hint="Enter your site." isRequired>
					<InputBase placeholder="untitledui.com" />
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
		<Preview title="Prefix and trailing button" dark={true}>
			<div class="flex w-full max-w-sm flex-col gap-4">
				<InputGroup label="Website" prefix="https://" hint="Enter your site." isRequired>
					<InputBase placeholder="untitledui.com" />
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
</div>
