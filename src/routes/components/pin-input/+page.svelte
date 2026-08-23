<script lang="ts">
	import { PinInput } from '$lib/components/base/pin-input';
	import type { PinInputSize } from '$lib/components/base/pin-input';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	const otpSizes: PinInputSize[] = ['xxxs', 'xxs', 'xs'];
	const sizes: PinInputSize[] = ['sm', 'md', 'lg'];

	let hero = $state('');
	let four = $state('');
	let separator = $state('');
	let otp = $state<Record<PinInputSize, string>>({
		xxxs: '',
		xxs: '',
		xs: '',
		sm: '',
		md: '',
		lg: ''
	});
	let disabled = $state('');
	let sizeValues = $state<Record<PinInputSize, string>>({
		xxxs: '',
		xxs: '',
		xs: '',
		sm: '',
		md: '',
		lg: ''
	});
</script>

<svelte:head>
	<title>Verification code inputs — Facade UI</title>
</svelte:head>

<PageHeader
	title="Verification code inputs"
	copyText="npx facade-ui add pin-input"
	description="Free and open-source Svelte verification code input components built for modern applications and websites. These verification code inputs are built using Bits UI PinInput and styled with Tailwind CSS."
/>

<ExampleFrame>
	<PinInput
		bind:value={hero}
		maxlength={6}
		separator
		label="Secure code"
		hint="This is a hint text to help user."
		isRequired
	/>
</ExampleFrame>

<InstallTabs item="pin-input" />

<section class="max-w-3xl">
	<h2 id="verification-code-input-examples" class="mt-10 text-lg font-semibold text-primary">
		Verification code input examples
	</h2>
	<p class="mt-2 text-tertiary">
		Below are examples and variations of this verification code input component:
	</p>
</section>

<ExampleFrame title="Four digits">
	<PinInput bind:value={four} label="Secure code" hint="This is a hint text to help user." />
</ExampleFrame>

<ExampleFrame title="With separator">
	<PinInput
		bind:value={separator}
		maxlength={6}
		separator
		label="Secure code"
		hint="This is a hint text to help user."
	/>
</ExampleFrame>

<ExampleFrame title="Input OTP" center={false}>
	<div class="mx-auto flex flex-col gap-8">
		{#each otpSizes as size (size)}
			<PinInput
				{size}
				bind:value={otp[size]}
				label="Verification code"
				hint="This is a hint text to help user."
				isRequired
			/>
		{/each}
	</div>
</ExampleFrame>

<ExampleFrame title="Disabled">
	<PinInput
		bind:value={disabled}
		label="Secure code"
		hint="This is a hint text to help user."
		isDisabled
	/>
</ExampleFrame>

<ExampleFrame title="Sizes" center={false}>
	<div class="mx-auto flex flex-col gap-8">
		{#each sizes as size (size)}
			<PinInput
				{size}
				bind:value={sizeValues[size]}
				label="Secure code"
				hint="This is a hint text to help user."
			/>
		{/each}
	</div>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'How do I bind a verification code?',
			answer:
				'Use bind:value on PinInput. The bound value is a string of the entered digits. Bits UI PinInput handles focus movement between cells.'
		},
		{
			question: 'What sizes are available for pin inputs?',
			answer:
				'Pin inputs support xxxs, xxs, xs, sm, md, and lg. Compact xxxs–xs sizes are for OTP-style fields. The default size is sm.'
		},
		{
			question: 'How do I change the number of digits?',
			answer:
				'Set maxlength. Four cells is the default; six is typical for OTP codes with a separator.'
		},
		{
			question: 'How do I add a separator?',
			answer:
				'Set separator to true. A divider appears in the middle of the cells — useful for six-digit codes.'
		},
		{
			question: 'How do I disable a pin input?',
			answer: 'Set isDisabled to true. The cells apply disabled styling and ignore input.'
		}
	]}
/>
