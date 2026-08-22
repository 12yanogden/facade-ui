import { sortCx } from '$lib/utils/sort-cx';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type AvatarBadgeSize = AvatarSize | '3xl' | '4xl';
export type AvatarStatus = 'online' | 'offline';
export type AvatarLabelSize = 'sm' | 'md' | 'lg';
export type AvatarProfileSize = 'sm' | 'md' | 'lg';
export type AvatarAddButtonSize = 'xs' | 'sm' | 'md';

export const styles = sortCx({
	xs: { root: 'size-6', rootWithBorder: 'p-px', initials: 'text-xs font-semibold', icon: 'size-4' },
	sm: { root: 'size-8', rootWithBorder: 'p-px', initials: 'text-sm font-semibold', icon: 'size-5' },
	md: {
		root: 'size-10',
		rootWithBorder: 'p-px',
		initials: 'text-md font-semibold',
		icon: 'size-6'
	},
	lg: {
		root: 'size-12',
		rootWithBorder: 'p-[1.5px]',
		initials: 'text-lg font-semibold',
		icon: 'size-7'
	},
	xl: {
		root: 'size-14',
		rootWithBorder: 'p-0.5',
		initials: 'text-xl font-semibold',
		icon: 'size-8'
	},
	'2xl': {
		root: 'size-16',
		rootWithBorder: 'p-0.5',
		initials: 'text-display-xs font-semibold',
		icon: 'size-8'
	}
});

export const labelStyles = sortCx({
	sm: { title: 'text-sm ', subtitle: 'text-xs' },
	md: { title: 'text-sm ', subtitle: 'text-sm' },
	lg: { title: 'text-md ', subtitle: 'text-md' }
});

export const profileStyles = sortCx({
	sm: {
		root: 'size-18 p-0.75',
		rootWithPlaceholder: 'p-1',
		content: 'outline-[0.5px] -outline-offset-[0.5px] before:border',
		icon: 'size-9',
		initials: 'text-display-sm font-semibold',
		badge: 'bottom-0.5 right-0.5'
	},
	md: {
		root: 'size-24 p-1',
		rootWithPlaceholder: 'p-1.25',
		content: 'shadow-xl outline-[0.75px] -outline-offset-[0.75px] before:border-[1.5px]',
		icon: 'size-12',
		initials: 'text-display-md font-semibold',
		badge: 'bottom-1 right-1'
	},
	lg: {
		root: 'size-40 p-1.5',
		rootWithPlaceholder: 'p-1.75',
		content: 'shadow-2xl outline-[0.75px] -outline-offset-[0.75px] before:border-[1.5px]',
		icon: 'size-20',
		initials: 'text-display-xl font-semibold',
		badge: 'bottom-2 right-2'
	}
});

export const profileTickSizeMap = {
	sm: '2xl',
	md: '3xl',
	lg: '4xl'
} as const;

export const verifiedTickSizes = sortCx({
	xs: 'size-2.5',
	sm: 'size-3',
	md: 'size-3.5',
	lg: 'size-4',
	xl: 'size-4.5',
	'2xl': 'size-5',
	'3xl': 'size-6',
	'4xl': 'size-8'
});

export const onlineIndicatorSizes = sortCx({
	xs: 'size-1.5',
	sm: 'size-2',
	md: 'size-2.5',
	lg: 'size-3',
	xl: 'size-3.5',
	'2xl': 'size-4',
	'3xl': 'size-4.5',
	'4xl': 'size-5'
});

export const companyIconSizes = sortCx({
	xs: 'size-2',
	sm: 'size-3',
	md: 'size-3.5',
	lg: 'size-4',
	xl: 'size-4.5',
	'2xl': 'size-5 ring-[1.67px]'
});

export const addButtonSizes = sortCx({
	xs: { root: 'size-6', icon: 'size-4' },
	sm: { root: 'size-8', icon: 'size-4' },
	md: { root: 'size-10', icon: 'size-5' }
});
