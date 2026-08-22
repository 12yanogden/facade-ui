<script lang="ts">
	import { Button } from '$lib/components/base/buttons';
	import Dropdown from '$lib/components/base/dropdown';
	import Preview from '$lib/docs/preview.svelte';
	import PlaceholderIcon from '$lib/icons/placeholder.svelte';

	let views = $state<string[]>(['bookmarks']);
	let align = $state('left');
</script>

<svelte:head>
	<title>Dropdown — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Dropdown</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI dropdown menu on Bits UI. Compound
		<code class="text-secondary">Dropdown.Item</code>,
		<code class="text-secondary">Separator</code>,
		<code class="text-secondary">Section</code>, and selection indicators.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Simple items</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Simple">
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
		</Preview>
		<Preview title="Simple" dark={true}>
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
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Icons</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Icons">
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
		</Preview>
		<Preview title="Icons" dark={true}>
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
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Checkbox and radio</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Indicators">
			<Dropdown.Root>
				<Dropdown.DotsButton />
				<Dropdown.Popover class="w-60">
					<Dropdown.Menu>
						<Dropdown.Section selectionMode="multiple" bind:selectedKeys={views}>
							<Dropdown.SectionHeader>View options</Dropdown.SectionHeader>
							<Dropdown.Item value="bookmarks" selectionIndicator="checkbox">
								Show bookmarks
							</Dropdown.Item>
							<Dropdown.Item value="urls" selectionIndicator="checkbox">
								Show full URLs
							</Dropdown.Item>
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
		</Preview>
		<Preview title="Indicators" dark={true}>
			<Dropdown.Root>
				<Dropdown.DotsButton />
				<Dropdown.Popover class="w-60">
					<Dropdown.Menu>
						<Dropdown.Section selectionMode="multiple" bind:selectedKeys={views}>
							<Dropdown.SectionHeader>View options</Dropdown.SectionHeader>
							<Dropdown.Item value="bookmarks" selectionIndicator="checkbox">
								Show bookmarks
							</Dropdown.Item>
							<Dropdown.Item value="urls" selectionIndicator="checkbox">
								Show full URLs
							</Dropdown.Item>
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
		</Preview>
	</div>
</div>
