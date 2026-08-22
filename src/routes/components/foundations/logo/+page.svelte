<script lang="ts">
	import { UntitledLogo, UntitledLogoMinimal } from '$lib/components/foundations/logo';
	import Preview from '$lib/docs/preview.svelte';
</script>

<svelte:head>
	<title>Logo — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Logo</h1>
	<p class="mt-4 text-tertiary">Untitled UI wordmark and minimal mark.</p>

	<div class="mt-10 flex flex-col gap-4">
		<Preview title="Wordmark and mark">
			<UntitledLogo />
			<UntitledLogoMinimal />
		</Preview>
		<Preview title="Wordmark and mark" dark={true}>
			<UntitledLogo />
			<UntitledLogoMinimal />
		</Preview>
	</div>
</div>
