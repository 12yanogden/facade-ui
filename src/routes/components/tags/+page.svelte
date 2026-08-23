<script lang="ts">
	import Tag from '$lib/components/base/tags';
	import type { TagSize } from '$lib/components/base/tags';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';

	const sizes: TagSize[] = ['sm', 'md', 'lg'];
	const avatar = 'https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80';
	const flag = 'https://www.untitledui.com/images/flags/AU.svg';

	let selected = $state<string[]>(['tag-01', 'tag-02']);
	let selectedCount = $state<string[]>(['tag-01', 'tag-02']);
	let closable = $state([
		{ id: 'tag-01', label: 'Label' },
		{ id: 'tag-02', label: 'Label', avatarSrc: flag, avatarContrastBorder: false },
		{ id: 'tag-03', label: 'Label', avatarSrc: avatar },
		{ id: 'tag-04', label: 'Label', dot: true }
	]);

	function removeTag(id: string) {
		closable = closable.filter((tag) => tag.id !== id);
	}
</script>

<svelte:head>
	<title>Tags — Facade UI</title>
</svelte:head>

<PageHeader
	title="Tag components"
	copyText="npx facade-ui add tags"
	description="Free and open-source Svelte tag components built for modern applications and websites. These tags are built using Bits UI patterns and styled with Tailwind CSS."
/>

<ExampleFrame>
	{#each sizes as size (size)}
		<Tag.Group label="{size} tags" {size}>
			<Tag.List>
				<Tag>{size}</Tag>
			</Tag.List>
		</Tag.Group>
	{/each}
</ExampleFrame>

<InstallTabs item="tags" />

<section class="max-w-3xl">
	<h2 id="tags-examples" class="mt-10 text-lg font-semibold text-primary">Tags examples</h2>
	<p class="mt-2 text-tertiary">Below are examples and variations of this tags component:</p>
</section>

<section class="max-w-3xl">
	<h2 id="sizes" class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<p class="mt-3 text-tertiary">
		Tags come in
		<code class="text-secondary">sm</code>,
		<code class="text-secondary">md</code>, and
		<code class="text-secondary">lg</code>. Set
		<code class="text-secondary">size</code>
		on
		<code class="text-secondary">Tag.Group</code>
		to apply it to every tag in the group.
	</p>
</section>

<ExampleFrame>
	{#each sizes as size (size)}
		<Tag.Group label="{size} tags" {size}>
			<Tag.List>
				<Tag>Label</Tag>
				<Tag avatarSrc={flag} avatarContrastBorder={false}>Label</Tag>
				<Tag avatarSrc={avatar}>Label</Tag>
				<Tag dot>Label</Tag>
			</Tag.List>
		</Tag.Group>
	{/each}
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="close-x" class="mt-10 text-lg font-semibold text-primary">Close X</h2>
	<p class="mt-3 text-tertiary">
		Pass
		<code class="text-secondary">onClose</code>
		on a
		<code class="text-secondary">Tag</code>
		to add a dismiss control. The callback receives the tag
		<code class="text-secondary">id</code>.
	</p>
</section>

<ExampleFrame>
	<Tag.Group label="Closable tags" size="md">
		<Tag.List>
			{#each closable as tag (tag.id)}
				<Tag
					id={tag.id}
					avatarSrc={tag.avatarSrc}
					avatarContrastBorder={tag.avatarContrastBorder}
					dot={tag.dot}
					onClose={removeTag}
				>
					{tag.label}
				</Tag>
			{/each}
		</Tag.List>
	</Tag.Group>
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="count" class="mt-10 text-lg font-semibold text-primary">Count</h2>
	<p class="mt-3 text-tertiary">
		Pass
		<code class="text-secondary">count</code>
		to show a numeric badge next to the label.
	</p>
</section>

<ExampleFrame>
	<Tag.Group label="Count tags" size="md">
		<Tag.List>
			<Tag count={5}>Label</Tag>
			<Tag count={5} avatarSrc={flag} avatarContrastBorder={false}>Label</Tag>
			<Tag count={5} avatarSrc={avatar}>Label</Tag>
			<Tag count={5} dot>Label</Tag>
		</Tag.List>
	</Tag.Group>
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="checkbox" class="mt-10 text-lg font-semibold text-primary">Checkbox</h2>
	<p class="mt-3 text-tertiary">
		Set
		<code class="text-secondary">selectionMode</code>
		to
		<code class="text-secondary">single</code>
		or
		<code class="text-secondary">multiple</code>
		on
		<code class="text-secondary">Tag.Group</code>
		and bind
		<code class="text-secondary">selected</code>. Each selectable tag needs an
		<code class="text-secondary">id</code>.
	</p>
</section>

<ExampleFrame>
	<Tag.Group label="Selectable tags" size="md" selectionMode="multiple" bind:selected>
		<Tag.List>
			<Tag id="tag-01">Label</Tag>
			<Tag id="tag-02" avatarSrc={flag} avatarContrastBorder={false}>Label</Tag>
			<Tag id="tag-03" avatarSrc={avatar}>Label</Tag>
			<Tag id="tag-04" dot>Label</Tag>
		</Tag.List>
	</Tag.Group>
</ExampleFrame>

<ExampleFrame title="Checkbox count">
	<Tag.Group
		label="Selectable count tags"
		size="md"
		selectionMode="multiple"
		bind:selected={selectedCount}
	>
		<Tag.List>
			<Tag id="tag-01" count={5}>Label</Tag>
			<Tag id="tag-02" count={5} avatarSrc={flag} avatarContrastBorder={false}>Label</Tag>
			<Tag id="tag-03" count={5} avatarSrc={avatar}>Label</Tag>
			<Tag id="tag-04" count={5} dot>Label</Tag>
		</Tag.List>
	</Tag.Group>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'How do I make tags dismissible?',
			answer:
				'Pass onClose on each Tag. The callback receives the tag id so you can remove that item from your list. Facade does not expose a group-level onRemove; handle removal in the parent with $state.'
		},
		{
			question: 'How do I handle tag selection?',
			answer:
				'Set selectionMode on Tag.Group to single or multiple, give each Tag an id, and bind:selected to a string array.'
		},
		{
			question: 'What sizes are available for tags?',
			answer:
				'Tags support sm, md, and lg. Set size on Tag.Group so every tag in the group shares the same size. The default is sm.'
		},
		{
			question: 'Can I add avatars, icons, or dots to tags?',
			answer:
				'Yes. Use avatarSrc for an image, avatarContrastBorder to control the image ring, dot for a status indicator, and count for a numeric badge.'
		},
		{
			question: 'Are the tags accessible?',
			answer:
				'Yes. Tag.Group requires a label, selectable tags are keyboard-activable with Enter or Space, and close controls stay available to assistive tech. Selection is managed with Svelte 5 runes instead of React Aria selectedKeys.'
		},
		{
			question: 'Can I disable individual tags?',
			answer:
				'Yes. Set isDisabled on Tag. Disabled tags look different and do not toggle selection or respond to clicks.'
		}
	]}
/>
