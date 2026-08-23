<script lang="ts">
	import Faq from '$lib/docs/faq.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	const scale = [
		{ name: 'text-xs', sample: 'The quick brown fox', className: 'text-xs' },
		{ name: 'text-sm', sample: 'The quick brown fox', className: 'text-sm' },
		{ name: 'text-md', sample: 'The quick brown fox', className: 'text-md' },
		{ name: 'text-lg', sample: 'The quick brown fox', className: 'text-lg' },
		{ name: 'text-xl', sample: 'The quick brown fox', className: 'text-xl' },
		{ name: 'text-display-xs', sample: 'Display xs', className: 'text-display-xs font-semibold' },
		{ name: 'text-display-sm', sample: 'Display sm', className: 'text-display-sm font-semibold' },
		{ name: 'text-display-md', sample: 'Display md', className: 'text-display-md font-semibold' },
		{ name: 'text-display-lg', sample: 'Display lg', className: 'text-display-lg font-semibold' },
		{ name: 'text-display-xl', sample: 'Display xl', className: 'text-display-xl font-semibold' },
		{
			name: 'text-display-2xl',
			sample: 'Display 2xl',
			className: 'text-display-2xl font-semibold'
		}
	];
</script>

<svelte:head>
	<title>Typography — Facade UI</title>
</svelte:head>

<PageHeader
	title="Typography"
	badge={null}
	description="For long-form content like articles or documentation, use Untitled UI type tokens and the shipped prose styles."
/>

<section class="max-w-3xl">
	<h2 id="installation" class="mt-10 text-lg font-semibold text-primary">Installation</h2>
	<p class="mt-3 text-tertiary">
		<code class="text-secondary">npx facade-ui init</code>
		copies
		<code class="text-secondary">src/lib/styles/typography.css</code>
		and wires it through
		<code class="text-secondary">globals.css</code>. This repo already depends on
		<code class="text-secondary">@tailwindcss/typography</code>
		for the
		<code class="text-secondary">prose</code>
		plugin.
	</p>
	<p class="mt-3 text-tertiary">
		The type scale lives on CSS variables in
		<code class="text-secondary">theme.css</code>
		(
		<code class="text-secondary">--text-xs</code>
		through
		<code class="text-secondary">--text-display-2xl</code>). Use the matching Tailwind utilities.
	</p>

	<h2 id="type-scale" class="mt-10 text-lg font-semibold text-primary">Type scale</h2>
	<p class="mt-3 text-tertiary">
		These utilities are 1:1 with Untitled UI. Display sizes use tighter letter-spacing from the
		token file.
	</p>
	<div class="mt-6 divide-y divide-secondary overflow-hidden rounded-xl border border-secondary">
		{#each scale as row (row.name)}
			<div class="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-baseline sm:gap-8">
				<code class="w-40 shrink-0 text-sm text-tertiary">{row.name}</code>
				<p class="{row.className} text-primary">{row.sample}</p>
			</div>
		{/each}
	</div>

	<h2 id="prose" class="mt-10 text-lg font-semibold text-primary">Prose</h2>
	<p class="mt-3 text-tertiary">
		For markdown-like articles, add
		<code class="text-secondary">prose</code>
		to a container. The shipped
		<code class="text-secondary">typography.css</code>
		maps Tailwind typography colors to semantic tokens (
		<code class="text-secondary">text-tertiary</code>
		body,
		<code class="text-secondary">text-primary</code>
		headings,
		<code class="text-secondary">border-secondary</code>
		rules).
	</p>
	<div class="prose mt-6 max-w-none">
		<h3>A short article</h3>
		<p>
			Body copy uses the tertiary text token. <a href="/docs/introduction">Links</a> stay readable
			in both themes.
		</p>
		<blockquote>Quotes pick up the brand-adjacent border token.</blockquote>
		<ul>
			<li>Unordered lists inherit bullet color from the prose map.</li>
			<li>Keep long-form content inside a <code>prose</code> wrapper.</li>
		</ul>
	</div>
</section>

<Faq
	items={[
		{
			question: 'Do I need to install @tailwindcss/typography myself?',
			answer:
				'This docs repo already includes it. After npx facade-ui init in a consumer app, add the plugin if your app does not already depend on it.'
		},
		{
			question: 'Which font does Facade UI use?',
			answer:
				'Inter Variable via @fontsource-variable/inter, mapped to --font-body and --font-display in theme.css.'
		},
		{
			question: 'How do I change the type scale?',
			answer:
				'Override --text-* and --text-display-* variables in theme.css. Components that use text-sm / text-md will follow.'
		}
	]}
/>
