import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge, type ClassNameValue } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
	extend: {
		theme: {
			text: ['display-xs', 'display-sm', 'display-md', 'display-lg', 'display-xl', 'display-2xl']
		}
	}
});

/**
 * Merge Tailwind classes, including Untitled UI display type-scale utilities.
 * Ported from Untitled UI React `utils/cx.ts` (MIT), plus `clsx` so Svelte `class` props type-check.
 */
export function cx(...inputs: ClassValue[]): string {
	return twMerge(clsx(inputs) as ClassNameValue);
}
