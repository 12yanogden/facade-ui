<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { IconSource } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';
	import Avatar from './avatar.svelte';
	import { labelStyles, type AvatarLabelSize, type AvatarStatus } from './avatar.styles';

	type Props = {
		size: AvatarLabelSize;
		rounded?: boolean;
		title: string;
		subtitle: string;
		avatarClassName?: string;
		src?: string | null;
		alt?: string;
		contrastBorder?: boolean;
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
	} & HTMLAttributes<HTMLElement>;

	let {
		title,
		subtitle,
		class: className,
		rounded,
		avatarClassName,
		size,
		...props
	}: Props = $props();
</script>

<figure class={cx('group flex min-w-0 flex-1 items-center gap-2', className)}>
	<Avatar border {rounded} class={avatarClassName} {size} {...props} />
	<figcaption class="min-w-0 flex-1">
		<p class={cx('font-semibold text-primary', labelStyles[size].title)}>{title}</p>
		<p class={cx('truncate text-tertiary', labelStyles[size].subtitle)}>{subtitle}</p>
	</figcaption>
</figure>
