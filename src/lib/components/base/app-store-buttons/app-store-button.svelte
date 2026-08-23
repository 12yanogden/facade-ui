<script lang="ts">
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import { cx } from '$lib/utils/cx';
	import {
		badgeSize,
		defaultHref,
		defaultLabel,
		resolveChrome,
		styles,
		type AppStore,
		type AppStoreButtonColor,
		type AppStoreButtonSize
	} from './app-store-button.styles';
	import AppGalleryFilledBadge from './badges/app-gallery-filled-badge.svelte';
	import AppGalleryOutlineBadge from './badges/app-gallery-outline-badge.svelte';
	import AppleStoreFilledBadge from './badges/apple-store-filled-badge.svelte';
	import AppleStoreOutlineBadge from './badges/apple-store-outline-badge.svelte';
	import GalaxyStoreFilledBadge from './badges/galaxy-store-filled-badge.svelte';
	import GalaxyStoreOutlineBadge from './badges/galaxy-store-outline-badge.svelte';
	import GooglePlayFilledBadge from './badges/google-play-filled-badge.svelte';
	import GooglePlayOutlineBadge from './badges/google-play-outline-badge.svelte';
	import GooglePlayWhiteBadge from './badges/google-play-white-badge.svelte';

	type Props = {
		store: AppStore;
		color?: AppStoreButtonColor;
		size?: AppStoreButtonSize;
	} & Omit<HTMLAnchorAttributes, 'color'>;

	let {
		store,
		color = 'filled',
		size = 'md',
		href = defaultHref,
		class: className,
		'aria-label': ariaLabel,
		...rest
	}: Props = $props();

	let chrome = $derived(resolveChrome(color));
	let dims = $derived(badgeSize[store][size]);
	let label = $derived(ariaLabel ?? defaultLabel[store]);
	let rootClass = $derived(
		cx(styles.common.root, styles.sizes[size].root, styles.colors[chrome].root, className)
	);
</script>

<a {...rest} class={rootClass} {href} aria-label={label}>
	{#if store === 'google-play' && color === 'white'}
		<GooglePlayWhiteBadge width={dims.width} height={dims.height} />
	{:else if store === 'google-play' && color === 'outline'}
		<GooglePlayOutlineBadge width={dims.width} height={dims.height} />
	{:else if store === 'google-play'}
		<GooglePlayFilledBadge width={dims.width} height={dims.height} />
	{:else if store === 'app-store' && color === 'outline'}
		<AppleStoreOutlineBadge width={dims.width} height={dims.height} />
	{:else if store === 'app-store'}
		<AppleStoreFilledBadge width={dims.width} height={dims.height} />
	{:else if store === 'galaxy-store' && color === 'outline'}
		<GalaxyStoreOutlineBadge width={dims.width} height={dims.height} />
	{:else if store === 'galaxy-store'}
		<GalaxyStoreFilledBadge width={dims.width} height={dims.height} />
	{:else if store === 'app-gallery' && color === 'outline'}
		<AppGalleryOutlineBadge width={dims.width} height={dims.height} />
	{:else}
		<AppGalleryFilledBadge width={dims.width} height={dims.height} />
	{/if}
</a>
