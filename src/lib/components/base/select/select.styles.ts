import { sortCx } from '$lib/utils/sort-cx';

export type SelectSize = 'sm' | 'md' | 'lg';

/**
 * Untitled UI select trigger sizes (MIT).
 * Ported from untitleduico/react `components/base/select/select-shared.tsx`.
 */
export const sizes = sortCx({
	sm: {
		root: 'py-2 pl-3 pr-2.5 gap-2 *:data-icon:size-4 *:data-icon:stroke-[2.25px]',
		withIcon: '',
		text: 'text-sm',
		textContainer: 'gap-x-1.5',
		shortcut: 'pr-2.5'
	},
	md: {
		root: 'py-2 px-3 gap-2 *:data-icon:size-5',
		withIcon: '',
		text: 'text-md',
		textContainer: 'gap-x-1.5',
		shortcut: 'pr-2.5'
	},
	lg: {
		root: 'py-2.5 px-3.5 gap-2 *:data-icon:size-5',
		withIcon: '',
		text: 'text-md',
		textContainer: 'gap-x-1.5',
		shortcut: 'pr-3'
	}
});

/**
 * Untitled UI select item sizes (MIT).
 * Ported from untitleduico/react `components/base/select/select-item.tsx`.
 */
export const itemSizes = sortCx({
	sm: {
		root: 'p-2 pr-2.5 gap-2 *:data-icon:size-4 *:data-icon:stroke-[2.25px]',
		text: 'text-sm',
		textContainer: 'gap-x-1.5',
		check: 'size-4 stroke-[2.25px]',
		checkbox: 'sm'
	},
	md: {
		root: 'p-2 pr-2.5 gap-2 *:data-icon:size-5',
		text: 'text-md',
		textContainer: 'gap-x-2',
		check: 'size-5',
		checkbox: 'sm'
	},
	lg: {
		root: 'p-2.5 pl-2 gap-2 *:data-icon:size-5',
		text: 'text-md',
		textContainer: 'gap-x-2',
		check: 'size-5',
		checkbox: 'md'
	}
});

/**
 * Untitled UI multi-select search field sizes (MIT).
 * Ported from untitleduico/react `components/base/select/multi-select.tsx`.
 */
export const searchSizes = sortCx({
	sm: {
		wrapper: 'py-1',
		root: 'px-3 py-2 gap-2 *:data-icon:size-4 *:data-icon:stroke-[2.25px]',
		text: 'text-sm'
	},
	md: {
		wrapper: 'py-0.5',
		root: 'px-3 py-2 gap-2 *:data-icon:size-5',
		text: 'text-md'
	},
	lg: {
		wrapper: 'py-0.5',
		root: 'px-3.5 py-2.5 gap-2 *:data-icon:size-5',
		text: 'text-md'
	}
});

export const footerButtonSize = {
	sm: 'xs' as const,
	md: 'sm' as const,
	lg: 'sm' as const
};

export const popoverMaxHeights = sortCx({
	sm: 'max-h-56!',
	md: 'max-h-64!',
	lg: 'max-h-80!'
});

export const multiPopoverMaxHeights = sortCx({
	sm: 'max-h-68',
	md: 'max-h-76',
	lg: 'max-h-92'
});

/**
 * Untitled UI native select sizes (MIT).
 * Ported from untitleduico/react `components/base/select/select-native.tsx`.
 */
export const nativeSizes = sortCx({
	sm: {
		root: 'py-2 pl-3 text-sm',
		icon: 'size-4 right-2.5 stroke-[2.25px]'
	},
	md: {
		root: 'py-2 pl-3 text-md',
		icon: 'size-4 stroke-[2.25px] right-3'
	},
	lg: {
		root: 'py-2.5 px-3.5 text-md',
		icon: 'size-5 right-3'
	}
});

export const styles = sortCx({
	common: {
		root: 'flex flex-col gap-1.5',
		trigger:
			'relative flex w-full cursor-pointer items-center rounded-lg bg-primary shadow-xs ring-1 ring-primary outline-hidden transition duration-100 ease-linear ring-inset',
		triggerOpen: 'ring-2 ring-brand',
		triggerDisabled: 'cursor-not-allowed opacity-50',
		value:
			'flex h-max w-full items-center justify-start truncate text-left align-middle *:data-icon:shrink-0 *:data-icon:text-fg-quaternary',
		placeholder: 'text-placeholder',
		label: 'truncate font-medium text-primary',
		supporting: 'text-tertiary',
		popover:
			'w-(--trigger-width) w-(--bits-floating-anchor-width) origin-(--trigger-anchor-point) overflow-x-hidden overflow-y-auto rounded-lg bg-primary py-1 shadow-lg ring-1 ring-secondary_alt outline-hidden will-change-transform',
		multiPopover:
			'w-(--trigger-width) w-(--bits-floating-anchor-width) origin-(--trigger-anchor-point) overflow-hidden rounded-lg bg-primary shadow-lg ring-1 ring-secondary_alt outline-hidden will-change-transform',
		item: 'w-full py-px outline-hidden',
		itemInner:
			'flex cursor-pointer items-center rounded-md outline-hidden select-none *:data-icon:shrink-0 *:data-icon:text-fg-quaternary',
		itemActive: 'bg-primary_hover',
		itemDisabled: 'cursor-not-allowed opacity-50',
		itemFocus: 'ring-2 ring-focus-ring ring-inset',
		check: 'ml-auto text-fg-brand-primary',
		searchWrap: 'border-b border-secondary',
		searchField: 'flex items-center',
		searchInput:
			'w-full appearance-none bg-transparent text-primary caret-alpha-black/90 outline-hidden placeholder:text-placeholder',
		comboTrigger:
			'relative flex w-full items-center gap-2 rounded-lg bg-primary shadow-xs ring-1 ring-primary outline-hidden transition-shadow duration-100 ease-linear ring-inset *:data-icon:shrink-0 *:data-icon:text-fg-quaternary',
		comboInput:
			'z-10 w-full appearance-none bg-transparent text-transparent caret-alpha-black/90 placeholder:text-placeholder focus:outline-hidden disabled:cursor-not-allowed',
		comboOverlay: 'absolute top-1/2 z-0 inline-flex w-full -translate-y-1/2 truncate',
		comboSupporting: '-ml-0.75 text-tertiary',
		shortcutWrap:
			'absolute inset-y-0.5 right-0.5 z-10 hidden items-center rounded-r-[inherit] bg-linear-to-r from-transparent to-bg-primary to-40% pl-8 md:flex',
		shortcutKey:
			'pointer-events-none rounded px-1 py-px text-xs font-medium text-quaternary ring-1 ring-secondary select-none ring-inset',
		footer: 'flex items-center justify-between border-t border-secondary p-3',
		empty: 'flex flex-col items-center gap-3 px-4 py-4',
		emptyCopy: 'flex flex-col items-center gap-0.5 text-center text-sm',
		native:
			'appearance-none rounded-lg bg-primary font-medium text-primary shadow-xs ring-1 ring-primary outline-hidden transition duration-100 ease-linear ring-inset placeholder:text-fg-quaternary focus-visible:ring-2 focus-visible:ring-brand disabled:cursor-not-allowed disabled:opacity-50',
		nativeIcon: 'pointer-events-none absolute text-fg-quaternary',
		checkbox:
			'relative flex size-4 shrink-0 items-center justify-center rounded bg-primary ring-1 ring-primary ring-inset',
		checkboxSelected: 'bg-brand-solid ring-brand-solid',
		checkboxMd: 'size-5 rounded-md'
	}
});
