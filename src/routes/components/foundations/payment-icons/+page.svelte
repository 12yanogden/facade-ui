<script lang="ts">
	import * as Payment from '$lib/components/foundations/payment-icons';
	import Preview from '$lib/docs/preview.svelte';

	const icons = Object.entries(Payment);
</script>

<svelte:head>
	<title>Payment icons — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Payment icons</h1>
	<p class="mt-4 text-tertiary">{icons.length} payment method marks.</p>

	<div class="mt-10 flex flex-col gap-4">
		<Preview title="All icons">
			{#each icons as [name, Icon] (name)}
				<div class="flex w-28 flex-col items-center gap-2">
					<Icon class="h-8 w-11.5" />
					<span class="text-center text-xs text-tertiary">{name}</span>
				</div>
			{/each}
		</Preview>
		<Preview title="All icons" dark={true}>
			{#each icons as [name, Icon] (name)}
				<div class="flex w-28 flex-col items-center gap-2">
					<Icon class="h-8 w-11.5" />
					<span class="text-center text-xs text-tertiary">{name}</span>
				</div>
			{/each}
		</Preview>
	</div>
</div>
