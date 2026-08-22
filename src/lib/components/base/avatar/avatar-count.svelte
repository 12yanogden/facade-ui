<script lang="ts">
	import { cx } from '$lib/utils/cx';

	let { count, class: className }: { count: number; class?: string } = $props();
</script>

<div class={cx('absolute right-0 bottom-0 p-px', className)}>
	<div
		class="flex size-3.5 items-center justify-center rounded-full bg-fg-error-primary text-center text-[10px] leading-[13px] font-bold text-white"
	>
		{count}
	</div>
</div>
