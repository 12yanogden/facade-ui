<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import { cx } from '$lib/utils/cx';
	import { styles } from './dropdown.styles';

	let { class: className }: { class?: string } = $props();
</script>

<DropdownMenu.Separator class={cx(styles.common.separator, className)} />
