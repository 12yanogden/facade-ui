<script lang="ts">
	import { page } from '$app/state';
	import { cx } from '$lib/utils/cx';
	import { formatNavGroup, type NavItem } from '$lib/docs/nav';

	let {
		groups,
		onNavigate
	}: {
		groups: { group: string; items: NavItem[] }[];
		onNavigate?: () => void;
	} = $props();

	function isActive(href: string) {
		return page.url.pathname === href;
	}
</script>

<nav class="flex flex-col gap-8">
	{#each groups as { group, items } (group)}
		<div>
			<h2 class="mb-2 text-xs font-semibold tracking-wide text-tertiary uppercase">
				{formatNavGroup(group)}
			</h2>
			<ul class="flex flex-col gap-0.5">
				{#each items as item (item.href)}
					<li>
						<a
							href={item.href}
							class={cx(
								'block rounded-md px-2 py-1.5 text-sm font-semibold',
								isActive(item.href)
									? 'bg-primary_hover text-brand-secondary'
									: 'text-secondary hover:bg-primary_hover'
							)}
							onclick={() => onNavigate?.()}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</div>
	{/each}
</nav>
