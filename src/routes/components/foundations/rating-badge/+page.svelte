<script lang="ts">
	import { RatingBadge } from '$lib/components/foundations/rating-badge';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
</script>

<svelte:head>
	<title>Rating badge — Facade UI</title>
</svelte:head>

<PageHeader
	title="Rating badge"
	copyText="npx facade-ui add rating-badge"
	description="Free and open-source Svelte rating badge components built for modern applications and websites. These rating badges are built using Bits UI patterns and styled with Tailwind CSS."
/>

<ExampleFrame>
	<RatingBadge rating={5} theme="dark" />
</ExampleFrame>

<InstallTabs item="rating-badge" />

<section class="max-w-3xl">
	<h2 id="rating-badge-examples" class="mt-10 text-lg font-semibold text-primary">
		Rating badge examples
	</h2>
	<p class="mt-2 text-tertiary">
		Below are examples and variations of this rating badge component:
	</p>
</section>

<ExampleFrame title="Dark theme">
	<RatingBadge rating={5} theme="dark" />
</ExampleFrame>

<ExampleFrame title="Light on-brand">
	<div class="rounded-xl bg-brand-solid p-6">
		<RatingBadge rating={4.8} theme="light" />
	</div>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'What themes are available for rating badges?',
			answer:
				'Rating badges support dark and light. Dark is the default and uses primary text on the page background. Light is for brand or dark surfaces and uses on-brand text tokens.'
		},
		{
			question: 'How do I set the star rating?',
			answer:
				'Pass rating as a number. Partial values such as 4.8 fill stars proportionally through the nested rating stars component.'
		},
		{
			question: 'Can I customize the title and review count?',
			answer: 'Yes. Set title and subtitle. Defaults are “Best Design Tool” and “2,000+ reviews”.'
		},
		{
			question: 'Does the rating badge include wreaths?',
			answer:
				'Yes. A wreath sits on each side of the stars and copy. Light theme tints the wreaths with the white foreground token.'
		}
	]}
/>
