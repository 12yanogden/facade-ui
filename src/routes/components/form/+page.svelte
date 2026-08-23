<script lang="ts">
	import { Form, HintText, Label } from '$lib/components/base/form';
	import { Input } from '$lib/components/base/input';
	import { Textarea } from '$lib/components/base/textarea';
	import Preview from '$lib/docs/preview.svelte';

	let labelLight = $state({
		required: '',
		invalid: 'not-an-email',
		tooltip: ''
	});
	let labelDark = $state({
		required: '',
		invalid: 'not-an-email',
		tooltip: ''
	});

	let hintLight = $state({
		normal: '',
		invalid: '',
		sm: ''
	});
	let hintDark = $state({
		normal: '',
		invalid: '',
		sm: ''
	});

	let textareaLight = $state({
		required: '',
		invalid: ''
	});
	let textareaDark = $state({
		required: '',
		invalid: ''
	});

	let formLight = $state({
		email: '',
		bio: ''
	});
	let formDark = $state({
		email: '',
		bio: ''
	});
</script>

<svelte:head>
	<title>Form — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Form</h1>
	<p class="mt-4 text-tertiary">
		Label, HintText, and Form primitives. Compose them with
		<code class="text-secondary">Input</code>
		and
		<code class="text-secondary">Textarea</code>. Label supports required, invalid, and a tooltip
		overlay.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Label</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Required, invalid, tooltip">
			<Form class="flex w-full max-w-sm flex-col gap-4">
				<div class="flex w-full flex-col gap-1.5">
					<Label for="label-required" isRequired>Email</Label>
					<Input
						id="label-required"
						type="email"
						placeholder="you@example.com"
						isRequired
						bind:value={labelLight.required}
					/>
				</div>
				<div class="flex w-full flex-col gap-1.5">
					<Label for="label-invalid" isInvalid isRequired>Email</Label>
					<Input
						id="label-invalid"
						type="email"
						isInvalid
						isRequired
						bind:value={labelLight.invalid}
					/>
				</div>
				<div class="flex w-full flex-col gap-1.5">
					<Label
						for="label-tooltip"
						tooltip="We'll never share your email."
						tooltipDescription="Used only for account recovery."
					>
						Email
					</Label>
					<Input id="label-tooltip" type="email" bind:value={labelLight.tooltip} />
				</div>
			</Form>
		</Preview>
		<Preview title="Required, invalid, tooltip" dark>
			<Form class="flex w-full max-w-sm flex-col gap-4">
				<div class="flex w-full flex-col gap-1.5">
					<Label for="label-required-dark" isRequired>Email</Label>
					<Input
						id="label-required-dark"
						type="email"
						placeholder="you@example.com"
						isRequired
						bind:value={labelDark.required}
					/>
				</div>
				<div class="flex w-full flex-col gap-1.5">
					<Label for="label-invalid-dark" isInvalid isRequired>Email</Label>
					<Input
						id="label-invalid-dark"
						type="email"
						isInvalid
						isRequired
						bind:value={labelDark.invalid}
					/>
				</div>
				<div class="flex w-full flex-col gap-1.5">
					<Label
						for="label-tooltip-dark"
						tooltip="We'll never share your email."
						tooltipDescription="Used only for account recovery."
					>
						Email
					</Label>
					<Input id="label-tooltip-dark" type="email" bind:value={labelDark.tooltip} />
				</div>
			</Form>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Hint text</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Normal, invalid, sm">
			<div class="flex w-full max-w-sm flex-col gap-4">
				<div class="flex w-full flex-col gap-1.5">
					<Label for="hint-normal">Workspace name</Label>
					<Input id="hint-normal" bind:value={hintLight.normal} />
					<HintText>This is shown to your team.</HintText>
				</div>
				<div class="flex w-full flex-col gap-1.5">
					<Label for="hint-invalid" isInvalid>Workspace name</Label>
					<Input id="hint-invalid" isInvalid bind:value={hintLight.invalid} />
					<HintText isInvalid>Name is already taken.</HintText>
				</div>
				<div class="flex w-full flex-col gap-1.5">
					<Label for="hint-sm">Workspace name</Label>
					<Input id="hint-sm" bind:value={hintLight.sm} />
					<HintText size="sm">Small hint under the field.</HintText>
				</div>
			</div>
		</Preview>
		<Preview title="Normal, invalid, sm" dark>
			<div class="flex w-full max-w-sm flex-col gap-4">
				<div class="flex w-full flex-col gap-1.5">
					<Label for="hint-normal-dark">Workspace name</Label>
					<Input id="hint-normal-dark" bind:value={hintDark.normal} />
					<HintText>This is shown to your team.</HintText>
				</div>
				<div class="flex w-full flex-col gap-1.5">
					<Label for="hint-invalid-dark" isInvalid>Workspace name</Label>
					<Input id="hint-invalid-dark" isInvalid bind:value={hintDark.invalid} />
					<HintText isInvalid>Name is already taken.</HintText>
				</div>
				<div class="flex w-full flex-col gap-1.5">
					<Label for="hint-sm-dark">Workspace name</Label>
					<Input id="hint-sm-dark" bind:value={hintDark.sm} />
					<HintText size="sm">Small hint under the field.</HintText>
				</div>
			</div>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Textarea</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Required, invalid">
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
						bind:value={textareaLight.required}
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
						bind:value={textareaLight.invalid}
					/>
					<HintText isInvalid>Description is required.</HintText>
				</div>
			</div>
		</Preview>
		<Preview title="Required, invalid" dark>
			<div class="flex w-full max-w-sm flex-col gap-4">
				<div class="flex w-full flex-col gap-1.5">
					<Label
						for="textarea-required-dark"
						isRequired
						tooltip="Shown on your public profile."
						tooltipDescription="Keep it short and friendly."
					>
						Bio
					</Label>
					<Textarea
						id="textarea-required-dark"
						placeholder="Enter a description..."
						isRequired
						rows={3}
						bind:value={textareaDark.required}
					/>
					<HintText>This appears on your public profile.</HintText>
				</div>
				<div class="flex w-full flex-col gap-1.5">
					<Label for="textarea-invalid-dark" isInvalid isRequired>Bio</Label>
					<Textarea
						id="textarea-invalid-dark"
						placeholder="Enter a description..."
						isInvalid
						isRequired
						rows={3}
						bind:value={textareaDark.invalid}
					/>
					<HintText isInvalid>Description is required.</HintText>
				</div>
			</div>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Form</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Input and textarea">
			<Form
				class="flex w-full max-w-sm flex-col gap-4"
				onsubmit={(event) => event.preventDefault()}
			>
				<div class="flex w-full flex-col gap-1.5">
					<Label for="form-email" isRequired>Email</Label>
					<Input
						id="form-email"
						type="email"
						placeholder="you@example.com"
						isRequired
						bind:value={formLight.email}
					/>
					<HintText>We'll never share your email.</HintText>
				</div>
				<div class="flex w-full flex-col gap-1.5">
					<Label for="form-bio" tooltip="Shown on your public profile.">Bio</Label>
					<Textarea
						id="form-bio"
						placeholder="Enter a description..."
						rows={3}
						bind:value={formLight.bio}
					/>
					<HintText size="sm">Optional. Keep it under a few sentences.</HintText>
				</div>
			</Form>
		</Preview>
		<Preview title="Input and textarea" dark>
			<Form
				class="flex w-full max-w-sm flex-col gap-4"
				onsubmit={(event) => event.preventDefault()}
			>
				<div class="flex w-full flex-col gap-1.5">
					<Label for="form-email-dark" isRequired>Email</Label>
					<Input
						id="form-email-dark"
						type="email"
						placeholder="you@example.com"
						isRequired
						bind:value={formDark.email}
					/>
					<HintText>We'll never share your email.</HintText>
				</div>
				<div class="flex w-full flex-col gap-1.5">
					<Label for="form-bio-dark" tooltip="Shown on your public profile.">Bio</Label>
					<Textarea
						id="form-bio-dark"
						placeholder="Enter a description..."
						rows={3}
						bind:value={formDark.bio}
					/>
					<HintText size="sm">Optional. Keep it under a few sentences.</HintText>
				</div>
			</Form>
		</Preview>
	</div>
</div>
