<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { RatingStars } from '$lib/components/foundations/rating-stars';
	import { cx } from '$lib/utils/cx';
	import Wreath from './wreath.svelte';

	let {
		title = 'Best Design Tool',
		subtitle = '2,000+ reviews',
		rating,
		theme = 'dark',
		class: className,
		...rest
	}: HTMLAttributes<HTMLDivElement> & {
		title?: string;
		subtitle?: string;
		rating?: number;
		theme?: 'light' | 'dark';
	} = $props();
</script>

<div {...rest} class={cx('flex items-center -space-x-0.5', className)}>
	<Wreath class={cx('shrink-0', theme === 'light' && 'text-fg-white')} />

	<div class="flex flex-col items-center gap-1">
		<RatingStars {rating} class="gap-0.5" starClassName="size-4" />

		<div class="text-center">
			<p
				class={cx(
					'text-sm font-semibold',
					theme === 'light' ? 'text-primary_on-brand' : 'text-primary'
				)}
			>
				{title}
			</p>
			<p
				class={cx(
					'text-xs font-medium',
					theme === 'light' ? 'text-secondary_on-brand' : 'text-secondary'
				)}
			>
				{subtitle}
			</p>
		</div>
	</div>

	<Wreath class={cx('shrink-0 -scale-x-100', theme === 'light' && 'text-fg-white')} />
</div>
