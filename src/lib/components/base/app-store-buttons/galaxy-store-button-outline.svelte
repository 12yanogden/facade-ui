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
	import Badge from './badges/galaxy-store-outline-badge.svelte';

	let {
		size = 'md',
		href = defaultHref,
		class: className,
		'aria-label': ariaLabel,
		...rest
	}: HTMLAnchorAttributes & { size?: AppStoreButtonSize } = $props();

	let dims = $derived(badgeSize['galaxy-store'][size]);
	let rootClass = $derived(
		cx(styles.common.root, styles.sizes[size].root, styles.colors.outline.root, className)
	);
</script>

<a {...rest} class={rootClass} {href} aria-label={ariaLabel ?? defaultLabel['galaxy-store']}>
	<Badge width={dims.width} height={dims.height} />
</a>
