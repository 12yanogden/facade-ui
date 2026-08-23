<script lang="ts">
	import type { IconProps } from '$lib/icons/types';
	import Icon from '../icon.svelte';

	let { class: className, 'data-icon': dataIcon }: IconProps = $props();
</script>

<Icon class={className} data-icon={dataIcon}>
	<path d="M12 12.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
	<path d="M12 22c2-4 8-6.582 8-12a8 8 0 1 0-16 0c0 5.418 6 8 8 12Z" />
</Icon>
