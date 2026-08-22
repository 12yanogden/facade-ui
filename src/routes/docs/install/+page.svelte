<svelte:head>
	<title>Install — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Install</h1>
	<p class="mt-4 text-tertiary">
		Run this docs site locally, or copy components into a consumer app with the CLI or registry URL.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">This docs site</h2>
	<p class="mt-2 text-tertiary">From the facade-ui repo:</p>
	<pre
		class="mt-3 overflow-x-auto rounded-xl border border-secondary bg-secondary p-4 text-sm text-secondary"><code
			>npm run dev</code
		></pre>

	<h2 class="mt-10 text-lg font-semibold text-primary">In a consumer app</h2>
	<p class="mt-2 text-tertiary">Initialize tokens and add a component:</p>
	<pre
		class="mt-3 overflow-x-auto rounded-xl border border-secondary bg-secondary p-4 text-sm text-secondary"><code
			>npx facade-ui init
npx facade-ui add button</code
		></pre>

	<h2 class="mt-10 text-lg font-semibold text-primary">shadcn-svelte registry</h2>
	<p class="mt-2 text-tertiary">
		Once this docs site is hosted, you can also add registry items by URL:
	</p>
	<pre
		class="mt-3 overflow-x-auto rounded-xl border border-secondary bg-secondary p-4 text-sm text-secondary"><code
			>npx shadcn-svelte@latest add https://&lt;docs-host&gt;/r/button.json</code
		></pre>
	<p class="mt-3 text-tertiary">
		While this docs site is running locally, registry payloads are also at
		<code class="text-secondary">/r/button.json</code>
		(and
		<code class="text-secondary">/r/registry.json</code>
		for the full catalog). Rebuild them with
		<code class="text-secondary">npm run registry:build</code>.
	</p>
</div>
