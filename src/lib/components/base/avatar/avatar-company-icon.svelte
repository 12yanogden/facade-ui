<script lang="ts">
	import { cx } from '$lib/utils/cx';
	import { companyIconSizes, type AvatarSize } from './avatar.styles';

	let { size, src, alt }: { size: AvatarSize; src: string; alt?: string } = $props();
</script>

<img
	{src}
	{alt}
	class={cx(
		'absolute -right-0.5 -bottom-0.5 rounded-full bg-brand-50 object-cover ring-[1.5px] ring-bg-primary',
		companyIconSizes[size]
	)}
/>
