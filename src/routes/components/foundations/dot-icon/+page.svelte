<script lang="ts">
	import { Dot } from '$lib/components/foundations/dot-icon';
	import Preview from '$lib/docs/preview.svelte';
</script>

<svelte:head>
	<title>Dot icon — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Dot icon</h1>
	<p class="mt-4 text-tertiary">
		Status dot in <code class="text-secondary">sm</code> and <code class="text-secondary">md</code>.
	</p>

	<div class="mt-10 flex flex-col gap-4">
		<Preview title="Sizes">
			<Dot size="sm" class="text-fg-success-primary" />
			<Dot size="md" class="text-fg-success-primary" />
			<Dot size="sm" class="text-fg-error-primary" />
			<Dot size="md" class="text-fg-brand-primary" />
		</Preview>
		<Preview title="Sizes" dark={true}>
			<Dot size="sm" class="text-fg-success-primary" />
			<Dot size="md" class="text-fg-success-primary" />
			<Dot size="sm" class="text-fg-error-primary" />
			<Dot size="md" class="text-fg-brand-primary" />
		</Preview>
	</div>
</div>
