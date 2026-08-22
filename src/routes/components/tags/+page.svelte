<script lang="ts">
	import Tag from '$lib/components/base/tags';
	import type { TagSize } from '$lib/components/base/tags';
	import Preview from '$lib/docs/preview.svelte';

	const sizes: TagSize[] = ['sm', 'md', 'lg'];
	const avatar = 'https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80';

	let selected = $state<string[]>(['design']);
	let closable = $state(['Alpha', 'Beta', 'Gamma']);

	function removeTag(id: string) {
		closable = closable.filter((label) => label !== id);
	}
</script>

<svelte:head>
	<title>Tags — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Tags</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI tags with sizes, avatar, dot, count, checkbox selection, and close.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Sizes">
			{#each sizes as size (size)}
				<Tag.Group label="{size} tags" {size}>
					<Tag.List>
						<Tag>{size}</Tag>
					</Tag.List>
				</Tag.Group>
			{/each}
		</Preview>
		<Preview title="Sizes" dark={true}>
			{#each sizes as size (size)}
				<Tag.Group label="{size} tags dark" {size}>
					<Tag.List>
						<Tag>{size}</Tag>
					</Tag.List>
				</Tag.Group>
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Addons</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Avatar, dot, count">
			<Tag.Group label="Addon tags" size="md">
				<Tag.List>
					<Tag>Label</Tag>
					<Tag avatarSrc={avatar}>Olivia</Tag>
					<Tag dot>Online</Tag>
					<Tag count={12}>Inbox</Tag>
				</Tag.List>
			</Tag.Group>
		</Preview>
		<Preview title="Avatar, dot, count" dark={true}>
			<Tag.Group label="Addon tags dark" size="md">
				<Tag.List>
					<Tag>Label</Tag>
					<Tag avatarSrc={avatar}>Olivia</Tag>
					<Tag dot>Online</Tag>
					<Tag count={12}>Inbox</Tag>
				</Tag.List>
			</Tag.Group>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Selection</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Multiple">
			<Tag.Group label="Selectable tags" size="md" selectionMode="multiple" bind:selected>
				<Tag.List>
					<Tag id="design">Design</Tag>
					<Tag id="eng" avatarSrc={avatar}>Engineering</Tag>
					<Tag id="ops" dot>Ops</Tag>
				</Tag.List>
			</Tag.Group>
		</Preview>
		<Preview title="Multiple" dark={true}>
			<Tag.Group label="Selectable tags dark" size="md" selectionMode="multiple" bind:selected>
				<Tag.List>
					<Tag id="design">Design</Tag>
					<Tag id="eng" avatarSrc={avatar}>Engineering</Tag>
					<Tag id="ops" dot>Ops</Tag>
				</Tag.List>
			</Tag.Group>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Close</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Removable">
			<Tag.Group label="Closable tags" size="md">
				<Tag.List>
					{#each closable as label (label)}
						<Tag id={label} onClose={removeTag}>{label}</Tag>
					{/each}
				</Tag.List>
			</Tag.Group>
		</Preview>
		<Preview title="Removable" dark={true}>
			<Tag.Group label="Closable tags dark" size="md">
				<Tag.List>
					{#each closable as label (label)}
						<Tag id={label} onClose={removeTag}>{label}</Tag>
					{/each}
				</Tag.List>
			</Tag.Group>
		</Preview>
	</div>
</div>
