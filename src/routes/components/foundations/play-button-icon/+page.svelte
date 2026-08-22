<script lang="ts">
	import { PlayButtonIcon } from '$lib/components/foundations/play-button-icon';
	import Preview from '$lib/docs/preview.svelte';
</script>

<svelte:head>
	<title>Play button icon — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Play button icon</h1>
	<p class="mt-4 text-tertiary">Rounded play/pause control with blurred background.</p>

	<div class="mt-10 flex flex-col gap-4">
		<Preview title="Play and pause">
			<div class="flex items-center gap-4 rounded-xl bg-secondary-solid p-6">
				<PlayButtonIcon />
				<PlayButtonIcon isPlaying />
			</div>
		</Preview>
		<Preview title="Play and pause" dark={true}>
			<div class="flex items-center gap-4 rounded-xl bg-secondary-solid p-6">
				<PlayButtonIcon />
				<PlayButtonIcon isPlaying />
			</div>
		</Preview>
	</div>
</div>
