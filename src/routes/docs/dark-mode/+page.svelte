<script lang="ts">
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
	import ThemeToggle from '$lib/docs/theme-toggle.svelte';
</script>

<svelte:head>
	<title>Dark mode — Facade UI</title>
</svelte:head>

<PageHeader
	title="Dark mode"
	badge={null}
	description="Easily swap between light and dark modes with CSS variables."
/>

<section class="max-w-3xl">
	<h2 id="dark-mode-support" class="mt-10 text-lg font-semibold text-primary">Dark mode support</h2>
	<p class="mt-3 text-tertiary">
		Facade UI components come with native dark mode support out of the box, so there’s no need for
		separate styles. Use semantic tokens instead of Tailwind’s
		<code class="text-secondary">dark:</code>
		variant.
	</p>
	<pre
		class="mt-3 overflow-x-auto rounded-xl border border-secondary bg-secondary p-4 text-sm text-secondary"><code
			>{`<!-- Avoid hardcoded palettes + dark: -->
<p class="bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-50">Hello</p>

<!-- Prefer semantic tokens -->
<p class="bg-primary text-primary">Hello</p>`}</code
		></pre>
	<p class="mt-3 text-tertiary">
		Dark mode styles are managed via design tokens and CSS variables, not hardcoded in components.
	</p>

	<h2 id="how-to-switch-to-dark-mode" class="mt-10 text-lg font-semibold text-primary">
		How to switch to dark mode
	</h2>
	<p class="mt-3 text-tertiary">
		Toggle appearance by adding the
		<code class="text-secondary">dark-mode</code>
		class to
		<code class="text-secondary">&lt;html&gt;</code>
		(or any wrapper). This lets you mix light and dark islands when you need them.
	</p>
	<pre
		class="mt-3 overflow-x-auto rounded-xl border border-secondary bg-secondary p-4 text-sm text-secondary"><code
			>{`import { theme } from '$lib/theme/theme.svelte';

theme.toggle(); // toggles .dark-mode on <html>
theme.dark;     // $state boolean`}</code
		></pre>

	<ExampleFrame title="Theme toggle">
		<ThemeToggle />
	</ExampleFrame>

	<h2 id="local-preview-wrappers" class="mt-10 text-lg font-semibold text-primary">
		Local preview wrappers
	</h2>
	<p class="mt-3 text-tertiary">
		You can still wrap a subtree in
		<code class="text-secondary">.dark-mode</code>
		or
		<code class="text-secondary">.light-mode</code>
		to force a local island. Docs examples follow the document theme by default.
	</p>
	<div class="mt-4 grid gap-4 md:grid-cols-2">
		<div class="light-mode rounded-xl border border-secondary bg-primary p-6 text-primary">
			<p class="text-sm font-semibold">Forced light</p>
			<p class="mt-1 text-sm text-tertiary">This card is wrapped in .light-mode.</p>
		</div>
		<div class="dark-mode rounded-xl border border-secondary bg-primary p-6 text-primary">
			<p class="text-sm font-semibold">Forced dark</p>
			<p class="mt-1 text-sm text-tertiary">This card is wrapped in .dark-mode.</p>
		</div>
	</div>
</section>

<Faq
	items={[
		{
			question: 'How do I enable dark mode for my entire application?',
			answer:
				'Add the dark-mode class to <html>. The theme helper does this and persists the choice in localStorage.'
		},
		{
			question: 'Can I have both light and dark mode components on the same page?',
			answer:
				'Yes. Apply dark-mode or light-mode to a specific container to mix appearances on one page.'
		},
		{
			question: 'How do I implement a dark mode toggle?',
			answer:
				"Import { theme } from '$lib/theme/theme.svelte' and call theme.toggle(). Store the preference in localStorage (the helper already does)."
		},
		{
			question: 'Do I need to write separate styles for dark mode?',
			answer:
				'No. Use semantic color classes (bg-primary, text-secondary) and the tokens under .dark-mode update automatically.'
		},
		{
			question: 'Does dark mode affect performance?',
			answer:
				'Impact is minimal—switching is a class toggle plus CSS variables, not duplicated component styles.'
		}
	]}
/>
