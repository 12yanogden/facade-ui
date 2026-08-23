<script lang="ts">
	import { BadgeGroup } from '$lib/components/base/badges';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
	import { ArrowRight } from '$lib/icons';

	const variants = [
		{
			color: 'gray',
			text: "We've just released a new feature",
			addonText: 'New feature'
		},
		{
			color: 'brand',
			text: "We've just released a new feature",
			addonText: 'New feature'
		},
		{
			color: 'error',
			text: 'There was a problem with that action',
			addonText: 'Error'
		},
		{
			color: 'warning',
			text: 'Just to let you know this might be a problem',
			addonText: 'Warning'
		},
		{
			color: 'success',
			text: "You've updated your profile and details",
			addonText: 'New feature'
		}
	] as const;

	const sizes = ['md', 'lg'] as const;
</script>

<svelte:head>
	<title>Badge groups — Facade UI</title>
</svelte:head>

<PageHeader
	title="Badge group components"
	copyText="npx facade-ui add badges"
	description="Free and open-source Svelte badge group components built for modern applications and websites. These badge groups are built using Bits UI patterns and styled with Tailwind CSS."
/>

<ExampleFrame>
	<BadgeGroup addonText="New feature" color="brand">We've just released a new feature</BadgeGroup>
	<BadgeGroup addonText="New feature" color="success" theme="modern" align="trailing">
		You've updated your profile and details
	</BadgeGroup>
</ExampleFrame>

<InstallTabs item="badges" />

<section class="max-w-3xl">
	<h2 id="badge-group-examples" class="mt-10 text-lg font-semibold text-primary">
		Badge group examples
	</h2>
	<p class="mt-2 text-tertiary">Below are examples and variations of this badge group component:</p>
</section>

<ExampleFrame title="Pill color leading" center={false}>
	{#each variants as variant (variant.color)}
		{#each sizes as size (`${variant.color}-${size}`)}
			<BadgeGroup addonText={variant.addonText} color={variant.color} theme="light" {size}>
				{variant.text}
			</BadgeGroup>
		{/each}
	{/each}
</ExampleFrame>

<ExampleFrame title="Pill color trailing" center={false}>
	{#each variants as variant (variant.color)}
		{#each sizes as size (`${variant.color}-${size}`)}
			<BadgeGroup
				addonText={variant.addonText}
				color={variant.color}
				theme="light"
				align="trailing"
				{size}
			>
				{variant.text}
			</BadgeGroup>
		{/each}
	{/each}
</ExampleFrame>

<ExampleFrame title="Modern leading" center={false}>
	{#each variants as variant (variant.color)}
		{#each sizes as size (`${variant.color}-${size}`)}
			<BadgeGroup addonText={variant.addonText} color={variant.color} theme="modern" {size}>
				{variant.text}
			</BadgeGroup>
		{/each}
	{/each}
</ExampleFrame>

<ExampleFrame title="Modern trailing" center={false}>
	{#each variants as variant (variant.color)}
		{#each sizes as size (`${variant.color}-${size}`)}
			<BadgeGroup
				addonText={variant.addonText}
				color={variant.color}
				theme="modern"
				align="trailing"
				{size}
			>
				{variant.text}
			</BadgeGroup>
		{/each}
	{/each}
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="icons" class="mt-10 text-lg font-semibold text-primary">Icons</h2>
	<p class="mt-3 text-tertiary">
		Badge groups include a trailing arrow by default. Pass a Svelte icon or snippet to
		<code class="text-secondary">iconTrailing</code>, or
		<code class="text-secondary">null</code>
		to hide it.
	</p>
</section>

<ExampleFrame>
	<BadgeGroup addonText="New feature" color="brand">Default arrow</BadgeGroup>
	<BadgeGroup addonText="New feature" color="brand" iconTrailing={ArrowRight}>
		Custom icon
	</BadgeGroup>
	<BadgeGroup addonText="New feature" color="brand" iconTrailing={null}>No icon</BadgeGroup>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'What themes are available for badge groups?',
			answer:
				'Badge groups support light (pill) and modern themes. Set theme on BadgeGroup. The default is light.'
		},
		{
			question: 'What colors are available for badge groups?',
			answer: 'Colors are gray, brand, error, warning, and success. The default color is brand.'
		},
		{
			question: 'How do I switch the addon to the trailing side?',
			answer:
				'Set align to trailing. The default is leading, which places addonText before the message.'
		},
		{
			question: 'What sizes are available for badge groups?',
			answer: 'Badge groups support md and lg. Set size on the component; md is the default.'
		},
		{
			question: 'Can I customize or hide the trailing icon?',
			answer:
				'Yes. Pass a Svelte icon component or a snippet with data-icon to iconTrailing. Pass null to hide the icon.'
		},
		{
			question: 'How do I install badge groups?',
			answer:
				'Badge groups ship in the badges registry item. Run npx facade-ui add badges and import BadgeGroup from the same package as Badge.'
		}
	]}
/>
