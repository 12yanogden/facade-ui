<script lang="ts">
	import Faq from '$lib/docs/faq.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
</script>

<svelte:head>
	<title>CLI — Facade UI</title>
</svelte:head>

<PageHeader
	title="CLI"
	badge={null}
	description="Initialize tokens and copy registry items into a SvelteKit app."
/>

<section class="max-w-3xl">
	<h2 id="commands" class="mt-10 text-lg font-semibold text-primary">Commands</h2>
	<pre
		class="mt-3 overflow-x-auto rounded-xl border border-secondary bg-secondary p-4 text-sm text-secondary"><code
			>{`npx facade-ui init
npx facade-ui add <name>

# or via the shadcn-svelte registry
npx shadcn-svelte@latest add https://<docs-host>/r/<name>.json`}</code
		></pre>

	<h2 id="init" class="mt-10 text-lg font-semibold text-primary">init</h2>
	<p class="mt-3 text-tertiary">
		Copies Untitled UI tokens and Facade helpers into the current working directory:
	</p>
	<ul class="mt-3 list-disc space-y-1 pl-5 text-tertiary">
		<li><code class="text-secondary">src/lib/styles/theme.css</code></li>
		<li><code class="text-secondary">src/lib/styles/typography.css</code></li>
		<li><code class="text-secondary">src/lib/styles/globals.css</code></li>
		<li><code class="text-secondary">src/lib/utils/cx.ts</code> and <code class="text-secondary">sort-cx.ts</code></li>
		<li><code class="text-secondary">src/lib/theme/theme.svelte.ts</code></li>
		<li><code class="text-secondary">components.json</code></li>
	</ul>
	<p class="mt-3 text-tertiary">
		It also adds
		<code class="text-secondary">bits-ui</code>,
		<code class="text-secondary">tailwind-merge</code>,
		<code class="text-secondary">clsx</code>,
		<code class="text-secondary">tailwindcss-animate</code>, and
		<code class="text-secondary">@fontsource-variable/inter</code>
		to
		<code class="text-secondary">package.json</code>. Run
		<code class="text-secondary">npm install</code>
		afterward.
	</p>

	<h2 id="add" class="mt-10 text-lg font-semibold text-primary">add</h2>
	<p class="mt-3 text-tertiary">
		<code class="text-secondary">npx facade-ui add button</code>
		reads
		<code class="text-secondary">registry/items/button.json</code>
		and copies each listed file into your app. Local registry dependencies (
		<code class="text-secondary">local:cx</code>,
		<code class="text-secondary">local:form</code>
		) are added first.
	</p>
	<p class="mt-3 text-tertiary">
		Unknown names exit with an error and point at
		<code class="text-secondary">registry/items/</code>. See the
		<a href="/docs/install#registry-names" class="font-semibold text-brand-secondary"
			>registry names table</a
		>
		on the installation page.
	</p>

	<h2 id="this-docs-site" class="mt-10 text-lg font-semibold text-primary">This docs site</h2>
	<p class="mt-3 text-tertiary">From the facade-ui repo:</p>
	<pre
		class="mt-3 overflow-x-auto rounded-xl border border-secondary bg-secondary p-4 text-sm text-secondary"><code
			>npm run dev
npm run registry:build</code
		></pre>
</section>

<Faq
	items={[
		{
			question: 'Is this the same as npx untitledui?',
			answer:
				'No. untitledui scaffolds React/Next/Vite projects. facade-ui copies Svelte 5 files from this repo’s registry.'
		},
		{
			question: 'Where do added files land?',
			answer:
				'At the paths listed in the registry item—typically src/lib/components/base/<name>/ and shared helpers under src/lib/utils.'
		},
		{
			question: 'Can I use shadcn-svelte instead?',
			answer:
				'Yes. Serve this docs site and add https://<host>/r/<name>.json. Locally, payloads are at /r/<name>.json after npm run registry:build.'
		}
	]}
/>
