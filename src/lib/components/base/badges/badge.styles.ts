import { sortCx } from '$lib/utils/sort-cx';
import type { BadgeColors } from './badge-types';
import { badgeTypes } from './badge-types';

export const filledColors: Record<
	BadgeColors,
	{ root: string; addon: string; addonButton: string }
> = {
	gray: {
		root: 'bg-utility-neutral-50 text-utility-neutral-700 ring-utility-neutral-200',
		addon: 'text-utility-neutral-500',
		addonButton:
			'hover:bg-utility-neutral-100 text-utility-neutral-400 hover:text-utility-neutral-500'
	},
	brand: {
		root: 'bg-utility-brand-50 text-utility-brand-700 ring-utility-brand-200',
		addon: 'text-utility-brand-500',
		addonButton: 'hover:bg-utility-brand-100 text-utility-brand-400 hover:text-utility-brand-500'
	},
	error: {
		root: 'bg-utility-red-50 text-utility-red-700 ring-utility-red-200',
		addon: 'text-utility-red-500',
		addonButton: 'hover:bg-utility-red-100 text-utility-red-400 hover:text-utility-red-500'
	},
	warning: {
		root: 'bg-utility-yellow-50 text-utility-yellow-700 ring-utility-yellow-200',
		addon: 'text-utility-yellow-500',
		addonButton: 'hover:bg-utility-yellow-100 text-utility-yellow-400 hover:text-utility-yellow-500'
	},
	success: {
		root: 'bg-utility-green-50 text-utility-green-700 ring-utility-green-200',
		addon: 'text-utility-green-500',
		addonButton: 'hover:bg-utility-green-100 text-utility-green-400 hover:text-utility-green-500'
	},
	slate: {
		root: 'bg-utility-slate-50 text-utility-slate-700 ring-utility-slate-200',
		addon: 'text-utility-slate-500',
		addonButton: 'hover:bg-utility-slate-100 text-utility-slate-400 hover:text-utility-slate-500'
	},
	sky: {
		root: 'bg-utility-sky-50 text-utility-sky-700 ring-utility-sky-200',
		addon: 'text-utility-sky-500',
		addonButton: 'hover:bg-utility-sky-100 text-utility-sky-400 hover:text-utility-sky-500'
	},
	blue: {
		root: 'bg-utility-blue-50 text-utility-blue-700 ring-utility-blue-200',
		addon: 'text-utility-blue-500',
		addonButton: 'hover:bg-utility-blue-100 text-utility-blue-400 hover:text-utility-blue-500'
	},
	indigo: {
		root: 'bg-utility-indigo-50 text-utility-indigo-700 ring-utility-indigo-200',
		addon: 'text-utility-indigo-500',
		addonButton: 'hover:bg-utility-indigo-100 text-utility-indigo-400 hover:text-utility-indigo-500'
	},
	purple: {
		root: 'bg-utility-purple-50 text-utility-purple-700 ring-utility-purple-200',
		addon: 'text-utility-purple-500',
		addonButton: 'hover:bg-utility-purple-100 text-utility-purple-400 hover:text-utility-purple-500'
	},
	pink: {
		root: 'bg-utility-pink-50 text-utility-pink-700 ring-utility-pink-200',
		addon: 'text-utility-pink-500',
		addonButton: 'hover:bg-utility-pink-100 text-utility-pink-400 hover:text-utility-pink-500'
	},
	orange: {
		root: 'bg-utility-orange-50 text-utility-orange-700 ring-utility-orange-200',
		addon: 'text-utility-orange-500',
		addonButton: 'hover:bg-utility-orange-100 text-utility-orange-400 hover:text-utility-orange-500'
	}
};

const addonOnlyColors = Object.fromEntries(
	Object.entries(filledColors).map(([key, value]) => [key, { root: '', addon: value.addon }])
) as Record<BadgeColors, { root: string; addon: string }>;

export const withPillTypes = {
	[badgeTypes.pillColor]: {
		common: 'size-max flex items-center whitespace-nowrap rounded-full ring-1 ring-inset',
		styles: filledColors
	},
	[badgeTypes.badgeColor]: {
		common: 'size-max flex items-center whitespace-nowrap rounded-md ring-1 ring-inset',
		styles: filledColors
	},
	[badgeTypes.badgeModern]: {
		common: 'size-max flex items-center whitespace-nowrap rounded-md ring-1 ring-inset shadow-xs',
		styles: {
			gray: {
				root: 'bg-primary text-secondary ring-primary',
				addon: 'text-neutral-500',
				addonButton:
					'hover:bg-utility-neutral-100 text-utility-neutral-400 hover:text-utility-neutral-500'
			}
		}
	}
};

