<script lang="ts">
	import { Button } from '$lib/components/base/buttons';
	import Dropdown from '$lib/components/base/dropdown';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
	import PlaceholderIcon from '$lib/icons/placeholder.svelte';

	let views = $state<string[]>(['bookmarks']);
	let align = $state('left');
</script>

<svelte:head>
	<title>Dropdowns — Facade UI</title>
</svelte:head>

<PageHeader
	title="Dropdown components"
	copyText="npx facade-ui add dropdown"
	description="Free and open-source Svelte dropdowns built with Bits UI and Tailwind CSS."
/>

<ExampleFrame>
	<Dropdown.Root>
		<Dropdown.DotsButton />
		<Dropdown.Popover class="w-54">
			<Dropdown.Menu>
				<Dropdown.Section>
					<Dropdown.Item addon="⌘X">Cut</Dropdown.Item>
					<Dropdown.Item addon="⌘C">Copy</Dropdown.Item>
					<Dropdown.Item addon="⌘V">Paste</Dropdown.Item>
				</Dropdown.Section>
				<Dropdown.Separator />
				<Dropdown.Section>
					<Dropdown.Item>Edit</Dropdown.Item>
					<Dropdown.Item>Duplicate</Dropdown.Item>
					<Dropdown.Item>Delete</Dropdown.Item>
				</Dropdown.Section>
			</Dropdown.Menu>
		</Dropdown.Popover>
	</Dropdown.Root>
</ExampleFrame>

<InstallTabs item="dropdown" />

<section class="max-w-3xl">
	<h2 id="dropdown-examples" class="mt-10 text-lg font-semibold text-primary">Dropdown examples</h2>
	<p class="mt-2 text-tertiary">Below are examples and variations of this dropdown component:</p>
</section>

<ExampleFrame title="Simple items">
	<Dropdown.Root>
		<Dropdown.DotsButton />
		<Dropdown.Popover class="w-54">
			<Dropdown.Menu>
				<Dropdown.Section>
					<Dropdown.Item addon="⌘X">Cut</Dropdown.Item>
					<Dropdown.Item addon="⌘C">Copy</Dropdown.Item>
					<Dropdown.Item addon="⌘V">Paste</Dropdown.Item>
				</Dropdown.Section>
				<Dropdown.Separator />
				<Dropdown.Section>
					<Dropdown.Item>Edit</Dropdown.Item>
					<Dropdown.Item>Duplicate</Dropdown.Item>
					<Dropdown.Item>Delete</Dropdown.Item>
				</Dropdown.Section>
			</Dropdown.Menu>
		</Dropdown.Popover>
	</Dropdown.Root>
</ExampleFrame>

<ExampleFrame title="Icons">
	<Dropdown.Root>
		<Dropdown.Trigger>
			{#snippet child({ props })}
				<Button {...props} color="secondary">Account</Button>
			{/snippet}
		</Dropdown.Trigger>
		<Dropdown.Popover class="w-54">
			<Dropdown.Menu>
				<Dropdown.Item icon={PlaceholderIcon} addon="⌘X">Cut</Dropdown.Item>
				<Dropdown.Item icon={PlaceholderIcon} addon="⌘C">Copy</Dropdown.Item>
				<Dropdown.Item icon={PlaceholderIcon}>Edit</Dropdown.Item>
				<Dropdown.Separator />
				<Dropdown.Item icon={PlaceholderIcon}>Delete</Dropdown.Item>
			</Dropdown.Menu>
		</Dropdown.Popover>
	</Dropdown.Root>
</ExampleFrame>

<ExampleFrame title="Checkbox and radio">
	<Dropdown.Root>
		<Dropdown.DotsButton />
		<Dropdown.Popover class="w-60">
			<Dropdown.Menu>
				<Dropdown.Section selectionMode="multiple" bind:selectedKeys={views}>
					<Dropdown.SectionHeader>View options</Dropdown.SectionHeader>
					<Dropdown.Item value="bookmarks" selectionIndicator="checkbox">
						Show bookmarks
					</Dropdown.Item>
					<Dropdown.Item value="urls" selectionIndicator="checkbox">Show full URLs</Dropdown.Item>
				</Dropdown.Section>
				<Dropdown.Separator />
				<Dropdown.Section selectionMode="single" bind:selectedKeys={align}>
					<Dropdown.SectionHeader>Align</Dropdown.SectionHeader>
					<Dropdown.Item value="left" selectionIndicator="radio">Left</Dropdown.Item>
					<Dropdown.Item value="center" selectionIndicator="radio">Center</Dropdown.Item>
					<Dropdown.Item value="right" selectionIndicator="radio">Right</Dropdown.Item>
				</Dropdown.Section>
			</Dropdown.Menu>
		</Dropdown.Popover>
	</Dropdown.Root>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'How do I position dropdowns relative to their trigger?',
			answer:
				'Set placement on Dropdown.Popover. It accepts values like top, bottom, left, right, and combinations such as top start or bottom right. The default is bottom right. Placement maps to Bits UI side and align.'
		},
		{
			question: 'Can I customize the appearance of dropdown items?',
			answer:
				'Yes. Pass class on Dropdown.Item, add a Svelte icon component or snippet to icon, and show shortcuts with addon. Use unstyled when you want to supply your own markup.'
		},
		{
			question: 'How do I handle selection in dropdowns?',
			answer:
				'Bind selectedKeys on Dropdown.Section. Use selectionMode="multiple" with an array, or selectionMode="single" with a string. Items that participate in selection need a value and a selectionIndicator such as checkbox or radio.'
		},
		{
			question: 'How do I organize dropdown items into sections?',
			answer:
				'Wrap related items in Dropdown.Section, separate groups with Dropdown.Separator, and label groups with Dropdown.SectionHeader.'
		},
		{
			question: 'How do I use a custom trigger?',
			answer:
				'Use Dropdown.Trigger with a child snippet and spread the snippet props onto a Button or another control. DotsButton is the built-in icon trigger. Use onclick on items via onSelect when the action is not navigation.'
		},
		{
			question: 'How do I make dropdowns accessible?',
			answer:
				'The menu is built on Bits UI. Keyboard users get arrow navigation, Enter to select, and Escape to close, with focus management and ARIA attributes handled by the primitive.'
		},
		{
			question: 'Can I disable individual dropdown items?',
			answer:
				'Set isDisabled on Dropdown.Item. Disabled items use muted styling and do not respond to pointer or keyboard selection.'
		}
	]}
/>
