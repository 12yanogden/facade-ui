<script lang="ts">
	import type { IconProps } from '$lib/icons/types';
	import Icon from '../icon.svelte';

	let { class: className, 'data-icon': dataIcon }: IconProps = $props();
</script>

<Icon class={className} data-icon={dataIcon}>
	<path
		d="M8 18h.01M8 21h.01M12 18.5h.01m-.01 3h.01M16 18h.01M16 21h.01M7 15a5 5 0 1 1 .1-9.999 5.502 5.502 0 0 1 10.195 1.004A4.5 4.5 0 1 1 17.5 15H6.999Z"
	/>
</Icon>
