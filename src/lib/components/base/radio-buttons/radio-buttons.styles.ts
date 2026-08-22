import { sortCx } from '$lib/utils/sort-cx';

export type RadioSize = 'sm' | 'md';

/**
 * Untitled UI radio button class strings (MIT).
 * Ported from untitleduico/react `components/base/radio-buttons/radio-buttons.tsx`.
 */
export const styles = sortCx({
	common: {
		box: [
			'flex size-4 shrink-0 cursor-pointer appearance-none items-center justify-center rounded-full bg-primary ring-1 ring-primary ring-inset',
			'data-checked:bg-brand-solid data-checked:ring-brand-solid',
			'bits-disabled:cursor-not-allowed bits-disabled:opacity-50 bits-disabled:data-unchecked:bg-tertiary',
			'group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-focus-ring'
		].join(' '),
		dot: 'size-1.5 rounded-full bg-fg-white opacity-0 transition-inherit-all',
		group: 'flex flex-col gap-4'
	},
	sizes: {
		sm: {
			box: '',
			dot: '',
			root: 'gap-2',
			textWrapper: '',
			label: 'text-sm font-medium',
			hint: 'text-sm'
		},
		md: {
			box: 'size-5',
			dot: 'size-2',
			root: 'gap-3',
			textWrapper: 'gap-0.5',
			label: 'text-md font-medium',
			hint: 'text-md'
		}
	}
});
