<script lang="ts">
	import type { IconProps } from '$lib/icons/types';
	import Icon from './icon.svelte';

	let { class: className, 'data-icon': dataIcon }: IconProps = $props();
</script>

<Icon class={className} data-icon={dataIcon}>
	<circle cx="12" cy="12" r="10" />
	<path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
	<path d="M12 17h.01" />
</Icon>
