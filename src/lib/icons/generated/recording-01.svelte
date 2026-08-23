<script lang="ts">
	import type { IconProps } from '$lib/icons/types';
	import Icon from '../icon.svelte';

	let { class: className, 'data-icon': dataIcon }: IconProps = $props();
</script>

<Icon class={className} data-icon={dataIcon}>
	<path d="M3 10v4m4.5-8v12M12 3v18m4.5-15v12m4.5-8v4" />
</Icon>
