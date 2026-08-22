<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { IconSource } from '$lib/icons/types';
	import { isIconComponent } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';
	import {
		iconsSizes,
		styles,
		type FeaturedIconColor,
		type FeaturedIconSize,
		type FeaturedIconTheme
	} from './featured-icon.styles';

	type Props = {
		icon?: IconSource;
		size?: FeaturedIconSize;
		color?: FeaturedIconColor;
		theme?: FeaturedIconTheme;
		children?: Snippet;
		class?: string;
	} & HTMLAttributes<HTMLDivElement>;

	let {
		icon,
		size = 'sm',
		color = 'brand',
		theme = 'light',
		children,
		class: className,
		...rest
	}: Props = $props();

	let rootClass = $derived(
		cx(
			'relative flex shrink-0 items-center justify-center',
			iconsSizes[size],
			styles[theme].base,
			styles[theme].sizes[size],
			styles[theme].colors[color],
			className
		)
	);
</script>

<div {...rest} data-featured-icon class={rootClass}>
	{#if icon}
		{#if isIconComponent(icon)}
			{@const Icon = icon}
			<Icon data-icon="icon" class="z-1" />
		{:else}
			<div class="z-1">
				{@render icon()}
			</div>
		{/if}
	{/if}

	{@render children?.()}
</div>
