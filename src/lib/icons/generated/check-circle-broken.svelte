<script lang="ts">
	import type { IconProps } from '$lib/icons/types';
	import Icon from '../icon.svelte';

	let { class: className, 'data-icon': dataIcon }: IconProps = $props();
</script>

<Icon class={className} data-icon={dataIcon}>
	<path d="M22 11.086v.92a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3" />
</Icon>
