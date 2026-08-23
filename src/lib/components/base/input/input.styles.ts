import { sortCx } from '$lib/utils/sort-cx';

export type InputSize = 'sm' | 'md' | 'lg';
export type InputNumberOrientation = 'horizontal' | 'vertical';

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

/**
 * Untitled UI number input class strings (MIT).
 * Ported from untitleduico/react `components/base/input/input-number.tsx`.
 */
export const numberStyles = sortCx({
	common: {
		wrapper: [
			'relative flex w-full flex-row items-stretch rounded-lg bg-primary shadow-xs outline-1 -outline-offset-1 outline-primary transition-all duration-100 ease-linear',
			'focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-brand',
			'group-disabled:cursor-not-allowed group-disabled:opacity-50 in-data-input-wrapper:group-disabled:opacity-100'
		].join(' '),
		input: [
			'm-0 w-full bg-transparent text-primary ring-0 outline-hidden placeholder:text-placeholder autofill:rounded-lg autofill:text-primary disabled:cursor-not-allowed',
			'[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none'
		].join(' '),
		verticalRail: 'flex w-7 shrink-0 flex-col border-l border-primary',
		verticalButton: [
			'flex flex-1 cursor-pointer items-center justify-center text-fg-quaternary outline-brand transition duration-100 ease-linear',
			'hover:bg-primary_hover hover:text-fg-quaternary_hover',
			'disabled:cursor-not-allowed disabled:opacity-50'
		].join(' ')
	},
	sizes: {
		sm: { root: 'px-3 py-2 text-sm', rail: '', icon: 'size-3 stroke-3' },
		md: { root: 'px-3 py-2 text-md', rail: '', icon: 'size-3 stroke-3' },
		lg: { root: 'px-3.5 py-2.5 text-md', rail: 'w-7.5', icon: 'size-3.5 stroke-[2.57px]' }
	}
});
