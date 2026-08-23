<script lang="ts">
	import {
		ButtonUtility,
		CloseButton,
		type ButtonUtilitySize,
		type CloseButtonSize
	} from '$lib/components/base/button-utility';
	import Preview from '$lib/docs/preview.svelte';
	import { Mail01 } from '$lib/icons';

	const utilitySizes: ButtonUtilitySize[] = ['xs', 'sm'];
	const closeSizes: CloseButtonSize[] = ['xs', 'sm', 'md', 'lg'];

	let closeLight = $state(true);
	let closeDark = $state(true);
	let closeDarkThemeLight = $state(true);
	let closeDarkThemeDark = $state(true);
</script>

<svelte:head>
	<title>Button utility — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Button utility</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI icon-only utility button and close-X. Sizes
		<code class="text-secondary">xs</code>
		and
		<code class="text-secondary">sm</code>, colors
		<code class="text-secondary">secondary</code>
		and
		<code class="text-secondary">tertiary</code>, optional tooltip. Close button adds
		<code class="text-secondary">md</code>
		/
		<code class="text-secondary">lg</code>
		and a
		<code class="text-secondary">theme="dark"</code>
		overlay variant.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Secondary</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Secondary">
			<ButtonUtility size="xs" icon={Mail01} tooltip="Send email" />
			<ButtonUtility icon={Mail01} tooltip="Send email" />
		</Preview>
		<Preview title="Secondary" dark={true}>
			<ButtonUtility size="xs" icon={Mail01} tooltip="Send email" />
			<ButtonUtility icon={Mail01} tooltip="Send email" />
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Tertiary</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Tertiary">
			<ButtonUtility color="tertiary" size="xs" icon={Mail01} tooltip="Send email" />
			<ButtonUtility color="tertiary" icon={Mail01} tooltip="Send email" />
		</Preview>
		<Preview title="Tertiary" dark={true}>
			<ButtonUtility color="tertiary" size="xs" icon={Mail01} tooltip="Send email" />
			<ButtonUtility color="tertiary" icon={Mail01} tooltip="Send email" />
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sizes</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Sizes">
			{#each utilitySizes as size (size)}
				<ButtonUtility {size} icon={Mail01} tooltip={size} />
			{/each}
		</Preview>
		<Preview title="Sizes" dark={true}>
			{#each utilitySizes as size (size)}
				<ButtonUtility {size} icon={Mail01} tooltip={size} />
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Disabled</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Disabled">
			<ButtonUtility isDisabled icon={Mail01} tooltip="Send email" />
			<ButtonUtility isDisabled color="tertiary" icon={Mail01} tooltip="Send email" />
		</Preview>
		<Preview title="Disabled" dark={true}>
			<ButtonUtility isDisabled icon={Mail01} tooltip="Send email" />
			<ButtonUtility isDisabled color="tertiary" icon={Mail01} tooltip="Send email" />
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Close X</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Close X">
			{#each closeSizes as size (size)}
				<CloseButton {size} />
			{/each}
			{#if closeLight}
				<div class="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2">
					<span class="text-sm text-secondary">Dismissible</span>
					<CloseButton
						size="xs"
						onclick={() => {
							closeLight = false;
						}}
					/>
				</div>
			{/if}
		</Preview>
		<Preview title="Close X" dark={true}>
			{#each closeSizes as size (size)}
				<CloseButton {size} />
			{/each}
			{#if closeDark}
				<div class="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2">
					<span class="text-sm text-secondary">Dismissible</span>
					<CloseButton
						size="xs"
						onclick={() => {
							closeDark = false;
						}}
					/>
				</div>
			{/if}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Close X dark</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Close X dark">
			<div class="flex flex-wrap items-center gap-3 rounded-xl bg-brand-solid p-6">
				{#each closeSizes as size (size)}
					<CloseButton theme="dark" {size} />
				{/each}
				{#if closeDarkThemeLight}
					<CloseButton
						theme="dark"
						size="xs"
						onclick={() => {
							closeDarkThemeLight = false;
						}}
					/>
				{/if}
			</div>
		</Preview>
		<Preview title="Close X dark" dark={true}>
			<div class="flex flex-wrap items-center gap-3 rounded-xl bg-brand-solid p-6">
				{#each closeSizes as size (size)}
					<CloseButton theme="dark" {size} />
				{/each}
				{#if closeDarkThemeDark}
					<CloseButton
						theme="dark"
						size="xs"
						onclick={() => {
							closeDarkThemeDark = false;
						}}
					/>
				{/if}
			</div>
		</Preview>
	</div>
</div>
