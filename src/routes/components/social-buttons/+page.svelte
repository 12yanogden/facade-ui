<script lang="ts">
	import { SocialButton } from '$lib/components/base/social-buttons';
	import type {
		SocialButtonColor,
		SocialButtonSize,
		SocialButtonSocial
	} from '$lib/components/base/social-buttons';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	const providers: { social: SocialButtonSocial; label: string }[] = [
		{ social: 'google', label: 'Google' },
		{ social: 'facebook', label: 'Facebook' },
		{ social: 'apple', label: 'Apple' },
		{ social: 'x', label: 'X' },
		{ social: 'figma', label: 'Figma' },
		{ social: 'dribbble', label: 'Dribbble' }
	];

	const colors: SocialButtonColor[] = ['brand', 'color', 'gray'];
	const sizes: SocialButtonSize[] = ['md', 'lg'];
	const groupProviders = providers.slice(0, 3);

	let lastPressed = $state<string | null>(null);
</script>

<svelte:head>
	<title>Social buttons — Facade UI</title>
</svelte:head>

<PageHeader
	title="Social button components"
	copyText="npx facade-ui add social-buttons"
	description="Free and open-source Svelte social buttons built with Bits UI patterns and Tailwind CSS."
/>

<ExampleFrame>
	{#each groupProviders as { social, label } (social)}
		<SocialButton {social} color="brand">Sign in with {label}</SocialButton>
	{/each}
</ExampleFrame>

<InstallTabs item="social-buttons" />

<section class="max-w-3xl">
	<h2 id="social-button-examples" class="mt-10 text-lg font-semibold text-primary">
		Social button examples
	</h2>
	<p class="mt-2 text-tertiary">
		Below are examples and variations of this social button component:
	</p>
</section>

{#each providers as { social, label } (social)}
	<ExampleFrame title="{label} social buttons">
		{#each colors as color (color)}
			<SocialButton
				{social}
				{color}
				onclick={() => {
					lastPressed = social;
				}}
			>
				Sign in with {label}
			</SocialButton>
		{/each}
	</ExampleFrame>
{/each}

{#if lastPressed}
	<p class="mt-2 text-sm text-tertiary">Last pressed: {lastPressed}</p>
{/if}

<ExampleFrame title="Sizes">
	{#each sizes as size (size)}
		<SocialButton social="google" {size}>Sign in with Google ({size})</SocialButton>
	{/each}
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="social-button-group-examples" class="mt-10 text-lg font-semibold text-primary">
		Social button group examples
	</h2>
	<p class="mt-2 text-tertiary">
		Below are examples and variations of this social button group component:
	</p>
</section>

<ExampleFrame title="Brand social buttons group">
	<div class="flex w-full max-w-xs flex-col gap-3">
		{#each groupProviders as { social, label } (social)}
			<SocialButton {social} color="brand" class="w-full">Sign in with {label}</SocialButton>
		{/each}
	</div>
</ExampleFrame>

<ExampleFrame title="Icons brand social buttons group">
	{#each groupProviders as { social, label } (social)}
		<SocialButton {social} color="brand" aria-label="Sign in with {label}" />
	{/each}
</ExampleFrame>

<ExampleFrame title="Color social buttons group">
	<div class="flex w-full max-w-xs flex-col gap-3">
		{#each groupProviders as { social, label } (social)}
			<SocialButton {social} color="color" class="w-full">Sign in with {label}</SocialButton>
		{/each}
	</div>
</ExampleFrame>

<ExampleFrame title="Icons color social buttons group">
	{#each groupProviders as { social, label } (social)}
		<SocialButton {social} color="color" aria-label="Sign in with {label}" />
	{/each}
</ExampleFrame>

<ExampleFrame title="Gray social buttons group">
	<div class="flex w-full max-w-xs flex-col gap-3">
		{#each groupProviders as { social, label } (social)}
			<SocialButton {social} color="gray" class="w-full">Sign in with {label}</SocialButton>
		{/each}
	</div>
</ExampleFrame>

<ExampleFrame title="Link as button">
	<SocialButton social="google" href="/docs/install">Sign in with Google</SocialButton>
	<SocialButton social="x" color="gray" href="/docs/theming">Sign in with X</SocialButton>
</ExampleFrame>

<ExampleFrame title="Disabled">
	<SocialButton social="google" isDisabled>Sign in with Google</SocialButton>
	<SocialButton social="facebook" color="brand" isDisabled>Sign in with Facebook</SocialButton>
	<SocialButton social="apple" href="/docs/install" isDisabled>Sign in with Apple</SocialButton>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'Which providers are available?',
			answer:
				'SocialButton supports google, facebook, apple, x (or twitter), figma, and dribbble (or dribble). Marks come from the social icons foundation package.'
		},
		{
			question: 'What colors are available for social buttons?',
			answer:
				'Use color (or the Untitled theme alias) with brand, color, or gray. Brand fills the button with the provider color. Color keeps a gray chrome and a colorful mark. Gray uses muted chrome and mark.'
		},
		{
			question: 'What sizes are available for social buttons?',
			answer: 'Social buttons support md and lg. The default size is lg.'
		},
		{
			question: 'How do I make an icon-only social button?',
			answer:
				'Omit children so only the provider mark renders. Set aria-label so the control stays accessible.'
		},
		{
			question: 'Can I use social buttons for navigation?',
			answer:
				'Yes. Pass href to render an anchor that keeps social-button styles. Use onclick for sign-in actions that are not navigation.'
		},
		{
			question: 'How do I disable a social button?',
			answer:
				'Set isDisabled. This applies disabled styling and prevents clicks, including when href is set.'
		},
		{
			question: 'How do I make a social button take the full width of its container?',
			answer: 'Add the w-full class via the class prop. Stack grouped buttons in a flex column.'
		}
	]}
/>
