<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cx } from '$lib/utils/cx';
	import { styles } from './dropdown.styles';

	let {
		class: className,
		children
	}: {
		class?: string;
		children?: Snippet;
	} = $props();
</script>

<div class={cx(styles.common.menu, className)}>
	{@render children?.()}
</div>
