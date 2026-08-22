<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import type { IconSource } from '$lib/icons/types';
	import { isIconComponent } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';
	import { styles, type ButtonColor, type ButtonSize } from './button.styles';

	const linkColors: ButtonColor[] = ['link-gray', 'link-color', 'link-destructive'];

	type Props = {
		size?: ButtonSize;
		color?: ButtonColor;
		isDisabled?: boolean;
		isLoading?: boolean;
		iconLeading?: IconSource;
		iconTrailing?: IconSource;
		noTextPadding?: boolean;
		showTextWhileLoading?: boolean;
		href?: string;
		children?: Snippet;
		class?: string;
	} & HTMLButtonAttributes &
		HTMLAnchorAttributes;

	let {
		size = 'sm',
		color = 'primary',
		isDisabled = false,
		isLoading = false,
		iconLeading,
		iconTrailing,
		noTextPadding = false,
		showTextWhileLoading = false,
		href,
		children,
		class: className,
		type,
		disabled: _disabled,
		...rest
	}: Props = $props();

	let isIcon = $derived(Boolean((iconLeading || iconTrailing) && !children));
	let isLinkType = $derived(linkColors.includes(color));
	let resolvedNoTextPadding = $derived(isLinkType || noTextPadding);
	let rootClass = $derived(
		cx(
			styles.common.root,
			styles.sizes[size].root,
			styles.colors[color].root,
			isLinkType && styles.sizes[size].linkRoot,
			(isLoading || (href && (isDisabled || isLoading))) && 'pointer-events-none',
			isLoading &&
				(showTextWhileLoading
					? '[&>*:not([data-icon=loading]):not([data-text])]:hidden'
					: '[&>*:not([data-icon=loading])]:invisible'),
			className
		)
	);
</script>

{#snippet content()}
	{#if isLoading}
		<svg
			fill="none"
			data-icon="loading"
			viewBox="0 0 20 20"
			class={cx(
				styles.common.icon,
				!showTextWhileLoading && 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'
			)}
		>
			<circle
				class="stroke-current opacity-30"
				cx="10"
				cy="10"
				r="8"
				fill="none"
				stroke-width="2"
			/>
			<circle
				class="origin-center animate-spin stroke-current"
				cx="10"
				cy="10"
				r="8"
				fill="none"
				stroke-width="2"
				stroke-dasharray="12.5 50"
				stroke-linecap="round"
			/>
		</svg>
	{/if}

	{#if iconLeading}
		{#if isIconComponent(iconLeading)}
			{@const Icon = iconLeading}
			<Icon data-icon="leading" class={styles.common.icon} />
		{:else}
			{@render iconLeading()}
		{/if}
	{/if}

	{#if children}
		<span data-text class={cx('transition-inherit-all', !resolvedNoTextPadding && 'px-0.5')}>
			{@render children()}
		</span>
	{/if}

	{#if iconTrailing}
		{#if isIconComponent(iconTrailing)}
			{@const Icon = iconTrailing}
			<Icon data-icon="trailing" class={styles.common.icon} />
		{:else}
			{@render iconTrailing()}
		{/if}
	{/if}
{/snippet}

{#if href}
	<a
		{...rest}
		class={rootClass}
		href={isDisabled ? undefined : href}
		aria-disabled={isDisabled ? true : undefined}
		data-loading={isLoading ? true : undefined}
		data-icon-only={isIcon ? true : undefined}
	>
		{@render content()}
	</a>
{:else}
	<button
		{...rest}
		type={type ?? 'button'}
		class={rootClass}
		disabled={isDisabled || isLoading}
		data-loading={isLoading ? true : undefined}
		data-icon-only={isIcon ? true : undefined}
	>
		{@render content()}
	</button>
{/if}
