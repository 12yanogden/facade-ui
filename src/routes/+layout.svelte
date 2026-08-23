<script lang="ts">
	import '$lib/styles/globals.css';
	import favicon from '$lib/assets/favicon.svg';
	import ThemeToggle from '$lib/docs/theme-toggle.svelte';
	import DocsSidebar from '$lib/docs/docs-sidebar.svelte';
	import InstallCallout from '$lib/docs/install-callout.svelte';
	import { discoverDocsNav, groupNav } from '$lib/docs/nav';
	import { theme } from '$lib/theme/theme.svelte';
	import { afterNavigate } from '$app/navigation';

	let { children } = $props();

	const navGroups = groupNav(discoverDocsNav());

	let menuOpen = $state(false);

	afterNavigate(() => {
		menuOpen = false;
	});

	function closeMenu() {
		menuOpen = false;
	}

	function toggleMenu() {
		menuOpen = !menuOpen;
	}

	function onWindowKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') closeMenu();
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<svelte:window onkeydown={onWindowKeydown} />

<div
	class="flex h-dvh flex-col overflow-hidden bg-primary text-primary"
	data-theme={theme.dark ? 'dark' : 'light'}
>
	<header
		class="flex shrink-0 items-center justify-between border-b border-secondary px-4 py-3 md:px-6 md:py-4"
	>
		<div class="flex items-center gap-3">
			<button
				type="button"
				class="inline-flex size-9 items-center justify-center rounded-lg text-secondary ring-1 ring-primary md:hidden"
				aria-expanded={menuOpen}
				aria-controls="docs-mobile-nav"
				onclick={toggleMenu}
			>
				<span class="sr-only">{menuOpen ? 'Close navigation' : 'Open navigation'}</span>
				{#if menuOpen}
					<svg class="size-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
						<path
							d="M5 5l10 10M15 5L5 15"
							stroke="currentColor"
							stroke-width="1.75"
							stroke-linecap="round"
						/>
					</svg>
				{:else}
					<svg class="size-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
						<path
							d="M4 6h12M4 10h12M4 14h12"
							stroke="currentColor"
							stroke-width="1.75"
							stroke-linecap="round"
						/>
					</svg>
				{/if}
			</button>
			<a href="/" class="text-lg font-semibold text-primary">Facade UI</a>
		</div>
		<ThemeToggle />
	</header>

	<div class="flex min-h-0 flex-1">
		<aside
			class="hidden w-64 shrink-0 overflow-y-auto border-r border-secondary px-6 py-8 md:block"
		>
			<DocsSidebar groups={navGroups} />
		</aside>

		<main class="min-w-0 flex-1 overflow-y-auto px-4 py-8 md:px-8 md:py-10">
			<InstallCallout />
			{@render children()}
		</main>
	</div>
</div>

{#if menuOpen}
	<div
		class="fixed inset-0 z-40 md:hidden"
		id="docs-mobile-nav"
		role="dialog"
		aria-modal="true"
		aria-label="Documentation"
	>
		<button
			type="button"
			class="absolute inset-0 bg-overlay/70"
			aria-label="Close navigation"
			onclick={closeMenu}
		></button>
		<aside
			class="relative h-full w-64 overflow-y-auto border-r border-secondary bg-primary px-6 py-8"
		>
			<DocsSidebar groups={navGroups} onNavigate={closeMenu} />
		</aside>
	</div>
{/if}
