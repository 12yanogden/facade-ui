import { sortCx } from '$lib/utils/sort-cx';

/**
 * Untitled UI dropdown class strings (MIT).
 * Ported from untitleduico/react `components/base/dropdown/dropdown.tsx`.
 */
export const styles = sortCx({
	common: {
		popover:
			'w-62 origin-(--trigger-anchor-point) overflow-auto rounded-lg bg-primary shadow-lg ring-1 ring-secondary_alt will-change-transform duration-150 ease-out animate-in fade-in data-[side=right]:slide-in-from-left-0.5 data-[side=top]:slide-in-from-bottom-0.5 data-[side=bottom]:slide-in-from-top-0.5',
		menu: 'h-min overflow-y-auto py-1 outline-hidden select-none',
		item: 'group block cursor-pointer px-1.5 py-px outline-hidden',
		itemDisabled: 'cursor-not-allowed opacity-50',
		itemInner:
			'relative flex items-center rounded-md px-2.5 py-2 outline-focus-ring transition duration-100 ease-linear group-hover:bg-primary_hover group-data-highlighted:bg-primary_hover group-focus-visible:outline-2 group-focus-visible:-outline-offset-2',
		itemInnerSubmenu: 'pr-1.5',
		label:
			'grow truncate text-sm font-semibold text-secondary group-data-highlighted:text-secondary_hover',
		addon: 'ml-1 shrink-0 pr-1 text-xs font-medium text-quaternary',
		icon: 'mr-2 size-4 shrink-0 stroke-[2.25px] text-fg-quaternary',
		check: 'size-4 shrink-0 stroke-[2.25px] text-fg-brand-primary',
		chevron: 'ml-auto size-4 shrink-0 stroke-[2.25px] text-fg-quaternary',
		separator: 'my-1 h-px w-full bg-border-secondary',
		header: 'px-4 py-2 text-xs font-medium text-tertiary',
		dots: 'cursor-pointer rounded-md text-fg-quaternary outline-focus-ring transition duration-100 ease-linear hover:text-fg-quaternary_hover active:text-fg-quaternary_hover focus-visible:outline-2 focus-visible:outline-offset-2 active:outline-2 active:outline-offset-2'
	}
});
