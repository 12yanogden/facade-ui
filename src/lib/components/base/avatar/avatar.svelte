<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { IconSource } from '$lib/icons/types';
	import { isIconComponent } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';
	import AvatarCount from './avatar-count.svelte';
	import AvatarOnlineIndicator from './avatar-online-indicator.svelte';
	import { styles, type AvatarSize, type AvatarStatus } from './avatar.styles';
	import UserIcon from './user-icon.svelte';
	import VerifiedTick from './verified-tick.svelte';

	type Props = {
		size?: AvatarSize;
		contentClassName?: string;
		src?: string | null;
		alt?: string;
		contrastBorder?: boolean;
		rounded?: boolean;
		border?: boolean;
		badge?: Snippet;
		status?: AvatarStatus;
		verified?: boolean;
		count?: number;
		initials?: string;
		placeholderIcon?: IconSource;
		placeholder?: Snippet;
		focusable?: boolean;
		class?: string;
	} & HTMLAttributes<HTMLDivElement>;

	let {
		size = 'md',
		src,
		alt,
		initials,
		placeholder,
		placeholderIcon,
		border,
		badge,
		status,
		verified = false,
		count,
		focusable = false,
		rounded = true,
		contrastBorder = true,
		class: className,
		contentClassName,
		...rest
	}: Props = $props();

	let failedSrc = $state<string | null>(null);
	let canShowImage = $derived(Boolean(src && failedSrc !== src));
</script>

<div
	{...rest}
	data-avatar
	class={cx(
		'relative inline-flex shrink-0 rounded-[7px]',
		rounded && 'rounded-full',
		focusable &&
			'outline-transparent group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-focus-ring',
		border && 'ring-1 ring-secondary_alt',
		border && styles[size].rootWithBorder,
		styles[size].root,
		className
	)}
>
	<div
		class={cx(
			'relative inline-flex size-full shrink-0 items-center justify-center overflow-hidden rounded-md bg-tertiary outline-[0.5px] -outline-offset-[0.5px] before:inset-[0.5px]',
			contrastBorder && 'outline-black/16',
			rounded && 'rounded-full',
			canShowImage &&
				size !== 'xs' &&
				'before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-white/32 before:mask-[linear-gradient(to_bottom,black_0%,transparent_25%,transparent_75%,black_100%)]',
			contentClassName
		)}
	>
		{#if canShowImage && src}
			<img
				data-avatar-img
				class="size-full object-cover"
				{src}
				{alt}
				onerror={() => {
					failedSrc = src;
				}}
			/>
		{:else if initials}
			<span class={cx('text-quaternary', styles[size].initials)}>{initials}</span>
		{:else if placeholderIcon}
			{#if isIconComponent(placeholderIcon)}
				{@const Icon = placeholderIcon}
				<Icon class={cx('text-fg-quaternary', styles[size].icon)} />
			{:else}
				{@render placeholderIcon()}
			{/if}
		{:else if placeholder}
			{@render placeholder()}
		{:else}
			<UserIcon class={cx('text-fg-quaternary', styles[size].icon)} />
		{/if}
	</div>

	{#if status}
		<AvatarOnlineIndicator {status} {size} />
	{:else if verified}
		<VerifiedTick
			{size}
			class={cx('absolute right-0 bottom-0', size === 'xs' && '-right-px -bottom-px')}
		/>
	{:else if count}
		<AvatarCount {count} />
	{:else if badge}
		{@render badge()}
	{/if}
</div>
