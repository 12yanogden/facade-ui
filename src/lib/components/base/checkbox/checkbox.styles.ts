import { sortCx } from '$lib/utils/sort-cx';

export type CheckboxSize = 'sm' | 'md';

/**
 * Untitled UI checkbox class strings (MIT).
 * Ported from untitleduico/react `components/base/checkbox/checkbox.tsx`.
 */
export const styles = sortCx({
	common: {
		box: [
			'relative flex size-4 shrink-0 cursor-pointer appearance-none items-center justify-center rounded bg-primary ring-1 ring-primary ring-inset',
			'data-checked:bg-brand-solid data-checked:ring-brand-solid',
			'data-indeterminate:bg-brand-solid data-indeterminate:ring-brand-solid',
			'bits-disabled:cursor-not-allowed bits-disabled:opacity-50 bits-disabled:data-unchecked:bg-tertiary',
			'group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-focus-ring'
		].join(' '),
		dash: 'pointer-events-none absolute h-3 w-2.5 text-fg-white opacity-0 transition-inherit-all',
		check: 'pointer-events-none absolute size-3 text-fg-white opacity-0 transition-inherit-all'
	},
	sizes: {
		sm: {
			box: '',
			icon: '',
			root: 'gap-2',
			textWrapper: '',
			label: 'text-sm font-medium',
			hint: 'text-sm'
		},
		md: {
			box: 'size-5 rounded-md',
			icon: 'size-3.5',
			root: 'gap-3',
			textWrapper: 'gap-0.5',
			label: 'text-md font-medium',
			hint: 'text-md'
		}
	}
});
