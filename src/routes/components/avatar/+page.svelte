<script lang="ts">
	import {
		Avatar,
		AvatarAddButton,
		AvatarCompanyIcon,
		AvatarLabelGroup,
		AvatarProfilePhoto
	} from '$lib/components/base/avatar';
	import type { AvatarSize } from '$lib/components/base/avatar';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
	import { User01 } from '$lib/icons';

	const sizes: AvatarSize[] = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];
	const src = 'https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80';
	const company = 'https://www.untitledui.com/logos/images/Layers.jpg';
</script>

<svelte:head>
	<title>Avatars — Facade UI</title>
</svelte:head>

<PageHeader
	title="Avatar components"
	copyText="npx facade-ui add avatar"
	description="Free and open-source Svelte avatar components built for modern applications and websites. These avatars are built using Bits UI patterns and styled with Tailwind CSS."
/>

<ExampleFrame>
	{#each sizes as size (size)}
		<Avatar {size} {src} alt="Olivia Rhye" />
	{/each}
</ExampleFrame>

<InstallTabs item="avatar" />

<section class="max-w-3xl">
	<h2 id="avatar-examples" class="mt-10 text-lg font-semibold text-primary">Avatar examples</h2>
	<p class="mt-2 text-tertiary">Below are examples and variations of this avatar component:</p>
</section>

<ExampleFrame title="Avatar">
	{#each sizes as size (size)}
		<Avatar {size} {src} alt="Olivia Rhye" />
	{/each}
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="border" class="mt-10 text-lg font-semibold text-primary">Border</h2>
	<p class="mt-3 text-tertiary">
		Use the
		<code class="text-secondary">border</code>
		boolean prop to add an outer border around the avatar, helping it stand out against busy or low-contrast
		backgrounds.
	</p>
</section>

<ExampleFrame>
	{#each sizes as size (size)}
		<Avatar {size} {src} alt="Olivia Rhye" border />
	{/each}
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="status-indicator" class="mt-10 text-lg font-semibold text-primary">Status indicator</h2>
	<p class="mt-3 text-tertiary">
		Pass
		<code class="text-secondary">status</code>
		as
		<code class="text-secondary">online</code>
		or
		<code class="text-secondary">offline</code>
		to show a status dot.
	</p>
</section>

<ExampleFrame>
	<Avatar size="md" {src} alt="Olivia Rhye" status="online" />
	<Avatar size="md" {src} alt="Olivia Rhye" status="offline" />
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="company-logo" class="mt-10 text-lg font-semibold text-primary">Company logo</h2>
	<p class="mt-3 text-tertiary">
		Pass a
		<code class="text-secondary">badge</code>
		snippet to add a company mark. Use
		<code class="text-secondary">AvatarCompanyIcon</code>
		for the predefined badge styles.
	</p>
</section>

<ExampleFrame>
	<Avatar size="md" {src} alt="Olivia Rhye">
		{#snippet badge()}
			<AvatarCompanyIcon size="md" src={company} alt="Layers Inc." />
		{/snippet}
	</Avatar>
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="verified-badge" class="mt-10 text-lg font-semibold text-primary">Verified badge</h2>
	<p class="mt-3 text-tertiary">
		Set
		<code class="text-secondary">verified</code>
		to show a verification tick.
	</p>
</section>

<ExampleFrame>
	{#each sizes as size (size)}
		<Avatar {size} {src} alt="Olivia Rhye" verified />
	{/each}
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="placeholder" class="mt-10 text-lg font-semibold text-primary">Placeholder</h2>
	<p class="mt-3 text-tertiary">
		If no image is provided, or the image fails to load, the avatar shows a placeholder. Pass
		<code class="text-secondary">placeholderIcon</code>
		as a Svelte icon component, or a
		<code class="text-secondary">placeholder</code>
		snippet for custom markup.
	</p>
</section>

<ExampleFrame>
	{#each sizes as size (size)}
		<Avatar {size} alt="Placeholder" placeholderIcon={User01} />
	{/each}
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="initials" class="mt-10 text-lg font-semibold text-primary">Initials</h2>
	<p class="mt-3 text-tertiary">
		Use
		<code class="text-secondary">initials</code>
		when no image is available.
	</p>
</section>

<ExampleFrame>
	{#each sizes as size (size)}
		<Avatar {size} initials="OR" alt="Olivia Rhye" />
	{/each}
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="label-group" class="mt-10 text-lg font-semibold text-primary">Label group</h2>
	<p class="mt-3 text-tertiary">
		<code class="text-secondary">AvatarLabelGroup</code>
		pairs an avatar with a title and subtitle. Sizes are
		<code class="text-secondary">sm</code>,
		<code class="text-secondary">md</code>, and
		<code class="text-secondary">lg</code>.
	</p>
</section>

<ExampleFrame>
	<AvatarLabelGroup
		size="sm"
		{src}
		alt="Olivia Rhye"
		title="Olivia Rhye"
		subtitle="olivia@untitledui.com"
	/>
	<AvatarLabelGroup
		size="md"
		{src}
		alt="Olivia Rhye"
		title="Olivia Rhye"
		subtitle="olivia@untitledui.com"
	/>
	<AvatarLabelGroup
		size="lg"
		{src}
		alt="Olivia Rhye"
		title="Olivia Rhye"
		subtitle="olivia@untitledui.com"
	/>
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="group" class="mt-10 text-lg font-semibold text-primary">Group</h2>
	<p class="mt-3 text-tertiary">
		Compose a group with
		<code class="text-secondary">Avatar</code>
		and
		<code class="text-secondary">AvatarAddButton</code>
		in a flex row. Use
		<code class="text-secondary">count</code>
		on the last avatar for an overflow badge.
	</p>
</section>

<ExampleFrame>
	<div class="flex items-center -space-x-2">
		<Avatar size="md" {src} alt="Olivia Rhye" border />
		<Avatar size="md" initials="PB" alt="Phoenix Baker" border />
		<Avatar size="md" initials="LS" alt="Lana Steiner" border />
		<Avatar size="md" count={5} alt="5 more" />
		<AvatarAddButton size="md" />
	</div>
</ExampleFrame>

<section class="max-w-3xl">
	<h2 id="profile-photo" class="mt-10 text-lg font-semibold text-primary">Profile photo</h2>
	<p class="mt-3 text-tertiary">
		<code class="text-secondary">AvatarProfilePhoto</code>
		uses the same image, initials, and placeholder fallbacks at
		<code class="text-secondary">sm</code>,
		<code class="text-secondary">md</code>, and
		<code class="text-secondary">lg</code>.
	</p>
</section>

<ExampleFrame>
	<AvatarProfilePhoto size="sm" {src} alt="Olivia Rhye" verified />
	<AvatarProfilePhoto size="md" {src} alt="Olivia Rhye" />
	<AvatarProfilePhoto size="lg" initials="OR" alt="Olivia Rhye" />
</ExampleFrame>

<Faq
	items={[
		{
			question: 'How do I handle avatar images that fail to load?',
			answer:
				'Avatar falls back automatically when an image is missing or fails. Use initials for letters, placeholderIcon for a Svelte icon component, or a placeholder snippet for custom markup.'
		},
		{
			question: 'Can I display a user’s online status with the avatar?',
			answer:
				'Yes. Set status to online or offline to add a status indicator to the bottom-right corner.'
		},
		{
			question: 'Can I add badges or indicators to avatars?',
			answer:
				'Yes. Pass a badge snippet for company logos or other marks. AvatarCompanyIcon provides the predefined badge styles. Set verified for a verification tick, or count for an overflow badge.'
		},
		{
			question: 'How do I make avatars different sizes?',
			answer:
				'Set size to xs, sm, md, lg, xl, or 2xl. The default is md. AvatarLabelGroup and AvatarProfilePhoto use sm, md, and lg.'
		},
		{
			question: 'How do I pass a custom placeholder?',
			answer:
				'Pass a Svelte icon component to placeholderIcon, or a snippet to placeholder. Snippets should put data-icon on the rendered SVG when you want icon sizing to apply.'
		}
	]}
/>
