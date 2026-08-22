<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { IconSource } from '$lib/icons/types';
	import { isIconComponent } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';
	import { groupBaseClasses, groupColorClasses } from './badge.styles';

	type Size = 'md' | 'lg';
	type Color = 'brand' | 'warning' | 'error' | 'gray' | 'success';
	type Theme = 'light' | 'modern';
	type Align = 'leading' | 'trailing';

	type Props = {
		addonText: string;
		size?: Size;
		color?: Color;
		theme?: Theme;
		align?: Align;
		iconTrailing?: IconSource | null;
		children?: Snippet;
		class?: string;
	} & HTMLAttributes<HTMLDivElement>;

	let {
		children,
		addonText,
		size = 'md',
		color = 'brand',
		theme = 'light',
		align = 'leading',
		class: className,
		iconTrailing,
		...rest
	}: Props = $props();

	type ThemeClasses = {
		root?: string;
		addon?: string;
		icon?: string;
		dot?: string;
	};

	let hasText = $derived(Boolean(children));
	let hasIcon = $derived(iconTrailing !== null);
	let colors = $derived(groupColorClasses[theme][color] as ThemeClasses);
	let base = $derived(groupBaseClasses[theme] as ThemeClasses);

	let sizes = $derived.by(() => {
		const text = hasText;
		const icon = hasIcon;
		const leading = {
			md: {
				root: cx('py-1 pr-2 pl-1 text-xs font-medium', !text && !icon && 'pr-1'),
				addon: cx('px-2 py-0.5', theme === 'modern' && 'gap-1 px-1.5', text && 'mr-2'),
				icon: 'ml-1 size-4'
			},
			lg: {
				root: cx('py-1 pr-2 pl-1 text-sm font-medium', !text && !icon && 'pr-1'),
				addon: cx('px-2.5 py-0.5', theme === 'modern' && 'gap-1.5 px-2', text && 'mr-2'),
				icon: 'ml-1 size-4'
			}
		};
		const trailing = {
			md: {
				root: cx('py-1 pr-1 pl-3 text-xs font-medium', theme === 'modern' && 'pl-2.5'),
				addon: cx('py-0.5 pr-1.5 pl-2', theme === 'modern' && 'pr-1.5 pl-2', text && 'ml-2'),
				icon: 'ml-0.5 size-3 stroke-[3px]',
				dot: 'mr-1.5'
			},
			lg: {
				root: 'py-1 pr-1 pl-3 text-sm font-medium',
				addon: cx('py-0.5 pr-2 pl-2.5', theme === 'modern' && 'pr-1.5 pl-2', text && 'ml-2'),
				icon: 'ml-1 size-3 stroke-[3px]',
				dot: 'mr-2'
			}
		};
		return (align === 'trailing' ? trailing : leading)[size];
	});

	let sizeDot = $derived('dot' in sizes ? (sizes as { dot?: string }).dot : undefined);

	let rootClasses = $derived(
		cx(
			'inline-flex w-max cursor-pointer items-center transition duration-100 ease-linear',
			base.root,
			sizes.root,
			colors.root,
			className
		)
	);
	let addonClasses = $derived(cx('inline-flex items-center', base.addon, sizes.addon, colors.addon));
	let dotClasses = $derived(cx('inline-block size-2 shrink-0 rounded-full', sizeDot, colors.dot));
	let iconClasses = $derived(cx(base.icon, sizes.icon, colors.icon));
</script>

{#snippet trailingIcon()}
	{#if iconTrailing}
		{#if isIconComponent(iconTrailing)}
			{@const Icon = iconTrailing}
			<Icon class={iconClasses} />
		{:else}
			{@render iconTrailing()}
		{/if}
	{:else if iconTrailing !== null}
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			class={iconClasses}
			aria-hidden="true"
		>
			<path d="M5 12h14" />
			<path d="m13 6 6 6-6 6" />
		</svg>
	{/if}
{/snippet}

<div class={rootClasses} {...rest}>
	{#if align === 'trailing'}
		{#if theme === 'modern'}
			<span class={dotClasses}></span>
		{/if}

		{#if children}
			{@render children()}
		{/if}

		<span class={addonClasses}>
			{addonText}
			{@render trailingIcon()}
		</span>
	{:else}
		<span class={addonClasses}>
			{#if theme === 'modern'}
				<span class={dotClasses}></span>
			{/if}
			{addonText}
		</span>

		{#if children}
			{@render children()}
		{/if}

		{@render trailingIcon()}
	{/if}
</div>
