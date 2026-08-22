import { sortCx } from '$lib/utils/sort-cx';

/**
 * Untitled UI button-group class strings (MIT).
 * Ported from untitleduico/react `components/base/button-group/button-group.tsx`.
 * `selected:` is kept from source; `aria-pressed:` is the local equivalent until
 * a platform `selected` / `group-selected` variant exists.
 */
export const styles = sortCx({
	common: {
		root: [
			'group/button-group inline-flex h-max cursor-pointer items-center bg-primary font-semibold whitespace-nowrap text-secondary shadow-skeuomorphic ring-1 ring-primary outline-brand transition duration-100 ease-linear ring-inset',
			'hover:bg-primary_hover hover:text-secondary_hover focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2',
			'disabled:cursor-not-allowed disabled:text-secondary/50 disabled:*:opacity-50',
			'selected:bg-primary_hover selected:text-secondary_hover',
			'aria-pressed:bg-primary_hover aria-pressed:text-secondary_hover'
		].join(' '),
		icon: 'pointer-events-none text-fg-quaternary transition-[inherit] group-hover/button-group:text-fg-quaternary_hover group-selected/button-group:text-fg-quaternary_hover group-aria-pressed/button-group:text-fg-quaternary_hover'
	},

	sizes: {
		sm: {
			root: 'gap-1.5 px-3.5 py-2 text-sm not-last:pr-[calc(calc(var(--spacing)*3.5)+1px)] first:rounded-l-lg last:rounded-r-lg data-icon-leading:pl-3 data-icon-only:px-2.5',
			icon: 'size-5'
		},
		md: {
			root: 'gap-1.5 px-4 py-2.5 text-sm not-last:pr-[calc(calc(var(--spacing)*4)+1px)] first:rounded-l-lg last:rounded-r-lg data-icon-leading:pl-3.5 data-icon-only:px-3',
			icon: 'size-5'
		},
		lg: {
			root: 'gap-2 px-4.5 py-2.5 text-md not-last:pr-[calc(calc(var(--spacing)*4.5)+1px)] first:rounded-l-lg last:rounded-r-lg data-icon-leading:pl-4 data-icon-only:px-3.5',
			icon: 'size-5'
		}
	}
});

export type ButtonGroupSize = keyof typeof styles.sizes;
