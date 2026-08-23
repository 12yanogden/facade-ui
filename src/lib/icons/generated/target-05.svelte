<script lang="ts">
	import type { IconProps } from '$lib/icons/types';
	import Icon from '../icon.svelte';

	let { class: className, 'data-icon': dataIcon }: IconProps = $props();
</script>

<Icon class={className} data-icon={dataIcon}>
	<path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z" />
	<path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z" />
	<path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
</Icon>
