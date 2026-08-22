import { sortCx } from '$lib/utils/sort-cx';

export type InputSize = 'sm' | 'md' | 'lg';

/**
 * Untitled UI input class strings (MIT).
 * Ported from untitleduico/react `components/base/input/input.tsx`.
 */
export const styles = sortCx({
	common: {
		wrapper: [
			'group/input relative flex w-full flex-row place-content-center place-items-center rounded-lg bg-primary shadow-xs ring-1 ring-primary transition-shadow duration-100 ease-linear ring-inset',
			'group-disabled:cursor-not-allowed group-disabled:opacity-50',
			'group-invalid:ring-error_subtle',
			'group-invalid:focus-within:ring-2 group-invalid:focus-within:ring-error'
		].join(' '),
		input:
			'm-0 w-full bg-transparent text-primary ring-0 outline-hidden placeholder:text-placeholder autofill:rounded-lg autofill:text-primary disabled:cursor-not-allowed',
		iconLeading: 'pointer-events-none absolute text-fg-quaternary',
		tooltip:
			'absolute cursor-pointer text-fg-quaternary transition duration-100 ease-linear group-invalid/input:hidden hover:text-fg-quaternary_hover focus:text-fg-quaternary_hover',
		invalidIcon:
			'pointer-events-none absolute hidden size-4 stroke-[2.25px] text-fg-error-secondary group-invalid/input:block',
		passwordButton:
			'absolute flex cursor-pointer items-center justify-center text-fg-quaternary transition duration-100 ease-linear hover:text-fg-quaternary_hover focus:text-fg-quaternary_hover focus:outline-hidden',
		shortcutWrap:
			'pointer-events-none absolute inset-y-0.5 right-0.5 z-10 hidden items-center rounded-r-[inherit] bg-linear-to-r from-transparent to-bg-primary to-40% pl-8 md:flex',
		shortcutKey:
			'pointer-events-none rounded px-1 py-px text-xs font-medium text-quaternary ring-1 ring-secondary select-none ring-inset'
	},
	sizes: {
		sm: {
			root: 'px-3 py-2 text-sm',
			leading: 'pl-9',
			trailing: 'pr-9',
			iconLeading: 'left-3 size-4 stroke-[2.25px]',
			iconTrailing: 'right-3',
			shortcut: 'pr-1.5'
		},
		md: {
			root: 'px-3 py-2 text-md',
			leading: 'pl-10',
			trailing: 'pr-9',
			iconLeading: 'left-3 size-5',
			iconTrailing: 'right-3',
			shortcut: 'pr-2'
		},
		lg: {
			root: 'px-3.5 py-2.5 text-md',
			leading: 'pl-10.5',
			trailing: 'pr-9.5',
			iconLeading: 'left-3.5 size-5',
			iconTrailing: 'right-3.5',
			shortcut: 'pr-2.5'
		}
	}
});
