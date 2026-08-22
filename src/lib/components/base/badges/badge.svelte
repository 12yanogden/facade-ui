<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { IconSource } from '$lib/icons/types';
	import { isIconComponent } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';
	import BadgeCloseX from './badge-close-x.svelte';
	import BadgeDot from './badge-dot.svelte';
	import type { BadgeColors, BadgeTypes, FlagTypes, Sizes } from './badge-types';
	import {
		buttonSizes,
		dotSizes,
		flagSizes,
		iconOnlySizes,
		iconSizes,
		plainSizes,
		withBadgeTypes,
		withPillTypes
	} from './badge.styles';

	type Props = {
		type?: BadgeTypes;
		size?: Sizes;
		color?: BadgeColors;
		iconLeading?: IconSource;
		iconTrailing?: IconSource;
		dot?: boolean;
		flag?: FlagTypes;
		imgSrc?: string;
		onClose?: () => void;
		buttonLabel?: string;
		children?: Snippet;
		class?: string;
	} & HTMLAttributes<HTMLSpanElement>;

	let {
		type = 'pill-color',
		size = 'md',
		color = 'gray',
		iconLeading,
		iconTrailing,
		dot = false,
		flag,
		imgSrc,
		onClose,
		buttonLabel = 'Remove',
		children,
		class: className,
		...rest
	}: Props = $props();

	let iconOnly = $derived(
		Boolean((iconLeading || iconTrailing) && !children && !dot && !flag && !imgSrc && !onClose)
	);
	let variant = $derived.by(() => {
		if (iconOnly) return 'icon-only' as const;
		if (onClose) return 'button' as const;
		if (flag || imgSrc) return 'flag' as const;
		if (iconLeading || iconTrailing) return 'icon' as const;
		if (dot) return 'dot' as const;
		return 'plain' as const;
	});

	let usesAddonColors = $derived(variant === 'dot' || variant === 'icon');
	let colors = $derived(usesAddonColors ? withBadgeTypes[type] : withPillTypes[type]);
	let colorStyles = $derived(
		(colors.styles as Record<string, { root?: string; addon?: string; addonButton?: string }>)[
			color
		] ??
			(colors.styles as Record<string, { root?: string; addon?: string; addonButton?: string }>)
				.gray
	);

	let sizeClass = $derived.by(() => {
		if (variant === 'icon-only') return iconOnlySizes[type][size];
		if (variant === 'button') return buttonSizes[type][size];
		if (variant === 'flag') return flagSizes[type][size];
		if (variant === 'icon') {
			const side = iconLeading ? 'leading' : 'trailing';
			return iconSizes[type][size][side];
		}
		if (variant === 'dot') return dotSizes[type][size];
		return plainSizes[type][size];
	});

	let addonClass = $derived(colorStyles.addon ?? '');
</script>

{#snippet renderIcon(icon: IconSource, extraClass: string)}
	{#if isIconComponent(icon)}
		{@const Icon = icon}
		<Icon class={extraClass} />
	{:else}
		{@render icon()}
	{/if}
{/snippet}

<span class={cx(colors.common, sizeClass, colorStyles.root, className)} {...rest}>
	{#if variant === 'icon-only'}
		{#if iconLeading}
			{@render renderIcon(iconLeading, cx('size-3 stroke-[3px]', addonClass))}
		{:else if iconTrailing}
			{@render renderIcon(iconTrailing, cx('size-3 stroke-[3px]', addonClass))}
		{/if}
	{:else}
		{#if variant === 'dot'}
			<BadgeDot class={addonClass} size="sm" />
		{/if}

		{#if flag}
			<img
				src="https://www.untitledui.com/images/flags/{flag}.svg"
				class="size-4 max-w-none rounded-full"
				alt="{flag} flag"
			/>
		{:else if imgSrc}
			<img src={imgSrc} class="size-4 max-w-none rounded-full" alt="" />
		{/if}

		{#if iconLeading && variant === 'icon'}
			{@render renderIcon(iconLeading, cx(addonClass, 'size-3 stroke-3'))}
		{/if}

		{#if children}
			{@render children()}
		{/if}

		{#if iconTrailing && variant === 'icon'}
			{@render renderIcon(iconTrailing, cx(addonClass, 'size-3 stroke-3'))}
		{/if}

		{#if onClose}
			<button
				type="button"
				aria-label={buttonLabel}
				onclick={onClose}
				class={cx(
					'flex cursor-pointer items-center justify-center p-0.5 outline-focus-ring transition duration-100 ease-linear focus-visible:outline-2',
					colorStyles.addonButton,
					type === 'pill-color' ? 'rounded-full' : 'rounded-[3px]'
				)}
			>
				<BadgeCloseX class="size-3 stroke-[3px] transition-inherit-all" />
			</button>
		{/if}
	{/if}
</span>
