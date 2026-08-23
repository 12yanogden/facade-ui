<script lang="ts">
	import { discoverComponentNav, formatNavGroup, groupNav } from '$lib/docs/nav';

	const catalog = groupNav(discoverComponentNav());
</script>

<svelte:head>
	<title>Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-5xl">
	<h1 class="text-display-sm font-semibold text-primary">Facade UI</h1>
	<p class="mt-4 max-w-3xl text-tertiary">
		Untitled UI visual tokens, Bits UI behavior, and a copy-paste registry — ported to Svelte 5.
		This repo is the source of truth. Consumers copy files with the Facade UI CLI or a
		shadcn-svelte-compatible registry.
	</p>

	<ul class="mt-8 flex max-w-3xl flex-col gap-3 text-tertiary">
		<li>
			<strong class="font-semibold text-primary">Untitled UI tokens</strong> — semantic classes like
			<code class="text-secondary">bg-brand-solid</code>
			and
			<code class="text-secondary">text-secondary</code>, 1:1 with Untitled UI v8.
		</li>
		<li>
			<strong class="font-semibold text-primary">Bits UI</strong> — accessible primitives for interactive
			behavior, not React Aria.
		</li>
		<li>
			<strong class="font-semibold text-primary">Copy-paste registry</strong> — add a component to your
			app instead of taking a runtime dependency.
		</li>
	</ul>

	<p class="mt-8 max-w-3xl text-tertiary">
		Out of scope: application UI (modals, tables, date pickers, sidebars), marketing sections, page
		examples, and anything PRO-licensed on untitledui.com.
	</p>

	{#each catalog as { group, items } (group)}
		<section class="mt-12">
			<h2 class="text-lg font-semibold text-primary">{formatNavGroup(group)}</h2>
			<div class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
				{#each items as item (item.href)}
					<a
						href={item.href}
						class="rounded-xl border border-secondary bg-primary p-5 transition duration-100 ease-linear hover:bg-primary_hover"
					>
						<h3 class="text-sm font-semibold text-primary">{item.label}</h3>
						<p class="mt-1 text-sm text-tertiary">{item.href}</p>
					</a>
				{/each}
			</div>
		</section>
	{/each}
</div>
