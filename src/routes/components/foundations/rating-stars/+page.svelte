<script lang="ts">
	import { RatingStars } from '$lib/components/foundations/rating-stars';
	import Preview from '$lib/docs/preview.svelte';

	const ratings = [5, 4.5, 3.2, 1, 0];
</script>

<svelte:head>
	<title>Rating stars — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Rating stars</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI star rating with partial fill via unique clip-path ids.
	</p>

	<div class="mt-10 flex flex-col gap-4">
		<Preview title="Ratings">
			{#each ratings as rating (rating)}
				<RatingStars {rating} />
			{/each}
		</Preview>
		<Preview title="Ratings" dark={true}>
			{#each ratings as rating (rating)}
				<RatingStars {rating} />
			{/each}
		</Preview>
	</div>
</div>
