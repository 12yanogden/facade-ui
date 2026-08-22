import { sortCx } from '$lib/utils/sort-cx';

/**
 * Untitled UI tooltip class strings (MIT).
 * Ported from untitleduico/react `components/base/tooltip/tooltip.tsx`.
 */
export const styles = sortCx({
	common: {
		content:
			'z-50 flex max-w-xs origin-(--trigger-anchor-point) flex-col items-start gap-1 rounded-lg bg-primary-solid px-3 shadow-lg will-change-transform',
		title: 'text-xs font-semibold text-white',
		description: 'text-xs font-medium text-tooltip-supporting-text',
		trigger: 'h-max w-max outline-hidden',
		enter:
			'ease-out animate-in fade-in zoom-in-95 data-[side=left]:slide-in-from-right-0.5 data-[side=right]:slide-in-from-left-0.5 data-[side=top]:slide-in-from-bottom-0.5 data-[side=bottom]:slide-in-from-top-0.5',
		arrow: 'size-2.5 fill-bg-primary-solid'
	}
});
