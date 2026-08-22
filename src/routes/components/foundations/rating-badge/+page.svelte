<script lang="ts">
	import { RatingBadge } from '$lib/components/foundations/rating-badge';
	import Preview from '$lib/docs/preview.svelte';
</script>

<svelte:head>
	<title>Rating badge — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Rating badge</h1>
	<p class="mt-4 text-tertiary">Wreath badge wrapping rating stars, title, and review count.</p>

	<div class="mt-10 flex flex-col gap-4">
		<Preview title="Dark theme">
			<RatingBadge rating={5} theme="dark" />
		</Preview>
		<Preview title="Dark theme" dark={true}>
			<RatingBadge rating={5} theme="dark" />
		</Preview>
	</div>

	<div class="mt-10 flex flex-col gap-4">
		<Preview title="Light on-brand">
			<div class="rounded-xl bg-brand-solid p-6">
				<RatingBadge rating={4.8} theme="light" />
			</div>
		</Preview>
		<Preview title="Light on-brand" dark={true}>
			<div class="rounded-xl bg-brand-solid p-6">
				<RatingBadge rating={4.8} theme="light" />
			</div>
		</Preview>
	</div>
</div>
