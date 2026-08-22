<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cx } from '$lib/utils/cx';
	import { closeStyles, type TagSize } from './tag.styles';

	let {
		size = 'md',
		class: className,
		type,
		...rest
	}: HTMLButtonAttributes & { size?: TagSize; class?: string } = $props();
</script>

<button
	{...rest}
	type={type ?? 'button'}
	aria-label="Remove this tag"
	class={cx(
		'flex cursor-pointer rounded-[3px] text-fg-quaternary outline-transparent transition duration-100 ease-linear hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed',
		closeStyles[size].root,
		className
	)}
>
	<svg
		viewBox="0 0 12 12"
		fill="none"
		stroke="currentColor"
		stroke-linecap="round"
		stroke-linejoin="round"
		class={cx('transition-inherit-all', closeStyles[size].icon)}
		aria-hidden="true"
	>
		<path d="M9 3 3 9" />
		<path d="M3 3l6 6" />
	</svg>
</button>
