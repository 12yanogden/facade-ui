/**
 * Identity helper so style objects stay IntelliSense-friendly.
 * Ported from Untitled UI React `utils/cx.ts` (MIT).
 */
export function sortCx<
	T extends Record<string, string | number | Record<string, string | number | Record<string, string | number>>>
>(classes: T): T {
	return classes;
}
