<script lang="ts">
	import { RatingStars } from '$lib/components/foundations/rating-stars';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	const ratings = [5, 4.5, 3.2, 1, 0];
</script>

<svelte:head>
	<title>Rating stars — Facade UI</title>
</svelte:head>

<PageHeader
	title="Rating stars"
	copyText="npx facade-ui add rating-stars"
	description="Free and open-source Svelte rating star components built for modern applications and websites. These rating stars are built using Bits UI patterns and styled with Tailwind CSS."
/>

<ExampleFrame>
	{#each ratings as rating (rating)}
		<RatingStars {rating} />
	{/each}
</ExampleFrame>

<InstallTabs item="rating-stars" />

<section class="max-w-3xl">
	<h2 id="rating-stars-examples" class="mt-10 text-lg font-semibold text-primary">
		Rating stars examples
	</h2>
	<p class="mt-2 text-tertiary">
		Below are examples and variations of this rating stars component:
	</p>
</section>

<ExampleFrame title="Ratings">
	{#each ratings as rating (rating)}
		<RatingStars {rating} />
	{/each}
</ExampleFrame>

<Faq
	items={[
		{
			question: 'How do I set a partial rating?',
			answer:
				'Pass rating as a number. Values such as 4.5 or 3.2 fill stars with a unique clip-path id so partial fills stay isolated when several ratings render on one page.'
		},
		{
			question: 'Can I change the number of stars?',
			answer: 'Yes. Set stars to the number of icons to render. The default is 5.'
		},
		{
			question: 'How do I size or style the stars?',
			answer:
				'Pass class for the row and starClassName for each star. Use semantic size utilities such as size-4.'
		},
		{
			question: 'Are rating stars interactive?',
			answer:
				'No. RatingStars is a display component. It does not collect input. Use it to show a stored or computed rating.'
		}
	]}
/>
