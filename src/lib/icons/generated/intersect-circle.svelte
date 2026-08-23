<script lang="ts">
	import type { IconProps } from '$lib/icons/types';
	import Icon from '../icon.svelte';

	let { class: className, 'data-icon': dataIcon }: IconProps = $props();
</script>

<Icon class={className} data-icon={dataIcon}>
	<path d="M9 16A7 7 0 1 0 9 2a7 7 0 0 0 0 14Z" />
	<path d="M15 22a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" />
</Icon>
