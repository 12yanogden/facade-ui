import { sortCx } from '$lib/utils/sort-cx';

export type TagSize = 'sm' | 'md' | 'lg';
export type TagSelectionMode = 'none' | 'single' | 'multiple';

export const styles = sortCx({
	sm: {
		root: {
			base: 'px-2 py-0.75 text-xs font-medium',
			withCheckbox: 'pl-1.25',
			withAvatar: 'pl-1',
			withDot: 'pl-1.5',
			withCount: 'pr-1',
			withClose: 'pr-1'
		},
		content: 'gap-1',
		count: 'px-1 text-xs font-medium'
	},
	md: {
		root: {
			base: 'px-2.25 py-0.5 text-sm font-medium',
			withCheckbox: 'pl-1',
			withAvatar: 'pl-1.25',
			withDot: 'pl-1.75',
			withCount: 'pr-0.75',
			withClose: 'pr-1'
		},
		content: 'gap-1.25',
		count: 'px-1.25 text-xs font-medium'
	},
	lg: {
		root: {
			base: 'px-2.5 py-1 text-sm font-medium',
			withCheckbox: 'pl-1.25',
			withAvatar: 'pl-1.75',
			withDot: 'pl-2.25',
			withCount: 'pr-1',
			withClose: 'pr-1'
		},
		content: 'gap-1.5',
		count: 'px-1.5 text-sm font-medium'
	}
});

export const closeStyles = sortCx({
	sm: { root: 'p-0.5', icon: 'size-2.5 stroke-[3.6px]' },
	md: { root: 'p-0.5', icon: 'size-3 stroke-[2.86px]' },
	lg: { root: 'p-0.75', icon: 'size-3.5 stroke-3' }
});