export const withBadgeTypes = {
	[badgeTypes.pillColor]: {
		common: 'size-max flex items-center whitespace-nowrap rounded-full ring-1 ring-inset',
		styles: filledColors
	},
	[badgeTypes.badgeColor]: {
		common: 'size-max flex items-center whitespace-nowrap rounded-md ring-1 ring-inset',
		styles: filledColors
	},
	[badgeTypes.badgeModern]: {
		common:
			'size-max flex items-center whitespace-nowrap rounded-md ring-1 ring-inset bg-primary text-secondary ring-primary shadow-xs',
		styles: addonOnlyColors
	}
};

export const pillSizes = {
	sm: 'py-0.5 px-2 text-xs font-medium',
	md: 'py-0.5 px-2.5 text-sm font-medium',
	lg: 'py-1 px-3 text-sm font-medium'
};

export const badgeSizes = {
	sm: 'py-0.5 px-1.5 text-xs font-medium',
	md: 'py-0.5 px-2 text-sm font-medium',
	lg: 'py-1 px-2.5 text-sm font-medium rounded-lg'
};

export const plainSizes = {
	[badgeTypes.pillColor]: pillSizes,
	[badgeTypes.badgeColor]: badgeSizes,
	[badgeTypes.badgeModern]: badgeSizes
};

export const dotPillSizes = {
	sm: 'gap-1 py-0.5 pl-1.5 pr-2 text-xs font-medium',
	md: 'gap-1.5 py-0.5 pl-2 pr-2.5 text-sm font-medium',
	lg: 'gap-1.5 py-1 pl-2.5 pr-3 text-sm font-medium'
};

export const dotBadgeSizes = {
	sm: 'gap-1 py-0.5 px-1.5 text-xs font-medium',
	md: 'gap-1.5 py-0.5 px-2 text-sm font-medium',
	lg: 'gap-1.5 py-1 px-2.5 text-sm font-medium rounded-lg'
};

export const dotSizes = {
	[badgeTypes.pillColor]: dotPillSizes,
	[badgeTypes.badgeColor]: dotBadgeSizes,
	[badgeTypes.badgeModern]: dotBadgeSizes
};

export const iconPillSizes = {
	sm: {
		trailing: 'gap-0.5 py-0.5 pl-2 pr-1.5 text-xs font-medium',
		leading: 'gap-0.5 py-0.5 pr-2 pl-1.5 text-xs font-medium'
	},
	md: {
		trailing: 'gap-1 py-0.5 pl-2.5 pr-2 text-sm font-medium',
		leading: 'gap-1 py-0.5 pr-2.5 pl-2 text-sm font-medium'
	},
	lg: {
		trailing: 'gap-1 py-1 pl-3 pr-2.5 text-sm font-medium',
		leading: 'gap-1 py-1 pr-3 pl-2.5 text-sm font-medium'
	}
};

export const iconBadgeSizes = {
	sm: {
		trailing: 'gap-0.5 py-0.5 pl-2 pr-1.5 text-xs font-medium',
		leading: 'gap-0.5 py-0.5 pr-2 pl-1.5 text-xs font-medium'
	},
	md: {
		trailing: 'gap-1 py-0.5 pl-2 pr-1.5 text-sm font-medium',
		leading: 'gap-1 py-0.5 pr-2 pl-1.5 text-sm font-medium'
	},
	lg: {
		trailing: 'gap-1 py-1 pl-2.5 pr-2 text-sm font-medium rounded-lg',
		leading: 'gap-1 py-1 pr-2.5 pl-2 text-sm font-medium rounded-lg'
	}
};

export const iconSizes = {
	[badgeTypes.pillColor]: iconPillSizes,
	[badgeTypes.badgeColor]: iconBadgeSizes,
	[badgeTypes.badgeModern]: iconBadgeSizes
};

export const flagPillSizes = {
	sm: 'gap-1 py-0.5 pl-0.75 pr-2 text-xs font-medium',
	md: 'gap-1.5 py-0.5 pl-1 pr-2.5 text-sm font-medium',
	lg: 'gap-1.5 py-1 pl-1.5 pr-3 text-sm font-medium'
};

