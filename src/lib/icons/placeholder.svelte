<script lang="ts">
	import type { IconProps } from '$lib/icons/types';
	import Icon from './icon.svelte';

	let { class: className, 'data-icon': dataIcon }: IconProps = $props();
</script>

<Icon class={className} data-icon={dataIcon}>
	<circle cx="12" cy="12" r="10" />
	<path d="M8 12h8" />
	<path d="M12 8v8" />
</Icon>
