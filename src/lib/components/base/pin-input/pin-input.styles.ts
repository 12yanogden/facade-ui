import { sortCx } from '$lib/utils/sort-cx';

export type PinInputSize = 'xxxs' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg';

/**
 * Untitled UI pin-input class strings (MIT).
 * Ported from untitleduico/react `components/base/input/pin-input.tsx`.
 */
export const styles = sortCx({
	common: {
		root: 'flex h-max flex-col gap-1.5',
		group: 'flex flex-row',
		slot: 'relative flex items-center justify-center rounded-xl bg-primary text-center text-placeholder/40 shadow-xs ring-1 ring-primary transition-[box-shadow,background-color] duration-100 ease-linear ring-inset',
		slotActive: 'ring-2 ring-brand outline-2 outline-offset-2 outline-brand',
		slotFilled: 'text-brand-tertiary_alt ring-2 ring-brand',
		slotDisabled: 'opacity-50',
		slotInvalid: 'text-error-primary ring-error_subtle',
		caret: 'pointer-events-none h-[1em] w-0.5 animate-caret-blink bg-fg-brand-primary',
		separator: 'text-center text-display-xl font-medium text-utility-neutral-300'
	},
	sizes: {
		xxxs: {
			group: 'h-9 gap-1.5',
			slot: 'size-9 rounded-lg px-3 py-2 text-sm font-medium text-placeholder/50',
			caret: 'text-sm font-medium'
		},
		xxs: {
			group: 'h-10 gap-2',
			slot: 'size-10 rounded-lg px-3 py-2 text-md font-medium text-placeholder/50',
			caret: 'text-md font-medium'
		},
		xs: {
			group: 'h-11 gap-2',
			slot: 'size-11 rounded-lg px-3.5 py-2.5 text-md font-medium text-placeholder/50',
			caret: 'text-md font-medium'
		},
		sm: {
			group: 'h-16.5 gap-2',
			slot: 'size-16 px-2 py-0.5 text-display-lg font-medium',
			caret: 'text-display-lg font-medium'
		},
		md: {
			group: 'h-20.5 gap-3',
			slot: 'size-20 px-2 py-2.5 text-display-lg font-medium',
			caret: 'text-display-lg font-medium'
		},
		lg: {
			group: 'h-24.5 gap-3',
			slot: 'size-24 px-2 py-3 text-display-xl font-medium',
			caret: 'text-display-xl font-medium'
		}
	}
});
