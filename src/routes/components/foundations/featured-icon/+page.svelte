<script lang="ts">
	import { FeaturedIcon } from '$lib/components/foundations/featured-icon';
	import type {
		FeaturedIconColor,
		FeaturedIconSize,
		FeaturedIconTheme
	} from '$lib/components/foundations/featured-icon';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
	import { PlaceholderIcon } from '$lib/icons';

	const themes: FeaturedIconTheme[] = [
		'light',
		'gradient',
		'dark',
		'outline',
		'modern',
		'modern-neue'
	];
	const sizes: FeaturedIconSize[] = ['sm', 'md', 'lg', 'xl'];
	const colors: FeaturedIconColor[] = ['brand', 'gray', 'error', 'warning', 'success'];
</script>

<svelte:head>
	<title>Featured icon — Facade UI</title>
</svelte:head>

<PageHeader
	title="Featured icon components"
	copyText="npx facade-ui add featured-icon"
	description="Free and open-source Svelte featured icon components built for modern applications and websites. These featured icons are built using Bits UI patterns and styled with Tailwind CSS."
/>

<ExampleFrame>
	{#each themes as theme (theme)}
		<FeaturedIcon {theme} icon={PlaceholderIcon} />
	{/each}
</ExampleFrame>

<InstallTabs item="featured-icon" />

<section class="max-w-3xl">
	<h2 id="featured-icon-examples" class="mt-10 text-lg font-semibold text-primary">
		Featured icon examples
	</h2>
	<p class="mt-2 text-tertiary">
		Below are examples and variations of this featured icon component:
	</p>
</section>

<ExampleFrame title="Light">
	{#each sizes as size (size)}
		<FeaturedIcon theme="light" {size} icon={PlaceholderIcon} />
	{/each}
</ExampleFrame>

<ExampleFrame title="Gradient">
	{#each sizes as size (size)}
		<FeaturedIcon theme="gradient" {size} icon={PlaceholderIcon} />
	{/each}
</ExampleFrame>

<ExampleFrame title="Dark">
	{#each sizes as size (size)}
		<FeaturedIcon theme="dark" {size} icon={PlaceholderIcon} />
	{/each}
</ExampleFrame>

<ExampleFrame title="Outline">
	{#each sizes as size (size)}
		<FeaturedIcon theme="outline" {size} icon={PlaceholderIcon} />
	{/each}
</ExampleFrame>

<ExampleFrame title="Modern">
	{#each sizes as size (size)}
		<FeaturedIcon theme="modern" color="gray" {size} icon={PlaceholderIcon} />
	{/each}
</ExampleFrame>

<ExampleFrame title="Modern neue">
	{#each sizes as size (size)}
		<FeaturedIcon theme="modern-neue" color="gray" {size} icon={PlaceholderIcon} />
	{/each}
</ExampleFrame>

<ExampleFrame title="Colors">
	{#each colors as color (color)}
		<FeaturedIcon {color} icon={PlaceholderIcon} />
	{/each}
</ExampleFrame>

<Faq
	items={[
		{
			question: 'What themes are available for featured icons?',
			answer:
				'Themes are light, gradient, dark, outline, modern, and modern-neue. Set theme on FeaturedIcon. The default is light. Use gray for modern and modern-neue.'
		},
		{
			question: 'What sizes are available for featured icons?',
			answer:
				'Featured icons support sm, md, lg, and xl. Set size on the component; sm is the default.'
		},
		{
			question: 'What colors are available for featured icons?',
			answer:
				'Colors are brand, gray, error, warning, and success. The default is brand. Light, gradient, dark, and outline use these colors; modern and modern-neue are styled for gray.'
		},
		{
			question: 'How do I pass an icon?',
			answer:
				'Pass a Svelte icon component to icon, or a snippet whose SVG has data-icon. You can also pass children as a snippet. Icons are sized to match the featured icon.'
		},
		{
			question: 'When should I use a featured icon?',
			answer:
				'Use featured icons for empty states, feature lists, and section headers where a decorative icon needs a themed background. They are not interactive controls.'
		}
	]}
/>
