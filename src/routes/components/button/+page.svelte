<script lang="ts">
	import { Button } from '$lib/components/base/buttons';
	import type { ButtonColor, ButtonSize } from '$lib/components/base/buttons';
	import Preview from '$lib/docs/preview.svelte';
	import PlaceholderIcon from '$lib/icons/placeholder.svelte';

	const sizes: ButtonSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];
	const colors: ButtonColor[] = [
		'primary',
		'secondary',
		'tertiary',
		'link-color',
		'link-gray',
		'primary-destructive',
		'secondary-destructive',
		'tertiary-destructive',
		'link-destructive'
	];
</script>

<svelte:head>
	<title>Button — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Button</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI button sizes, colors, icons, loading, and link-as-button. Native
		<code class="text-secondary">&lt;button&gt;</code>
		or
		<code class="text-secondary">&lt;a&gt;</code>
		when
		<code class="text-secondary">href</code>
		is set.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Sizes">
			{#each sizes as size (size)}
				<Button {size}>{size}</Button>
			{/each}
		</Preview>
		<Preview title="Sizes" dark={true}>
			{#each sizes as size (size)}
				<Button {size}>{size}</Button>
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Colors</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Colors">
			{#each colors as color (color)}
				<Button {color}>{color}</Button>
			{/each}
		</Preview>
		<Preview title="Colors" dark={true}>
			{#each colors as color (color)}
				<Button {color}>{color}</Button>
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Icons</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Leading and trailing">
			<Button iconLeading={PlaceholderIcon}>Leading</Button>
			<Button iconTrailing={PlaceholderIcon}>Trailing</Button>
			<Button iconLeading={PlaceholderIcon} iconTrailing={PlaceholderIcon}>Both</Button>
			<Button iconLeading={PlaceholderIcon} aria-label="Icon only" />
		</Preview>
		<Preview title="Leading and trailing" dark={true}>
			<Button iconLeading={PlaceholderIcon}>Leading</Button>
			<Button iconTrailing={PlaceholderIcon}>Trailing</Button>
			<Button iconLeading={PlaceholderIcon} iconTrailing={PlaceholderIcon}>Both</Button>
			<Button iconLeading={PlaceholderIcon} aria-label="Icon only" />
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Loading</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Loading">
			<Button isLoading>Hidden text</Button>
			<Button isLoading showTextWhileLoading>Saving</Button>
			<Button isLoading iconLeading={PlaceholderIcon} aria-label="Loading icon only" />
		</Preview>
		<Preview title="Loading" dark={true}>
			<Button isLoading>Hidden text</Button>
			<Button isLoading showTextWhileLoading>Saving</Button>
			<Button isLoading iconLeading={PlaceholderIcon} aria-label="Loading icon only" />
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Link as button</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="href">
			<Button href="/docs/install">Primary link</Button>
			<Button href="/docs/theming" color="secondary">Secondary link</Button>
			<Button href="/docs/dark-mode" color="link-color">Link color</Button>
		</Preview>
		<Preview title="href" dark={true}>
			<Button href="/docs/install">Primary link</Button>
			<Button href="/docs/theming" color="secondary">Secondary link</Button>
			<Button href="/docs/dark-mode" color="link-color">Link color</Button>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Disabled</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Disabled">
			<Button isDisabled>Disabled</Button>
			<Button isDisabled color="secondary">Secondary</Button>
			<Button href="/docs/install" isDisabled>Disabled link</Button>
		</Preview>
		<Preview title="Disabled" dark={true}>
			<Button isDisabled>Disabled</Button>
			<Button isDisabled color="secondary">Secondary</Button>
			<Button href="/docs/install" isDisabled>Disabled link</Button>
		</Preview>
	</div>
</div>
