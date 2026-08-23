<script lang="ts">
	import { PinInput } from '$lib/components/base/pin-input';
	import type { PinInputSize } from '$lib/components/base/pin-input';
	import Preview from '$lib/docs/preview.svelte';

	const otpSizes: PinInputSize[] = ['xxxs', 'xxs', 'xs'];
	const sizes: PinInputSize[] = ['sm', 'md', 'lg'];

	let fourLight = $state('');
	let fourDark = $state('');
	let separatorLight = $state('');
	let separatorDark = $state('');
	let otpLight = $state<Record<PinInputSize, string>>({
		xxxs: '',
		xxs: '',
		xs: '',
		sm: '',
		md: '',
		lg: ''
	});
	let otpDark = $state<Record<PinInputSize, string>>({
		xxxs: '',
		xxs: '',
		xs: '',
		sm: '',
		md: '',
		lg: ''
	});
	let disabledLight = $state('');
	let disabledDark = $state('');
	let sizeLight = $state<Record<PinInputSize, string>>({
		xxxs: '',
		xxs: '',
		xs: '',
		sm: '',
		md: '',
		lg: ''
	});
	let sizeDark = $state<Record<PinInputSize, string>>({
		xxxs: '',
		xxs: '',
		xs: '',
		sm: '',
		md: '',
		lg: ''
	});
</script>

<svelte:head>
	<title>Pin input — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Pin input</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI verification code inputs on Bits UI PinInput. Sizes
		<code class="text-secondary">xxxs</code>
		through
		<code class="text-secondary">lg</code>, with
		<code class="text-secondary">bind:value</code>, optional separator, and OTP-style compact sizes.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Four digits</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Four digits">
			<PinInput
				bind:value={fourLight}
				label="Secure code"
				hint="This is a hint text to help user."
			/>
		</Preview>
		<Preview title="Four digits" dark={true}>
			<PinInput
				bind:value={fourDark}
				label="Secure code"
				hint="This is a hint text to help user."
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">With separator</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="With separator">
			<PinInput
				bind:value={separatorLight}
				maxlength={6}
				separator
				label="Secure code"
				hint="This is a hint text to help user."
			/>
		</Preview>
		<Preview title="With separator" dark={true}>
			<PinInput
				bind:value={separatorDark}
				maxlength={6}
				separator
				label="Secure code"
				hint="This is a hint text to help user."
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Input OTP</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Input OTP">
			<div class="flex flex-col gap-8">
				{#each otpSizes as size (size)}
					<PinInput
						{size}
						bind:value={otpLight[size]}
						label="Verification code"
						hint="This is a hint text to help user."
						isRequired
					/>
				{/each}
			</div>
		</Preview>
		<Preview title="Input OTP" dark={true}>
			<div class="flex flex-col gap-8">
				{#each otpSizes as size (size)}
					<PinInput
						{size}
						bind:value={otpDark[size]}
						label="Verification code"
						hint="This is a hint text to help user."
						isRequired
					/>
				{/each}
			</div>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Disabled</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Disabled">
			<PinInput
				bind:value={disabledLight}
				label="Secure code"
				hint="This is a hint text to help user."
				isDisabled
			/>
		</Preview>
		<Preview title="Disabled" dark={true}>
			<PinInput
				bind:value={disabledDark}
				label="Secure code"
				hint="This is a hint text to help user."
				isDisabled
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Sizes">
			<div class="flex flex-col gap-8">
				{#each sizes as size (size)}
					<PinInput
						{size}
						bind:value={sizeLight[size]}
						label="Secure code"
						hint="This is a hint text to help user."
					/>
				{/each}
			</div>
		</Preview>
		<Preview title="Sizes" dark={true}>
			<div class="flex flex-col gap-8">
				{#each sizes as size (size)}
					<PinInput
						{size}
						bind:value={sizeDark[size]}
						label="Secure code"
						hint="This is a hint text to help user."
					/>
				{/each}
			</div>
		</Preview>
	</div>
</div>
