import {
	catalogItems,
	groupLabels,
	groupOrder,
	type CatalogGroupId,
	type CatalogItem
} from './catalog';

export type NavItem = {
	href: string;
	label: string;
	group: string;
};

function titleCase(slug: string): string {
	return slug
		.split('-')
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join(' ');
}

export function formatNavGroup(group: string): string {
	if (group in groupLabels) return groupLabels[group as CatalogGroupId];
	if (group.includes(' ')) return group;
	return group.charAt(0).toUpperCase() + group.slice(1);
}

/**
 * Static getting-started links from the catalog overlay.
 */
export const gettingStartedNav: NavItem[] = documentationNavItems();

function documentationNavItems(): NavItem[] {
	return catalogItems
		.filter((item) => item.group === 'documentation')
		.map(toNavItem);
}

function toNavItem(item: CatalogItem): NavItem {
	return { href: item.href, label: item.label, group: item.group };
}

/**
 * Docs nav is generated from component routes so parallel agents never edit a shared array.
 * Add a page at `src/routes/components/<name>/+page.svelte` (or `foundations/<name>`) and it appears.
 * Labels, groups, and order come from `catalog.ts`.
 */
export function discoverComponentNav(): NavItem[] {
	const pages = import.meta.glob('/src/routes/components/**/+page.svelte');

	return Object.keys(pages)
		.map((path) => {
			const rel = path.replace('/src/routes/components/', '').replace('/+page.svelte', '');
			const parts = rel.split('/').filter(Boolean);
			const name = parts.at(-1) ?? rel;
			const href = `/components/${rel}`;
			const overlay = catalogItems.find((item) => item.href === href);

			if (overlay) return toNavItem(overlay);

			const group = parts.length > 1 ? 'foundations' : 'base';
			return {
				href,
				label: titleCase(name),
				group
			};
		})
		.sort((a, b) => a.href.localeCompare(b.href));
}

/**
 * Merge glob-discovered pages with the static catalog overlay.
 * Catalog supplies order + Untitled labels; undiscovered catalog stubs still appear
 * when `showWithoutPage` is set; leftover discovered pages append after their group.
 */
export function overlayNav(discovered: NavItem[]): NavItem[] {
	const byHref = new Map(discovered.map((item) => [item.href, item]));
	const result: NavItem[] = [];
	const seen = new Set<string>();

	for (const item of catalogItems) {
		const found = byHref.get(item.href);
		if (found || item.showWithoutPage) {
			result.push(toNavItem(item));
			seen.add(item.href);
		}
	}

	for (const item of discovered) {
		if (!seen.has(item.href)) {
			result.push(item);
			seen.add(item.href);
		}
	}

	return result;
}

export function discoverDocsNav(): NavItem[] {
	return overlayNav([...gettingStartedNav, ...discoverComponentNav()]);
}

export function groupNav(items: NavItem[]): { group: string; items: NavItem[] }[] {
	const groups = new Map<string, NavItem[]>();

	for (const item of items) {
		const list = groups.get(item.group) ?? [];
		list.push(item);
		groups.set(item.group, list);
	}

	return [...groups.entries()]
		.sort(([a], [b]) => {
			const ai = groupOrder.indexOf(a as CatalogGroupId);
			const bi = groupOrder.indexOf(b as CatalogGroupId);
			return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi) || a.localeCompare(b);
		})
		.map(([group, grouped]) => ({ group, items: grouped }));
}
