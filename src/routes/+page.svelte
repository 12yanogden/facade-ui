<svelte:head>
	<title>Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Facade UI</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI visual tokens, Bits UI behavior, and a copy-paste registry — ported to Svelte 5.
		This repo is the source of truth. Consumers copy files with the Facade UI CLI or a
		shadcn-svelte-compatible registry.
	</p>

	<ul class="mt-8 flex flex-col gap-3 text-tertiary">
		<li>
			<strong class="font-semibold text-primary">Untitled UI tokens</strong> — semantic classes like
			<code class="text-secondary">bg-brand-solid</code> and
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

	<div class="mt-10 flex flex-wrap gap-3">
		<a href="/docs/install" class="text-sm font-semibold text-brand-secondary">Install guide</a>
		<a href="/docs/theming" class="text-sm font-semibold text-brand-secondary">Theming</a>
		<a href="/docs/dark-mode" class="text-sm font-semibold text-brand-secondary">Dark mode</a>
	</div>

	<p class="mt-8 text-tertiary">
		Open a component from the sidebar, or start with
		<a href="/components/button" class="font-semibold text-brand-secondary">Button</a>.
		Each page shows light and dark variants.
	</p>
</div>
