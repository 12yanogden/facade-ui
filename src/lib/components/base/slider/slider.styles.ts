import { sortCx } from '$lib/utils/sort-cx';

export type SliderLabelPosition = 'default' | 'bottom' | 'top-floating';

/**
 * Untitled UI slider label class strings (MIT).
 * Ported from untitleduico/react `components/base/slider/slider.tsx`.
 */
export const styles = sortCx({
	default: 'hidden',
	bottom:
		'absolute top-2 left-1/2 -translate-x-1/2 translate-y-full text-md font-medium text-primary',
	'top-floating':
		'absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full rounded-lg bg-primary px-2 py-1.5 text-xs font-semibold text-secondary shadow-lg ring-1 ring-secondary_alt'
});

export const trackStyles = {
	root: 'relative h-6 w-full',
	rail: 'absolute top-1/2 h-2 w-full -translate-y-1/2 rounded-full bg-quaternary',
	fill: 'absolute top-1/2 h-2 w-full -translate-y-1/2 rounded-full bg-brand-solid',
	thumb:
		'box-border size-6 cursor-grab rounded-full bg-slider-handle-bg shadow-md ring-2 ring-slider-handle-border ring-inset'
};
