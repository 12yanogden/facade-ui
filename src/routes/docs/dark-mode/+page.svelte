<script lang="ts">
	import Preview from '$lib/docs/preview.svelte';
	import ThemeToggle from '$lib/docs/theme-toggle.svelte';
</script>

<svelte:head>
	<title>Dark mode — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Dark mode</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI dark mode is a
		<code class="text-secondary">.dark-mode</code>
		class on
		<code class="text-secondary">&lt;html&gt;</code>, not Tailwind’s
		<code class="text-secondary">dark:</code>
		variant. The
		<code class="text-secondary">theme</code>
		helper toggles that class and persists the choice.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">theme.toggle()</h2>
	<p class="mt-2 text-tertiary">
		Import
		<code class="text-secondary">{`{ theme } from '$lib/theme/theme.svelte'`}</code>
		and call
		<code class="text-secondary">theme.toggle()</code>.
		<code class="text-secondary">theme.dark</code>
		is
		<code class="text-secondary">$state</code>.
	</p>
	<div class="mt-4">
		<ThemeToggle />
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Local preview wrappers</h2>
	<p class="mt-2 mb-6 text-tertiary">
		Docs previews can wrap content in a local
		<code class="text-secondary">.dark-mode</code>
		container so a card can render dark while the page stays light (or the reverse).
	</p>

	<div class="flex flex-col gap-6">
		<Preview title="Page theme">
			<p class="text-sm text-primary">This card follows the document theme.</p>
		</Preview>
		<Preview title="Forced dark" dark>
			<p class="text-sm text-primary">This card is wrapped in a local .dark-mode container.</p>
		</Preview>
	</div>
</div>
