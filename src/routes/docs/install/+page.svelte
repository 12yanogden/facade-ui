<script lang="ts">
	import { discoverComponentNav } from '$lib/docs/nav';
	import { registryNameFromPath } from '$lib/docs/registry-name';

	const registryRows = discoverComponentNav()
		.map((item) => ({
			href: item.href,
			label: item.label,
			name: registryNameFromPath(item.href)
		}))
		.filter((row) => row.name);
</script>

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

	<h2 class="mt-10 text-lg font-semibold text-primary">Registry names</h2>
	<p class="mt-2 text-tertiary">
		Component docs inject
		<code class="text-secondary">npx facade-ui add &lt;item&gt;</code>
		from the route slug. Foundations paths drop
		<code class="text-secondary">foundations/</code>; hyphenated slugs match the registry name.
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
</div>
