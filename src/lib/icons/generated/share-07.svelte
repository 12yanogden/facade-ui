<script lang="ts">
	import type { IconProps } from '$lib/icons/types';
	import Icon from '../icon.svelte';

	let { class: className, 'data-icon': dataIcon }: IconProps = $props();
</script>

<Icon class={className} data-icon={dataIcon}>
	<path
		d="m8.59 13.51 6.83 3.98m-.01-10.98-6.82 3.98M21 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM9 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
	/>
</Icon>
