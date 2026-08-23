<script lang="ts">
	import { Badge, filledColors } from '$lib/components/base/badges';
	import type { BadgeColors, BadgeTypes } from '$lib/components/base/badges';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
	import { ArrowRight, Plus } from '$lib/icons';

	const colors = Object.keys(filledColors) as BadgeColors[];
	const types: BadgeTypes[] = ['pill-color', 'color', 'modern'];
	const sizes = ['sm', 'md', 'lg'] as const;
	const avatar = 'https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80';
</script>

<svelte:head>
	<title>Badges — Facade UI</title>
</svelte:head>

<PageHeader
	title="Badge components"
	copyText="npx facade-ui add badges"
	description="Free and open-source Svelte badge components built for modern applications and websites. These badges are built using Bits UI patterns and styled with Tailwind CSS."
/>

<ExampleFrame>
	{#each types as type (type)}
		<Badge {type} color="brand">{type}</Badge>
	{/each}
</ExampleFrame>

<InstallTabs item="badges" />

<section class="max-w-3xl">
	<h2 id="badge-examples" class="mt-10 text-lg font-semibold text-primary">Badge examples</h2>
	<p class="mt-2 text-tertiary">Below are examples and variations of this badge component:</p>
</section>

<ExampleFrame title="Pill color">
	{#each colors as color (color)}
		<Badge type="pill-color" {color} size="sm">Label</Badge>
		<Badge type="pill-color" {color} size="md">Label</Badge>
		<Badge type="pill-color" {color} size="lg">Label</Badge>
	{/each}
</ExampleFrame>

<ExampleFrame title="Color">
	{#each colors as color (color)}
		<Badge type="color" {color} size="sm">Label</Badge>
		<Badge type="color" {color} size="md">Label</Badge>
		<Badge type="color" {color} size="lg">Label</Badge>
	{/each}
</ExampleFrame>

<ExampleFrame title="Modern">
	<Badge type="modern" size="sm">Label</Badge>
	<Badge type="modern" size="md">Label</Badge>
	<Badge type="modern" size="lg">Label</Badge>
</ExampleFrame>

<ExampleFrame title="Sizes">
	{#each sizes as size (size)}
		<Badge {size} color="brand">{size}</Badge>
	{/each}
</ExampleFrame>

<ExampleFrame title="With dot">
	{#each colors as color (color)}
		<Badge {color} dot size="sm">Label</Badge>
		<Badge {color} dot size="md">Label</Badge>
		<Badge {color} dot size="lg">Label</Badge>
	{/each}
</ExampleFrame>

<ExampleFrame title="With flag">
	{#each colors as color (color)}
		<Badge {color} flag="AU" size="sm">Label</Badge>
		<Badge {color} flag="AU" size="md">Label</Badge>
		<Badge {color} flag="AU" size="lg">Label</Badge>
	{/each}
</ExampleFrame>

<ExampleFrame title="With avatar">
	{#each colors as color (color)}
		<Badge {color} imgSrc={avatar} size="sm">Label</Badge>
		<Badge {color} imgSrc={avatar} size="md">Label</Badge>
		<Badge {color} imgSrc={avatar} size="lg">Label</Badge>
	{/each}
</ExampleFrame>

<ExampleFrame title="With close X">
	{#each colors as color (color)}
		<Badge {color} size="sm" onClose={() => undefined}>Label</Badge>
		<Badge {color} size="md" onClose={() => undefined}>Label</Badge>
		<Badge {color} size="lg" onClose={() => undefined}>Label</Badge>
	{/each}
</ExampleFrame>

<ExampleFrame title="With icon leading">
	{#each colors as color (color)}
		<Badge {color} iconLeading={Plus} size="sm">Label</Badge>
		<Badge {color} iconLeading={Plus} size="md">Label</Badge>
		<Badge {color} iconLeading={Plus} size="lg">Label</Badge>
	{/each}
</ExampleFrame>

<ExampleFrame title="With icon trailing">
	{#each colors as color (color)}
		<Badge {color} iconTrailing={ArrowRight} size="sm">Label</Badge>
		<Badge {color} iconTrailing={ArrowRight} size="md">Label</Badge>
		<Badge {color} iconTrailing={ArrowRight} size="lg">Label</Badge>
	{/each}
</ExampleFrame>

<ExampleFrame title="With icon only">
	{#each colors as color (color)}
		<Badge {color} iconLeading={Plus} size="sm" aria-label="Add" />
		<Badge {color} iconLeading={Plus} size="md" aria-label="Add" />
		<Badge {color} iconLeading={Plus} size="lg" aria-label="Add" />
	{/each}
</ExampleFrame>

<Faq
	items={[
		{
			question: 'How do I customize the color of a badge?',
			answer:
				'Set color to gray, brand, error, warning, success, slate, sky, blue, indigo, purple, pink, or orange. The default is gray.'
		},
		{
			question: 'What types of badges are available?',
			answer:
				'There are three types: pill-color (rounded pill), color (rounded rectangle), and modern (inset ring and shadow). Set type on Badge. The default is pill-color.'
		},
		{
			question: 'Can I add icons to badges?',
			answer:
				'Yes. Pass a Svelte icon component or a snippet with data-icon to iconLeading or iconTrailing. Set dot for a status indicator. Omit children for an icon-only badge and set aria-label.'
		},
		{
			question: 'What sizes are available for badges?',
			answer: 'Badges support sm, md, and lg. Set size on the component; md is the default.'
		},
		{
			question: 'Can I add images or flags to badges?',
			answer:
				'Yes. Use imgSrc for an avatar or image, or flag with a country code such as AU. These addons use the same size and color props as a plain badge.'
		},
		{
			question: 'How do I make badges dismissible?',
			answer:
				'Pass onClose. Badge renders a close control and calls that function. Use buttonLabel to change the accessible name; it defaults to Remove.'
		}
	]}
/>
