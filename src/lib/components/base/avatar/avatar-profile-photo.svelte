<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { IconSource } from '$lib/icons/types';
	import { isIconComponent } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';
	import AvatarOnlineIndicator from './avatar-online-indicator.svelte';
	import {
		profileStyles,
		profileTickSizeMap,
		type AvatarProfileSize,
		type AvatarStatus
	} from './avatar.styles';
	import UserIcon from './user-icon.svelte';
	import VerifiedTick from './verified-tick.svelte';

	type Props = {
		size?: AvatarProfileSize;
		src?: string | null;
		alt?: string;
		initials?: string;
		placeholder?: Snippet;
		placeholderIcon?: IconSource;
		verified?: boolean;
		badge?: Snippet;
		status?: AvatarStatus;
		class?: string;
	} & HTMLAttributes<HTMLDivElement>;

	let {
		size = 'md',
		src,
		alt,
		initials,
		placeholder,
		placeholderIcon,
		verified,
		badge,
		status,
		class: className,
		...rest
	}: Props = $props();

	let failedSrc = $state<string | null>(null);
	let canShowImage = $derived(Boolean(src && failedSrc !== src));
	let tickSize = $derived(profileTickSizeMap[size]);
</script>

<div
	{...rest}
	class={cx(
		'relative flex shrink-0 items-center justify-center rounded-full bg-primary ring-1 ring-secondary_alt',
		profileStyles[size].root,
		(!src || !canShowImage) && profileStyles[size].rootWithPlaceholder,
		className
	)}
>
	{#if canShowImage && src}
		<div
			class={cx(
				'relative size-full overflow-hidden rounded-full outline-black/16 before:absolute before:inset-0 before:rounded-full before:border-white/32 before:mask-[linear-gradient(to_bottom,black_0%,transparent_25%,transparent_75%,black_100%)]',
				profileStyles[size].content
			)}
		>
			<img
				{src}
				{alt}
				onerror={() => {
					failedSrc = src;
				}}
				class="size-full object-cover"
			/>
		</div>
	{:else if initials}
		<div
			class={cx(
				'flex size-full items-center justify-center rounded-full bg-tertiary ring-1 ring-secondary_alt outline-transparent before:hidden',
				profileStyles[size].content
			)}
		>
			<span class={cx('text-quaternary', profileStyles[size].initials)}>{initials}</span>
		</div>
	{:else if placeholderIcon}
		<div
			class={cx(
				'flex size-full items-center justify-center rounded-full bg-tertiary ring-1 ring-secondary_alt outline-transparent before:hidden',
				profileStyles[size].content
			)}
		>
			{#if isIconComponent(placeholderIcon)}
				{@const Icon = placeholderIcon}
				<Icon class={cx('text-fg-quaternary', profileStyles[size].icon)} />
			{:else}
				{@render placeholderIcon()}
			{/if}
		</div>
	{:else}
		<div
			class={cx(
				'flex size-full items-center justify-center rounded-full bg-tertiary ring-1 ring-secondary_alt outline-transparent before:hidden',
				profileStyles[size].content
			)}
		>
			{#if placeholder}
				{@render placeholder()}
			{:else}
				<UserIcon class={cx('text-fg-quaternary', profileStyles[size].icon)} />
			{/if}
		</div>
	{/if}

	{#if status}
		<AvatarOnlineIndicator {status} size={tickSize} class={profileStyles[size].badge} />
	{:else if verified}
		<VerifiedTick size={tickSize} class={cx('absolute', profileStyles[size].badge)} />
	{:else if badge}
		{@render badge()}
	{/if}
</div>
