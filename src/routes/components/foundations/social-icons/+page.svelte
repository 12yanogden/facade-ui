<script lang="ts">
	import * as Social from '$lib/components/foundations/social-icons';
	import Preview from '$lib/docs/preview.svelte';

	const icons = Object.entries(Social);
</script>

<svelte:head>
	<title>Social icons — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Social icons</h1>
	<p class="mt-4 text-tertiary">{icons.length} brand marks for social networks.</p>

	<div class="mt-10 flex flex-col gap-4">
		<Preview title="All icons">
			{#each icons as [name, Icon] (name)}
				<div class="flex w-20 flex-col items-center gap-2">
					<Icon class="text-fg-primary" />
					<span class="text-center text-xs text-tertiary">{name}</span>
				</div>
			{/each}
		</Preview>
		<Preview title="All icons" dark={true}>
			{#each icons as [name, Icon] (name)}
				<div class="flex w-20 flex-col items-center gap-2">
					<Icon class="text-fg-primary" />
					<span class="text-center text-xs text-tertiary">{name}</span>
				</div>
			{/each}
		</Preview>
	</div>
</div>
