<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cx } from '$lib/utils/cx';
	import { styles, thumbTransition, type ToggleSize } from './toggle.styles';

	let {
		size = 'sm',
		slim = false,
		class: className,
		isHovered = false,
		isFocusVisible = false,
		isSelected = false,
		isDisabled = false,
		thumb
	}: {
		size?: ToggleSize;
		slim?: boolean;
		class?: string;
		isHovered?: boolean;
		isFocusVisible?: boolean;
		isSelected?: boolean;
		isDisabled?: boolean;
		thumb?: Snippet<[{ class: string }]>;
	} = $props();

	let dataState = $derived(isSelected ? 'checked' : 'unchecked');
	let trackClass = $derived(
		cx(
			styles.common.track,
			slim && styles.common.slimTrack,
			slim ? styles.sizes[size].slimTrack : styles.sizes[size].track,
			isSelected && isHovered && 'bg-brand-solid_hover',
			isFocusVisible && 'outline-2 outline-offset-2',
			className
		)
	);
	let thumbClass = $derived(
		cx(
			styles.common.thumb,
			slim && styles.common.slimThumb,
			slim ? styles.sizes[size].slimThumb : styles.sizes[size].thumb,
			slim && isSelected && isHovered && 'border-toggle-slim-border_pressed-hover'
		)
	);
</script>

<div data-state={dataState} data-disabled={isDisabled ? '' : undefined} class={trackClass}>
	{#if thumb}
		{@render thumb({ class: thumbClass })}
	{:else}
		<div data-state={dataState} style:transition={thumbTransition} class={thumbClass}></div>
	{/if}
</div>
