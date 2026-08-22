<svelte:head>
	<title>Theming — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Theming</h1>
	<p class="mt-4 text-tertiary">
		Facade UI ships Untitled UI v8 tokens in
		<code class="text-secondary">src/lib/styles/theme.css</code>. Copy that file (via
		<code class="text-secondary">npx facade-ui init</code>
		or by hand) and remap the brand scale to your product colors.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Brand scale</h2>
	<p class="mt-2 text-tertiary">
		Override
		<code class="text-secondary">--color-brand-*</code>
		from 50–950. Untitled UI v8 has no
		<code class="text-secondary">--color-brand-25</code>.
	</p>
	<pre
		class="mt-3 overflow-x-auto rounded-xl border border-secondary bg-secondary p-4 text-sm text-secondary"><code
			>--color-brand-50: ...;
--color-brand-100: ...;
/* ... */
--color-brand-950: ...;</code
		></pre>

	<h2 class="mt-10 text-lg font-semibold text-primary">Semantic classes</h2>
	<p class="mt-2 text-tertiary">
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
</div>
