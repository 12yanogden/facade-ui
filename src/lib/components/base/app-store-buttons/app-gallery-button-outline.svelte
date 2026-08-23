<script lang="ts">
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import { cx } from '$lib/utils/cx';
	import {
		badgeSize,
		defaultHref,
		defaultLabel,
		styles,
		type AppStoreButtonSize
	} from './app-store-button.styles';
	import Badge from './badges/app-gallery-outline-badge.svelte';

	let {
		size = 'md',
		href = defaultHref,
		class: className,
		'aria-label': ariaLabel,
		...rest
	}: HTMLAnchorAttributes & { size?: AppStoreButtonSize } = $props();

	let dims = $derived(badgeSize['app-gallery'][size]);
	let rootClass = $derived(
		cx(styles.common.root, styles.sizes[size].root, styles.colors.outline.root, className)
	);
</script>

<a {...rest} class={rootClass} {href} aria-label={ariaLabel ?? defaultLabel['app-gallery']}>
	<Badge width={dims.width} height={dims.height} />
</a>
