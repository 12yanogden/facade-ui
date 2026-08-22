<script lang="ts">
	import { Form, HintText, Label } from '$lib/components/base/form';

	import Preview from '$lib/docs/preview.svelte';

	const inputClass =
		'rounded-lg bg-primary px-3 py-2 text-sm text-primary shadow-xs ring-1 ring-primary outline-brand';
</script>

<svelte:head>
	<title>Form — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Form</h1>
	<p class="mt-4 text-tertiary">
		Label and hint primitives for inputs. Wave 1 does not include a full Input component — these
		examples use a native
		<code class="text-secondary">&lt;input&gt;</code>
		with semantic tokens.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Label</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Required, invalid, tooltip">
			<Form class="flex w-full max-w-sm flex-col gap-4">
				<div class="flex flex-col gap-1.5">
					<Label for="email-required" isRequired>Email</Label>
					<input
						id="email-required"
						class={inputClass}
						type="email"
						placeholder="you@example.com"
					/>
				</div>
				<div class="flex flex-col gap-1.5">
					<Label for="email-invalid" isInvalid isRequired>Email</Label>
					<input id="email-invalid" class={inputClass} type="email" value="not-an-email" />
				</div>
				<div class="flex flex-col gap-1.5">
					<Label
						for="email-tooltip"
						tooltip="We'll never share your email."
						tooltipDescription="Used only for account recovery."
					>
						Email
					</Label>
					<input id="email-tooltip" class={inputClass} type="email" />
				</div>
			</Form>
		</Preview>
		<Preview title="Required, invalid, tooltip" dark={true}>
			<Form class="flex w-full max-w-sm flex-col gap-4">
				<div class="flex flex-col gap-1.5">
					<Label for="email-required-dark" isRequired>Email</Label>
					<input
						id="email-required-dark"
						class={inputClass}
						type="email"
						placeholder="you@example.com"
					/>
				</div>
				<div class="flex flex-col gap-1.5">
					<Label for="email-invalid-dark" isInvalid isRequired>Email</Label>
					<input id="email-invalid-dark" class={inputClass} type="email" value="not-an-email" />
				</div>
				<div class="flex flex-col gap-1.5">
					<Label
						for="email-tooltip-dark"
						tooltip="We'll never share your email."
						tooltipDescription="Used only for account recovery."
					>
						Email
					</Label>
					<input id="email-tooltip-dark" class={inputClass} type="email" />
				</div>
			</Form>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Hint text</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Normal, invalid, sm">
			<div class="flex w-full max-w-sm flex-col gap-4">
				<div class="flex flex-col gap-1.5">
					<Label for="hint-normal">Workspace name</Label>
					<input id="hint-normal" class={inputClass} />
					<HintText>This is shown to your team.</HintText>
				</div>
				<div class="flex flex-col gap-1.5">
					<Label for="hint-invalid" isInvalid>Workspace name</Label>
					<input id="hint-invalid" class={inputClass} />
					<HintText isInvalid>Name is already taken.</HintText>
				</div>
				<div class="flex flex-col gap-1.5">
					<Label for="hint-sm">Workspace name</Label>
					<input id="hint-sm" class={inputClass} />
					<HintText size="sm">Small hint under the field.</HintText>
				</div>
			</div>
		</Preview>
		<Preview title="Normal, invalid, sm" dark={true}>
			<div class="flex w-full max-w-sm flex-col gap-4">
				<div class="flex flex-col gap-1.5">
					<Label for="hint-normal-dark">Workspace name</Label>
					<input id="hint-normal-dark" class={inputClass} />
					<HintText>This is shown to your team.</HintText>
				</div>
				<div class="flex flex-col gap-1.5">
					<Label for="hint-invalid-dark" isInvalid>Workspace name</Label>
					<input id="hint-invalid-dark" class={inputClass} />
					<HintText isInvalid>Name is already taken.</HintText>
				</div>
				<div class="flex flex-col gap-1.5">
					<Label for="hint-sm-dark">Workspace name</Label>
					<input id="hint-sm-dark" class={inputClass} />
					<HintText size="sm">Small hint under the field.</HintText>
				</div>
			</div>
		</Preview>
	</div>
</div>
