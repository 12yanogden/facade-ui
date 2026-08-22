<script lang="ts">
	import { theme } from '$lib/theme/theme.svelte';
</script>

<button
	type="button"
	class="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-secondary ring-1 ring-primary"
	onclick={() => theme.toggle()}
>
	{theme.dark ? 'Light' : 'Dark'}
</button>
