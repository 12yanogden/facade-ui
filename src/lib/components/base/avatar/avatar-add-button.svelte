<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cx } from '$lib/utils/cx';
	import { addButtonSizes, type AvatarAddButtonSize } from './avatar.styles';

	let {
		size,
		title = 'Add user',
		class: className,
		type,
		...rest
	}: HTMLButtonAttributes & {
		size: AvatarAddButtonSize;
		title?: string;
		class?: string;
	} = $props();
</script>

<button
	{...rest}
	type={type ?? 'button'}
	aria-label={title}
	{title}
	class={cx(
		'flex cursor-pointer items-center justify-center rounded-full border border-dashed border-primary bg-primary text-fg-quaternary outline-focus-ring transition duration-100 ease-linear hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50',
		addButtonSizes[size].root,
		className
	)}
>
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		class={cx('text-current transition-inherit-all', addButtonSizes[size].icon)}
		aria-hidden="true"
	>
		<path d="M12 5v14" />
		<path d="M5 12h14" />
	</svg>
</button>
