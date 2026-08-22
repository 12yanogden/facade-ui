<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLFormAttributes } from 'svelte/elements';

	let { children, ...rest }: HTMLFormAttributes & { children?: Snippet } = $props();
</script>

<form {...rest}>
	{@render children?.()}
</form>
