<script lang="ts">
	import {
		Avatar,
		AvatarAddButton,
		AvatarCompanyIcon,
		AvatarLabelGroup,
		AvatarProfilePhoto
	} from '$lib/components/base/avatar';
	import type { AvatarSize } from '$lib/components/base/avatar';
	import Preview from '$lib/docs/preview.svelte';
	import PlaceholderIcon from '$lib/icons/placeholder.svelte';

	const sizes: AvatarSize[] = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];
	const src = 'https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80';
	const company = 'https://www.untitledui.com/logos/images/Layers.jpg';
</script>

<svelte:head>
	<title>Avatar — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Avatar</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI avatars with image, initials, placeholder, status, verified, count, and company
		badge.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Sizes">
			{#each sizes as size (size)}
				<Avatar {size} {src} alt="Olivia Rhye" />
			{/each}
		</Preview>
		<Preview title="Sizes" dark={true}>
			{#each sizes as size (size)}
				<Avatar {size} {src} alt="Olivia Rhye" />
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Fallbacks</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Initials and placeholder">
			<Avatar size="md" initials="OR" alt="Olivia Rhye" />
			<Avatar size="md" placeholderIcon={PlaceholderIcon} alt="Placeholder" />
			<Avatar size="md" alt="Default user" />
		</Preview>
		<Preview title="Initials and placeholder" dark={true}>
			<Avatar size="md" initials="OR" alt="Olivia Rhye" />
			<Avatar size="md" placeholderIcon={PlaceholderIcon} alt="Placeholder" />
			<Avatar size="md" alt="Default user" />
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Status and badges</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Online, verified, count, company">
			<Avatar size="md" {src} alt="Olivia Rhye" status="online" />
			<Avatar size="md" {src} alt="Olivia Rhye" status="offline" />
			<Avatar size="md" {src} alt="Olivia Rhye" verified />
			<Avatar size="md" {src} alt="Olivia Rhye" count={8} />
			<Avatar size="md" {src} alt="Olivia Rhye">
				{#snippet badge()}
					<AvatarCompanyIcon size="md" src={company} alt="Layers Inc." />
				{/snippet}
			</Avatar>
		</Preview>
		<Preview title="Online, verified, count, company" dark={true}>
			<Avatar size="md" {src} alt="Olivia Rhye" status="online" />
			<Avatar size="md" {src} alt="Olivia Rhye" status="offline" />
			<Avatar size="md" {src} alt="Olivia Rhye" verified />
			<Avatar size="md" {src} alt="Olivia Rhye" count={8} />
			<Avatar size="md" {src} alt="Olivia Rhye">
				{#snippet badge()}
					<AvatarCompanyIcon size="md" src={company} alt="Layers Inc." />
				{/snippet}
			</Avatar>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Label group</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Label group">
			<AvatarLabelGroup
				size="md"
				{src}
				alt="Olivia Rhye"
				title="Olivia Rhye"
				subtitle="olivia@untitledui.com"
			/>
		</Preview>
		<Preview title="Label group" dark={true}>
			<AvatarLabelGroup
				size="md"
				{src}
				alt="Olivia Rhye"
				title="Olivia Rhye"
				subtitle="olivia@untitledui.com"
			/>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Profile photo and add</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Profile and add button">
			<AvatarProfilePhoto size="sm" {src} alt="Olivia Rhye" verified />
			<AvatarAddButton size="md" />
		</Preview>
		<Preview title="Profile and add button" dark={true}>
			<AvatarProfilePhoto size="sm" {src} alt="Olivia Rhye" verified />
			<AvatarAddButton size="md" />
		</Preview>
	</div>
</div>
