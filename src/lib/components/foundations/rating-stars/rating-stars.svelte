<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cx } from '$lib/utils/cx';
	import { getStarProgress } from './get-star-progress';
	import StarIcon from './star-icon.svelte';

	let {
		rating = 5,
		stars = 5,
		starClassName,
		class: className,
		...rest
	}: HTMLAttributes<HTMLDivElement> & {
		rating?: number;
		stars?: number;
		starClassName?: string;
	} = $props();
</script>

<div {...rest} class={cx('flex', className)}>
	{#each Array.from({ length: stars }, (_, index) => index) as index (index)}
		<StarIcon progress={getStarProgress(index, rating, stars)} class={starClassName} />
	{/each}
</div>
