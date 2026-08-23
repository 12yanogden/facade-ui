<script lang="ts">
	import { Button } from '$lib/components/base/buttons';
	import type { ButtonSize } from '$lib/components/base/buttons';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
	import PlaceholderIcon from '$lib/icons/placeholder.svelte';

	const sizes: ButtonSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];
</script>

<svelte:head>
	<title>Buttons — Facade UI</title>
</svelte:head>

<PageHeader
	title="Button components"
	copyText="npx facade-ui add button"
	description="Free and open-source Svelte button components built for modern applications and websites. These buttons are built using Bits UI patterns and styled with Tailwind CSS."
/>

<ExampleFrame>
	<Button color="secondary-destructive">Delete project</Button>
	<Button color="secondary">Stage for publish</Button>
	<Button>Publish now</Button>
</ExampleFrame>

<InstallTabs item="button" />

<section class="max-w-3xl">
	<h2 id="button-examples" class="mt-10 text-lg font-semibold text-primary">Button examples</h2>
	<p class="mt-2 text-tertiary">Below are examples and variations of this button component:</p>
</section>

<ExampleFrame title="Primary buttons">
	{#each sizes as size (size)}
		<Button {size}>Button {size}</Button>
	{/each}
</ExampleFrame>

<ExampleFrame title="Secondary buttons">
	{#each sizes as size (size)}
		<Button {size} color="secondary">Button {size}</Button>
	{/each}
</ExampleFrame>

<ExampleFrame title="Tertiary buttons">
	{#each sizes as size (size)}
		<Button {size} color="tertiary">Button {size}</Button>
	{/each}
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="link-color-buttons" class="mt-10 text-lg font-semibold text-primary">Link color buttons</h2>
	<p class="mt-3 text-tertiary">
		We've designed our button components to be "hybrid," meaning they can function as either a link
		or a standard button. Pass
		<code class="text-secondary">href</code>
		to render an
		<code class="text-secondary">&lt;a&gt;</code>
		that keeps button styles. You can pass any attributes an anchor would accept when
		<code class="text-secondary">href</code>
		is set.
	</p>
</section>

<ExampleFrame>
	{#each sizes as size (size)}
		<Button {size} color="link-color" href="/docs/introduction">Button {size}</Button>
	{/each}
</ExampleFrame>

<ExampleFrame title="Link gray buttons">
	{#each sizes as size (size)}
		<Button {size} color="link-gray" href="/docs/introduction">Button {size}</Button>
	{/each}
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="icon-leading-buttons" class="mt-10 text-lg font-semibold text-primary">
		Icon leading buttons
	</h2>
	<p class="mt-3 text-tertiary">
		Pass
		<code class="text-secondary">iconLeading</code>
		or
		<code class="text-secondary">iconTrailing</code>
		as a Svelte icon component or a snippet whose SVG has
		<code class="text-secondary">data-icon</code>.
	</p>
</section>

<ExampleFrame>
	{#each sizes as size (size)}
		<Button {size} iconLeading={PlaceholderIcon}>Button {size}</Button>
	{/each}
</ExampleFrame>

<ExampleFrame title="Icon trailing buttons">
	{#each sizes as size (size)}
		<Button {size} iconTrailing={PlaceholderIcon}>Button {size}</Button>
	{/each}
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="icon-only-buttons" class="mt-10 text-lg font-semibold text-primary">Icon only buttons</h2>
	<p class="mt-3 text-tertiary">
		Omit children and pass
		<code class="text-secondary">iconLeading</code>
		or
		<code class="text-secondary">iconTrailing</code>. Set
		<code class="text-secondary">aria-label</code>
		so the control stays accessible.
	</p>
</section>

<ExampleFrame>
	{#each sizes as size (size)}
		<Button {size} iconLeading={PlaceholderIcon} aria-label="Icon only {size}" />
	{/each}
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="loading-buttons" class="mt-10 text-lg font-semibold text-primary">Loading buttons</h2>
	<p class="mt-3 text-tertiary">
		<code class="text-secondary">isLoading</code>
		shows a spinner and blocks interaction.
		<code class="text-secondary">showTextWhileLoading</code>
		keeps the label visible beside the spinner.
	</p>
</section>

<ExampleFrame>
	<Button isLoading>Hidden text</Button>
	<Button isLoading showTextWhileLoading>Saving</Button>
	<Button isLoading iconLeading={PlaceholderIcon} aria-label="Loading" />
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="disabled-buttons" class="mt-10 text-lg font-semibold text-primary">Disabled buttons</h2>
	<p class="mt-3 text-tertiary">
		<code class="text-secondary">isDisabled</code>
		applies disabled styling and prevents clicks, including when
		<code class="text-secondary">href</code>
		is set.
	</p>
</section>

<ExampleFrame>
	{#each sizes as size (size)}
		<Button {size} isDisabled>Button {size}</Button>
	{/each}
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="primary-buttons-destructive" class="mt-10 text-lg font-semibold text-primary">
		Primary buttons destructive
	</h2>
	<p class="mt-3 text-tertiary">
		Destructive variants
		<code class="text-secondary">primary-destructive</code>,
		<code class="text-secondary">secondary-destructive</code>,
		<code class="text-secondary">tertiary-destructive</code>, and
		<code class="text-secondary">link-destructive</code>
		support the same sizes, icons, loading, and disabled states.
	</p>
</section>

<ExampleFrame>
	{#each sizes as size (size)}
		<Button {size} color="primary-destructive">Button {size}</Button>
	{/each}
</ExampleFrame>

<ExampleFrame title="Secondary buttons destructive">
	{#each sizes as size (size)}
		<Button {size} color="secondary-destructive">Button {size}</Button>
	{/each}
</ExampleFrame>

<ExampleFrame title="Tertiary buttons destructive">
	{#each sizes as size (size)}
		<Button {size} color="tertiary-destructive">Button {size}</Button>
	{/each}
</ExampleFrame>

<Faq
	items={[
		{
			question: 'What colors are available for buttons?',
			answer:
				'Buttons support primary, secondary, tertiary, primary-destructive, secondary-destructive, tertiary-destructive, link-gray, link-color, and link-destructive. The default color is primary.'
		},
		{
			question: 'What sizes are available for buttons?',
			answer:
				'Buttons support xs, sm, md, lg, and xl. Set size on the component; sm is the default.'
		},
		{
			question: 'Can I use custom icons with buttons?',
			answer:
				'Yes. Pass a Svelte icon component or a snippet with data-icon to iconLeading or iconTrailing. Icons are sized to match the button.'
		},
		{
			question: 'How do I disable a button?',
			answer:
				'Set isDisabled to true. This applies disabled styling and prevents clicks, including link buttons.'
		},
		{
			question: 'Can I use buttons for navigation?',
			answer:
				'Yes. Provide href and the button renders as an anchor while keeping button styles. Use onclick for actions that are not navigation.'
		},
		{
			question: 'How do I handle loading states for buttons?',
			answer:
				'Set isLoading. The button shows a spinner and becomes non-interactive. Use showTextWhileLoading to keep the label visible.'
		},
		{
			question: 'How do I make a button take the full width of its container?',
			answer: 'Add the w-full class via the class prop. The button accepts standard HTML attributes.'
		}
	]}
/>
