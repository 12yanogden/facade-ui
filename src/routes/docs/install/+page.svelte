<script lang="ts">
	import { discoverComponentNav } from '$lib/docs/nav';
	import { registryNameFromPath } from '$lib/docs/registry-name';
	import Faq from '$lib/docs/faq.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	const registryRows = discoverComponentNav()
		.map((item) => ({
			href: item.href,
			label: item.label,
			name: registryNameFromPath(item.href)
		}))
		.filter((row) => row.name);
</script>

<svelte:head>
	<title>Installation — Facade UI</title>
</svelte:head>

<PageHeader
	title="Installation"
	badge={null}
	description="This guide will help you install Facade UI and get set up quickly."
/>

<section class="max-w-3xl">
	<h2 id="this-docs-site" class="mt-10 text-lg font-semibold text-primary">This docs site</h2>
	<p class="mt-3 text-tertiary">From the facade-ui repo:</p>
	<pre
		class="mt-3 overflow-x-auto rounded-xl border border-secondary bg-secondary p-4 text-sm text-secondary"><code
			>npm install
npm run dev</code
		></pre>

	<h2 id="installation-via-cli" class="mt-10 text-lg font-semibold text-primary">
		Installation via CLI
	</h2>
	<p class="mt-3 text-tertiary">
		If you're starting a SvelteKit + Tailwind project, initialize tokens and helpers, then add
		components:
	</p>
	<pre
		class="mt-3 overflow-x-auto rounded-xl border border-secondary bg-secondary p-4 text-sm text-secondary"><code
			>npx facade-ui init
npx facade-ui add button</code
		></pre>
	<p class="mt-3 text-tertiary">
		<code class="text-secondary">init</code>
		copies theme, typography, globals, the
		<code class="text-secondary">cx</code>
		helper, and the
		<code class="text-secondary">theme</code>
		toggle into your app.
		<code class="text-secondary">add</code>
		copies a registry item and its local dependencies.
	</p>
	<p class="mt-3 text-tertiary">
		See the
		<a href="/docs/cli" class="font-semibold text-brand-secondary">CLI reference</a>
		for flags and registry URLs.
	</p>

	<h2 id="manual-installation" class="mt-10 text-lg font-semibold text-primary">
		Manual installation
	</h2>
	<p class="mt-3 text-tertiary">
		Before going further, make sure you have a SvelteKit project with Tailwind CSS v4. If not,
		follow the Tailwind CSS installation guide.
	</p>
	<p class="mt-3 text-tertiary">Install the runtime packages Facade UI components expect:</p>
	<pre
		class="mt-3 overflow-x-auto rounded-xl border border-secondary bg-secondary p-4 text-sm text-secondary"><code
			>npm install bits-ui tailwind-merge clsx tailwindcss-animate @fontsource-variable/inter</code
		></pre>
	<p class="mt-3 text-tertiary">
		Copy
		<code class="text-secondary">src/lib/styles/theme.css</code>,
		<code class="text-secondary">typography.css</code>, and
		<code class="text-secondary">globals.css</code>
		from this repo, import globals from your root layout, then copy the component files you need.
	</p>

	<h2 id="shadcn-svelte-registry" class="mt-10 text-lg font-semibold text-primary">
		shadcn-svelte registry
	</h2>
	<p class="mt-3 text-tertiary">
		Once this docs site is hosted, you can also add registry items by URL:
	</p>
	<pre
		class="mt-3 overflow-x-auto rounded-xl border border-secondary bg-secondary p-4 text-sm text-secondary"><code
			>npx shadcn-svelte@latest add https://&lt;docs-host&gt;/r/button.json</code
		></pre>
	<p class="mt-3 text-tertiary">
		While this docs site is running locally, registry payloads are at
		<code class="text-secondary">/r/button.json</code>
		(and
		<code class="text-secondary">/r/registry.json</code>
		for the full catalog). Rebuild them with
		<code class="text-secondary">npm run registry:build</code>.
	</p>

	<h2 id="registry-names" class="mt-10 text-lg font-semibold text-primary">Registry names</h2>
	<p class="mt-3 text-tertiary">
		Component docs inject
		<code class="text-secondary">npx facade-ui add &lt;item&gt;</code>
		from the route slug. Foundations paths drop
		<code class="text-secondary">foundations/</code>; a few slugs map to a shared registry item
		(for example badge groups →
		<code class="text-secondary">badges</code>).
	</p>
	<div class="mt-4 overflow-x-auto rounded-xl border border-secondary">
		<table class="w-full text-left text-sm">
			<thead class="bg-secondary text-tertiary">
				<tr>
					<th class="px-4 py-3 font-semibold">Docs route</th>
					<th class="px-4 py-3 font-semibold">Registry name</th>
				</tr>
			</thead>
			<tbody>
				{#each registryRows as row (row.href)}
					<tr class="border-t border-secondary">
						<td class="px-4 py-3 text-secondary">
							<a href={row.href} class="font-semibold text-brand-secondary">{row.label}</a>
							<span class="mt-0.5 block text-xs text-tertiary">{row.href}</span>
						</td>
						<td class="px-4 py-3 font-mono text-secondary">{row.name}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</section>

<Faq
	items={[
		{
			question: 'Do I need React or Next.js?',
			answer:
				'No. Facade UI is Svelte 5 / SvelteKit only. Use Untitled UI React if you need Next.js or Vite + React starters.'
		},
		{
			question: 'What does npx facade-ui init copy?',
			answer:
				'Theme tokens, typography, globals, cx, sort-cx, the theme helper, and components.json. It also adds bits-ui and related runtime deps to package.json.'
		},
		{
			question: 'Can I add one component without init?',
			answer:
				'Yes, if your app already has Untitled-compatible tokens and cx. Otherwise run init first so semantic classes like bg-brand-solid resolve.'
		}
	]}
/>
