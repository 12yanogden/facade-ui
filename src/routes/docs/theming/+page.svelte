<script lang="ts">
	import Faq from '$lib/docs/faq.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
</script>

<svelte:head>
	<title>Theming — Facade UI</title>
</svelte:head>

<PageHeader
	title="Theming"
	badge={null}
	description="Learn how to customize Facade UI components to make them your own."
/>

<section class="max-w-3xl">
	<h2 id="via-cli-upon-project-creation" class="mt-10 text-lg font-semibold text-primary">
		Via CLI upon project creation
	</h2>
	<p class="mt-3 text-tertiary">
		When you run
		<code class="text-secondary">npx facade-ui init</code>, the CLI copies Untitled UI v8 tokens
		into
		<code class="text-secondary">src/lib/styles/theme.css</code>. Remap the brand scale there after
		init—there is no interactive palette prompt yet.
	</p>

	<h2 id="manually" class="mt-10 text-lg font-semibold text-primary">Manually</h2>
	<p class="mt-3 text-tertiary">
		If you've already initialized and want a different brand color, override
		<code class="text-secondary">--color-brand-*</code>
		from 50–950. Untitled UI v8 has no
		<code class="text-secondary">--color-brand-25</code>.
	</p>
	<pre
		class="mt-3 overflow-x-auto rounded-xl border border-secondary bg-secondary p-4 text-sm text-secondary"><code
			>{`@theme {
    --color-brand-50: var(--color-rose-50);
    --color-brand-100: var(--color-rose-100);
    --color-brand-200: var(--color-rose-200);
    --color-brand-300: var(--color-rose-300);
    --color-brand-400: var(--color-rose-400);
    --color-brand-500: var(--color-rose-500);
    --color-brand-600: var(--color-rose-600);
    --color-brand-700: var(--color-rose-700);
    --color-brand-800: var(--color-rose-800);
    --color-brand-900: var(--color-rose-900);
    --color-brand-950: var(--color-rose-950);
}`}</code
		></pre>

	<h2 id="semantic-classes" class="mt-10 text-lg font-semibold text-primary">Semantic classes</h2>
	<p class="mt-3 text-tertiary">
		Components use semantic utilities, never raw palettes. After you remap the brand scale, classes
		like
		<code class="text-secondary">bg-brand-solid</code>,
		<code class="text-secondary">text-secondary</code>, and
		<code class="text-secondary">ring-primary</code>
		pick up your colors automatically.
	</p>
	<div class="mt-6 rounded-xl bg-brand-solid px-4 py-3 text-sm font-semibold text-primary_on-brand">
		bg-brand-solid
	</div>
</section>

<Faq
	items={[
		{
			question: 'Can I use custom colors instead of the predefined palettes?',
			answer:
				'Yes. Define your own --color-brand-* shades (50–950) in theme.css. Keep the full scale so hover, focus, and dark-mode tokens stay consistent.'
		},
		{
			question: 'How do I change the brand color after initial setup?',
			answer:
				'Edit the --color-brand-* variables in src/lib/styles/theme.css. You can alias them to another Untitled scale (rose, blue, moss) or set raw RGB values.'
		},
		{
			question: 'Do I need to restart the development server after changing the theme?',
			answer:
				'Usually no—Tailwind v4 picks up CSS variable edits on save. If something looks stale, restart vite.'
		},
		{
			question: 'Can I have different themes for different parts of my application?',
			answer:
				'Yes. Scope a second set of CSS variables on a wrapper class, or nest .dark-mode / .light-mode on a subtree.'
		},
		{
			question: 'How do theme changes affect dark mode?',
			answer:
				'Brand-scale changes apply in both modes. Semantic tokens under .dark-mode still remap surfaces and text; your brand hue carries through.'
		}
	]}
/>
