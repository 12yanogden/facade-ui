<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import type { IconProps } from '$lib/icons/types';
	import {
		Apple,
		Dribbble,
		Facebook,
		Figma,
		Google,
		X
	} from '$lib/components/foundations/social-icons';
	import { cx } from '$lib/utils/cx';
	import {
		colorfulIcon,
		resolveSocial,
		socialToColor,
		styles,
		type SocialButtonColor,
		type SocialButtonSize,
		type SocialButtonSocial,
		type SocialButtonTheme
	} from './social-button.styles';

	const logos: Record<
		ReturnType<typeof resolveSocial>,
		Component<IconProps & { size?: number }>
	> = {
		google: Google,
		facebook: Facebook,
		apple: Apple,
		twitter: X,
		figma: Figma,
		dribble: Dribbble
	};

	type Props = {
		social: SocialButtonSocial;
		/** Brand fill, gray + brand mark, or gray + gray mark. Untitled calls this `theme`. */
		color?: SocialButtonColor;
		/** Untitled React prop name. `color` wins when both are set. */
		theme?: SocialButtonTheme;
		size?: SocialButtonSize;
		isDisabled?: boolean;
		href?: string;
		children?: Snippet;
		class?: string;
	} & HTMLButtonAttributes &
		HTMLAnchorAttributes;

	let {
		social,
		color,
		theme,
		size = 'lg',
		isDisabled = false,
		href,
		children,
		class: className,
		type,
		disabled: disabledAttr,
		...rest
	}: Props = $props();

	let provider = $derived(resolveSocial(social));
	let resolvedTheme = $derived(color ?? theme ?? 'brand');
	let disabled = $derived(Boolean(isDisabled || disabledAttr));
	let isIcon = $derived(!children);
	let colorKey = $derived(resolvedTheme === 'brand' ? socialToColor[provider] : 'gray');
	let Logo = $derived(logos[provider]);
	let iconClass = $derived(
		cx(
			styles.common.icon,
			styles.sizes[size].icon,
			resolvedTheme === 'color' ? colorfulIcon[provider] : styles.colors[colorKey].icon
		)
	);
	let rootClass = $derived(
		cx(
			styles.common.root,
			styles.sizes[size].root,
			styles.colors[colorKey].root,
			href && disabled && 'pointer-events-none',
			className
		)
	);
</script>

{#snippet content()}
	<Logo data-icon="leading" class={iconClass} size={size === 'md' ? 16 : 20} />
	{#if children}
		<span data-text>{@render children()}</span>
	{/if}
{/snippet}

{#if href}
	<a
		{...rest}
		class={rootClass}
		href={disabled ? undefined : href}
		aria-disabled={disabled ? true : undefined}
		data-disabled={disabled ? true : undefined}
		data-icon-only={isIcon ? true : undefined}
	>
		{@render content()}
	</a>
{:else}
	<button
		{...rest}
		type={type ?? 'button'}
		class={rootClass}
		{disabled}
		data-disabled={disabled ? true : undefined}
		data-icon-only={isIcon ? true : undefined}
	>
		{@render content()}
	</button>
{/if}
