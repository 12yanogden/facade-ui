<script lang="ts">
	import { page } from '$app/state';
	import { registryNameFromPath } from '$lib/docs/registry-name';

	let { name }: { name?: string } = $props();

	let item = $derived(name ?? registryNameFromPath(page.url.pathname));
	let command = $derived(item ? `npx facade-ui add ${item}` : '');
</script>

{#if item}
	<aside class="mx-auto mb-8 max-w-3xl rounded-xl border border-secondary bg-secondary p-4">
		<p class="text-xs font-semibold text-tertiary">Install</p>
		<pre class="mt-2 overflow-x-auto text-sm text-secondary"><code>{command}</code></pre>
	</aside>
{/if}
