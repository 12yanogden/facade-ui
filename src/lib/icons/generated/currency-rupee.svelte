<script lang="ts">
	import type { IconProps } from '$lib/icons/types';
	import Icon from '../icon.svelte';

	let { class: className, 'data-icon': dataIcon }: IconProps = $props();
</script>

<Icon class={className} data-icon={dataIcon}>
	<path d="M6 3h12M6 8h12m-3.5 13L6 13h3c6.667 0 6.667-10 0-10" />
</Icon>
