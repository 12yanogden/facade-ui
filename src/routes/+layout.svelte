<script lang="ts">
	import '$lib/styles/globals.css';
	import favicon from '$lib/assets/favicon.svg';
	import ThemeToggle from '$lib/docs/theme-toggle.svelte';
	import { discoverComponentNav, groupNav } from '$lib/docs/nav';
	import { theme } from '$lib/theme/theme.svelte';
	import { page } from '$app/state';
	import { cx } from '$lib/utils/cx';

	let { children } = $props();

	const navGroups = groupNav(discoverComponentNav());

	const headerLinks = [
		{ href: '/', label: 'Home' },
		{ href: '/docs/install', label: 'Install' },
		{ href: '/docs/theming', label: 'Theming' },
		{ href: '/docs/dark-mode', label: 'Dark mode' }
	] as const;

	function isActive(href: string) {
		return page.url.pathname === href;
	}

	function capitalize(value: string) {
		return value.charAt(0).toUpperCase() + value.slice(1);
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="min-h-screen bg-primary text-primary" data-theme={theme.dark ? 'dark' : 'light'}>
	<header class="flex items-center justify-between border-b border-secondary px-6 py-4">
		<a href="/" class="text-lg font-semibold text-primary">Facade UI</a>
		<nav class="flex items-center gap-6">
			{#each headerLinks as link (link.href)}
				<a
					href={link.href}
					class={cx(
						'text-sm font-semibold',
						isActive(link.href) ? 'text-brand-secondary' : 'text-secondary'
					)}
				>
					{link.label}
				</a>
			{/each}
			<ThemeToggle />
		</nav>
	</header>

	<div class="flex">
		<aside class="w-64 shrink-0 border-r border-secondary px-6 py-8">
			<nav class="flex flex-col gap-6">
				{#each navGroups as { group, items } (group)}
					<div>
						<h2 class="mb-2 text-xs font-semibold text-tertiary">{capitalize(group)}</h2>
						<ul class="flex flex-col gap-1">
							{#each items as item (item.href)}
								<li>
									<a
										href={item.href}
										class={cx(
											'text-sm font-semibold',
											isActive(item.href) ? 'text-brand-secondary' : 'text-secondary'
										)}
									>
										{item.label}
									</a>
								</li>
							{/each}
						</ul>
					</div>
				{/each}
			</nav>
		</aside>

		<main class="min-w-0 flex-1 px-8 py-10">
			{@render children()}
		</main>
	</div>
</div>
