<script lang="ts">
	import * as Integration from '$lib/components/foundations/integration-icons';
	import Preview from '$lib/docs/preview.svelte';

	const icons = Object.entries(Integration);
</script>

<svelte:head>
	<title>Integration icons — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Integration icons</h1>
	<p class="mt-4 text-tertiary">{icons.length} product marks. Color and grayscale variants.</p>

	<div class="mt-10 flex flex-col gap-4">
		<Preview title="Color">
			{#each icons as [name, Icon] (name)}
				<div class="flex w-24 flex-col items-center gap-2">
					<Icon />
					<span class="text-center text-xs text-tertiary">{name}</span>
				</div>
			{/each}
		</Preview>
		<Preview title="Color" dark={true}>
			{#each icons as [name, Icon] (name)}
				<div class="flex w-24 flex-col items-center gap-2">
					<Icon />
					<span class="text-center text-xs text-tertiary">{name}</span>
				</div>
			{/each}
		</Preview>
	</div>

	<div class="mt-10 flex flex-col gap-4">
		<Preview title="Grayscale">
			{#each icons as [name, Icon] (name)}
				<div class="flex w-24 flex-col items-center gap-2">
					<Icon grayscale />
					<span class="text-center text-xs text-tertiary">{name}</span>
				</div>
			{/each}
		</Preview>
		<Preview title="Grayscale" dark={true}>
			{#each icons as [name, Icon] (name)}
				<div class="flex w-24 flex-col items-center gap-2">
					<Icon grayscale />
					<span class="text-center text-xs text-tertiary">{name}</span>
				</div>
			{/each}
		</Preview>
	</div>
</div>
