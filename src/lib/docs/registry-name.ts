/**
 * Docs route last-segment → registry item `name` when they differ.
 *
 * Hyphenated slugs already match (`radio-buttons` → `radio-buttons`).
 * Foundations routes drop the `foundations/` prefix by using the last segment
 * (`/components/foundations/featured-icon` → `featured-icon`).
 * Add an override here only when a route slug is not the registry name.
 */
export const SLUG_TO_REGISTRY: Record<string, string> = {
	'badge-groups': 'badges',
	'app-store-buttons': 'app-store-buttons'
};

const registryFiles = import.meta.glob('/registry/items/*.json');

function knownRegistryNames(): Set<string> {
	return new Set(
		Object.keys(registryFiles).map((path) => {
			const file = path.split('/').pop() ?? '';
			return file.replace(/\.json$/, '');
		})
	);
}

/** Last segment of a `/components/...` path, or null for `/` and `/docs/*`. */
export function componentSlugFromPath(pathname: string): string | null {
	const clean = pathname.replace(/\/+$/, '') || '/';
	if (clean === '/' || clean.startsWith('/docs')) return null;
	if (!clean.startsWith('/components/')) return null;

	const slug = clean.split('/').filter(Boolean).at(-1);
	return slug ?? null;
}

/**
 * Registry item name for a docs pathname, or `null` when the route is not a
 * registry item (home, getting-started docs, unknown slugs).
 */
export function registryNameFromPath(pathname: string): string | null {
	const slug = componentSlugFromPath(pathname);
	if (!slug) return null;

	const name = SLUG_TO_REGISTRY[slug] ?? slug;
	const known = knownRegistryNames();
	if (known.size > 0 && !known.has(name)) return null;
	return name;
}
