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
	if (group.includes(' ')) return group;
	return group.charAt(0).toUpperCase() + group.slice(1);
}

/**
 * Static getting-started links. Icons may be owned by another package; the href
 * stays `/docs/icons` so the nav item is ready when that page lands.
 */
export const gettingStartedNav: NavItem[] = [
	{ href: '/docs/install', label: 'Install', group: 'Getting started' },
	{ href: '/docs/theming', label: 'Theming', group: 'Getting started' },
	{ href: '/docs/dark-mode', label: 'Dark mode', group: 'Getting started' },
	{ href: '/docs/icons', label: 'Icons', group: 'Getting started' }
];

/**
 * Docs nav is generated from component routes so parallel agents never edit a shared array.
 * Add a page at `src/routes/components/<name>/+page.svelte` (or `foundations/<name>`) and it appears.
 */
export function discoverComponentNav(): NavItem[] {
	const pages = import.meta.glob('/src/routes/components/**/+page.svelte');

	return Object.keys(pages)
		.map((path) => {
			const rel = path.replace('/src/routes/components/', '').replace('/+page.svelte', '');
			const parts = rel.split('/').filter(Boolean);
			const name = parts.at(-1) ?? rel;
			const group = parts.length > 1 ? parts[0] : 'base';

			return {
				href: `/components/${rel}`,
				label: titleCase(name),
				group
			};
		})
		.sort((a, b) => a.href.localeCompare(b.href));
}

export function discoverDocsNav(): NavItem[] {
	return [...gettingStartedNav, ...discoverComponentNav()];
}

export function groupNav(items: NavItem[]): { group: string; items: NavItem[] }[] {
	const groups = new Map<string, NavItem[]>();

	for (const item of items) {
		const list = groups.get(item.group) ?? [];
		list.push(item);
		groups.set(item.group, list);
	}

	const order = ['Getting started', 'foundations', 'base', 'docs'];
	return [...groups.entries()]
		.sort(([a], [b]) => {
			const ai = order.indexOf(a);
			const bi = order.indexOf(b);
			return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi) || a.localeCompare(b);
		})
		.map(([group, grouped]) => ({ group, items: grouped }));
}
