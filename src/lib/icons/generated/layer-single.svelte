<script lang="ts">
	import type { IconProps } from '$lib/icons/types';
	import Icon from '../icon.svelte';

	let { class: className, 'data-icon': dataIcon }: IconProps = $props();
</script>

<Icon class={className} data-icon={dataIcon}>
	<path
		d="M12.358 7.179a1.066 1.066 0 0 0-.266-.111.5.5 0 0 0-.184 0 1.066 1.066 0 0 0-.266.111L2 12l9.642 4.821c.131.066.197.099.266.111.06.012.123.012.184 0 .069-.012.135-.045.266-.11L22 12l-9.642-4.82Z"
	/>
</Icon>
