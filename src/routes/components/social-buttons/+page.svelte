<script lang="ts">
	import { SocialButton } from '$lib/components/base/social-buttons';
	import type {
		SocialButtonColor,
		SocialButtonSize,
		SocialButtonSocial
	} from '$lib/components/base/social-buttons';
	import Preview from '$lib/docs/preview.svelte';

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

	let lightClicked = $state<string | null>(null);
	let darkClicked = $state<string | null>(null);
</script>

<svelte:head>
	<title>Social buttons — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Social buttons</h1>
	<p class="mt-4 text-tertiary">
		Sign-in / auth CTAs (Google, Apple, Facebook, X, Figma, Dribbble) — not the
		<code class="text-secondary">Social icons</code>
		foundation dump. Marks are imported from that package; this component is the button chrome,
		<code class="text-secondary">social</code>
		+
		<code class="text-secondary">color</code>
		(
		<code class="text-secondary">brand</code>
		/
		<code class="text-secondary">color</code>
		/
		<code class="text-secondary">gray</code>
		). Untitled React names the variant
		<code class="text-secondary">theme</code>
		; both props work.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sign in</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Brand">
			{#each providers as { social, label } (social)}
				<SocialButton
					{social}
					color="brand"
					onclick={() => {
						lightClicked = social;
					}}
				>
					Sign in with {label}
				</SocialButton>
			{/each}
		</Preview>
		{#if lightClicked}
			<p class="text-sm text-tertiary">Last pressed (light): {lightClicked}</p>
		{/if}
		<Preview title="Brand" dark={true}>
			{#each providers as { social, label } (social)}
				<SocialButton
					{social}
					color="brand"
					onclick={() => {
						darkClicked = social;
					}}
				>
					Sign in with {label}
				</SocialButton>
			{/each}
		</Preview>
		{#if darkClicked}
			<p class="text-sm text-tertiary">Last pressed (dark): {darkClicked}</p>
		{/if}
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Colors</h2>
	<p class="mt-2 text-sm text-tertiary">
		Each provider at
		<code class="text-secondary">brand</code>,
		<code class="text-secondary">color</code>, and
		<code class="text-secondary">gray</code>.
	</p>
	{#each providers as { social, label } (social)}
		<div class="mt-4 flex flex-col gap-4">
			<Preview title={label}>
				{#each colors as color (color)}
					<SocialButton {social} {color}>Sign in with {label}</SocialButton>
				{/each}
			</Preview>
			<Preview title={label} dark={true}>
				{#each colors as color (color)}
					<SocialButton {social} {color}>Sign in with {label}</SocialButton>
				{/each}
			</Preview>
		</div>
	{/each}

	<h2 class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Sizes">
			{#each sizes as size (size)}
				<SocialButton social="google" {size}>Sign in with Google ({size})</SocialButton>
			{/each}
		</Preview>
		<Preview title="Sizes" dark={true}>
			{#each sizes as size (size)}
				<SocialButton social="google" {size}>Sign in with Google ({size})</SocialButton>
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Social button groups</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Brand group">
			<div class="flex w-full max-w-xs flex-col gap-3">
				{#each groupProviders as { social, label } (social)}
					<SocialButton {social} color="brand" class="w-full">
						Sign in with {label}
					</SocialButton>
				{/each}
			</div>
		</Preview>
		<Preview title="Brand group" dark={true}>
			<div class="flex w-full max-w-xs flex-col gap-3">
				{#each groupProviders as { social, label } (social)}
					<SocialButton {social} color="brand" class="w-full">
						Sign in with {label}
					</SocialButton>
				{/each}
			</div>
		</Preview>
		<Preview title="Icons brand group">
			{#each groupProviders as { social, label } (social)}
				<SocialButton {social} color="brand" aria-label="Sign in with {label}" />
			{/each}
		</Preview>
		<Preview title="Icons brand group" dark={true}>
			{#each groupProviders as { social, label } (social)}
				<SocialButton {social} color="brand" aria-label="Sign in with {label}" />
			{/each}
		</Preview>
		<Preview title="Color group">
			<div class="flex w-full max-w-xs flex-col gap-3">
				{#each groupProviders as { social, label } (social)}
					<SocialButton {social} color="color" class="w-full">
						Sign in with {label}
					</SocialButton>
				{/each}
			</div>
		</Preview>
		<Preview title="Color group" dark={true}>
			<div class="flex w-full max-w-xs flex-col gap-3">
				{#each groupProviders as { social, label } (social)}
					<SocialButton {social} color="color" class="w-full">
						Sign in with {label}
					</SocialButton>
				{/each}
			</div>
		</Preview>
		<Preview title="Icons color group">
			{#each groupProviders as { social, label } (social)}
				<SocialButton {social} color="color" aria-label="Sign in with {label}" />
			{/each}
		</Preview>
		<Preview title="Icons color group" dark={true}>
			{#each groupProviders as { social, label } (social)}
				<SocialButton {social} color="color" aria-label="Sign in with {label}" />
			{/each}
		</Preview>
		<Preview title="Gray group">
			<div class="flex w-full max-w-xs flex-col gap-3">
				{#each groupProviders as { social, label } (social)}
					<SocialButton {social} color="gray" class="w-full">
						Sign in with {label}
					</SocialButton>
				{/each}
			</div>
		</Preview>
		<Preview title="Gray group" dark={true}>
			<div class="flex w-full max-w-xs flex-col gap-3">
				{#each groupProviders as { social, label } (social)}
					<SocialButton {social} color="gray" class="w-full">
						Sign in with {label}
					</SocialButton>
				{/each}
			</div>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Link as button</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="href">
			<SocialButton social="google" href="/docs/install">Sign in with Google</SocialButton>
			<SocialButton social="x" color="gray" href="/docs/theming">Sign in with X</SocialButton>
		</Preview>
		<Preview title="href" dark={true}>
			<SocialButton social="google" href="/docs/install">Sign in with Google</SocialButton>
			<SocialButton social="x" color="gray" href="/docs/theming">Sign in with X</SocialButton>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Disabled</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Disabled">
			<SocialButton social="google" isDisabled>Sign in with Google</SocialButton>
			<SocialButton social="facebook" color="brand" isDisabled>Sign in with Facebook</SocialButton>
			<SocialButton social="apple" href="/docs/install" isDisabled>Sign in with Apple</SocialButton>
		</Preview>
		<Preview title="Disabled" dark={true}>
			<SocialButton social="google" isDisabled>Sign in with Google</SocialButton>
			<SocialButton social="facebook" color="brand" isDisabled>Sign in with Facebook</SocialButton>
			<SocialButton social="apple" href="/docs/install" isDisabled>Sign in with Apple</SocialButton>
		</Preview>
	</div>
</div>
