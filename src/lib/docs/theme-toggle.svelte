<script lang="ts">
	import { theme } from '$lib/theme/theme.svelte';
</script>

<button
	type="button"
	class="inline-flex size-9 items-center justify-center rounded-lg text-secondary ring-1 ring-primary hover:bg-primary_hover"
	onclick={() => theme.toggle()}
	aria-label={theme.dark ? 'Switch to light mode' : 'Switch to dark mode'}
>
	{#if theme.dark}
		<svg class="size-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
			<path
				d="M10 3.5v1.2M10 15.3v1.2M4.93 4.93l.85.85M14.22 14.22l.85.85M3.5 10h1.2M15.3 10h1.2M4.93 15.07l.85-.85M14.22 5.78l.85-.85M13.2 10a3.2 3.2 0 1 1-6.4 0 3.2 3.2 0 0 1 6.4 0Z"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linecap="round"
			/>
		</svg>
	{:else}
		<svg class="size-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
			<path
				d="M12.6 3.7A6.3 6.3 0 1 1 6.1 14.3 5.1 5.1 0 0 0 12.6 3.7Z"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linejoin="round"
			/>
		</svg>
	{/if}
</button>