export const flagBadgeSizes = {
	sm: 'gap-1 py-0.5 pl-1 pr-1.5 text-xs font-medium',
	md: 'gap-1.5 py-0.5 pl-1.5 pr-2 text-sm font-medium',
	lg: 'gap-1.5 py-1 pl-2 pr-2.5 text-sm font-medium rounded-lg'
};

export const flagSizes = {
	[badgeTypes.pillColor]: flagPillSizes,
	[badgeTypes.badgeColor]: flagBadgeSizes,
	[badgeTypes.badgeModern]: flagBadgeSizes
};

export const buttonPillSizes = {
	sm: 'gap-0.5 py-0.5 pl-2 pr-0.75 text-xs font-medium',
	md: 'gap-0.5 py-0.5 pl-2.5 pr-1 text-sm font-medium',
	lg: 'gap-0.5 py-1 pl-3 pr-1.5 text-sm font-medium'
};

export const buttonBadgeSizes = {
	sm: 'gap-0.5 py-0.5 pl-1.5 pr-0.75 text-xs font-medium',
	md: 'gap-0.5 py-0.5 pl-2 pr-1 text-sm font-medium',
	lg: 'gap-0.5 py-1 pl-2.5 pr-1.5 text-sm font-medium rounded-lg'
};

export const buttonSizes = {
	[badgeTypes.pillColor]: buttonPillSizes,
	[badgeTypes.badgeColor]: buttonBadgeSizes,
	[badgeTypes.badgeModern]: buttonBadgeSizes
};

export const iconOnlyPillSizes = {
	sm: 'p-1.25',
	md: 'p-1.5',
	lg: 'p-2'
};

export const iconOnlyBadgeSizes = {
	sm: 'p-1.25',
	md: 'p-1.5',
	lg: 'p-2 rounded-lg'
};

export const iconOnlySizes = {
	[badgeTypes.pillColor]: iconOnlyPillSizes,
	[badgeTypes.badgeColor]: iconOnlyBadgeSizes,
	[badgeTypes.badgeModern]: iconOnlyBadgeSizes
};

export const groupBaseClasses = {
	light: {
		root: 'rounded-full ring-1 ring-inset',
		addon: 'rounded-full ring-1 ring-inset'
	},
	modern: {
		root: 'rounded-[10px] bg-primary text-secondary shadow-xs ring-1 ring-inset ring-primary hover:bg-secondary',
		addon: 'flex items-center rounded-md bg-primary shadow-xs ring-1 ring-inset ring-primary',
		icon: 'text-utility-neutral-500'
	}
};

export const groupColorClasses = sortCx({
	light: {
		brand: {
			root: 'bg-utility-brand-50 text-utility-brand-700 ring-utility-brand-200 hover:bg-utility-brand-100',
			addon: 'bg-primary text-current ring-utility-brand-200',
			icon: 'text-utility-brand-500'
		},
		gray: {
			root: 'bg-utility-neutral-50 text-utility-neutral-700 ring-utility-neutral-200 hover:bg-utility-neutral-100',
			addon: 'bg-primary text-current ring-utility-neutral-200',
			icon: 'text-utility-neutral-500'
		},
		error: {
			root: 'bg-utility-red-50 text-utility-red-700 ring-utility-red-200 hover:bg-utility-red-100',
			addon: 'bg-primary text-current ring-utility-red-200',
			icon: 'text-utility-red-500'
		},
		warning: {
			root: 'bg-utility-yellow-50 text-utility-yellow-700 ring-utility-yellow-200 hover:bg-utility-yellow-100',
			addon: 'bg-primary text-current ring-utility-yellow-200',
			icon: 'text-utility-yellow-500'
		},
		success: {
			root: 'bg-utility-green-50 text-utility-green-700 ring-utility-green-200 hover:bg-utility-green-100',
			addon: 'bg-primary text-current ring-utility-green-200',
			icon: 'text-utility-green-500'
		}
	},
	modern: {
		brand: {
			dot: 'bg-utility-brand-500 outline-3 -outline-offset-1 outline-utility-brand-100'
		},
		gray: {
			dot: 'bg-utility-neutral-500 outline-3 -outline-offset-1 outline-utility-neutral-100'
		},
		error: {
			dot: 'bg-utility-red-500 outline-3 -outline-offset-1 outline-utility-red-100'
		},
		warning: {
			dot: 'bg-utility-yellow-500 outline-3 -outline-offset-1 outline-utility-yellow-100'
		},
		success: {
			dot: 'bg-utility-green-500 outline-3 -outline-offset-1 outline-utility-green-100'
		}
	}
});
