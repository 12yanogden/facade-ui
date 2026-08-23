import { sortCx } from '$lib/utils/sort-cx';

/**
 * Untitled UI utility button class strings (MIT).
 * Ported from untitleduico/react `components/base/buttons/button-utility.tsx`.
 */
export const styles = sortCx({
	common: {
		root: [
			'group relative inline-flex h-max cursor-pointer items-center justify-center rounded-md p-1.5 outline-focus-ring transition duration-100 ease-linear focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
			'*:data-icon:pointer-events-none *:data-icon:shrink-0 *:data-icon:text-current *:data-icon:transition-inherit-all'
		].join(' ')
	},
	sizes: {
		xs: {
			root: '*:data-icon:size-4'
		},
		sm: {
			root: '*:data-icon:size-5'
		}
	},
	colors: {
		secondary: {
			root: 'bg-primary text-fg-quaternary shadow-xs-skeuomorphic ring-1 ring-primary ring-inset hover:bg-primary_hover hover:text-fg-quaternary_hover disabled:shadow-xs'
		},
		tertiary: {
			root: 'text-fg-quaternary hover:bg-primary_hover hover:text-fg-quaternary_hover'
		}
	}
});

/**
 * Untitled UI close button class strings (MIT).
 * Ported from untitleduico/react `components/base/buttons/close-button.tsx`.
 */
export const closeStyles = sortCx({
	common: {
		root: 'flex cursor-pointer items-center justify-center rounded-lg p-2 transition duration-100 ease-linear focus:outline-hidden',
		icon: 'shrink-0 transition-inherit-all'
	},
	sizes: {
		xs: {
			root: 'size-7',
			icon: 'size-4'
		},
		sm: {
			root: 'size-9',
			icon: 'size-5'
		},
		md: {
			root: 'size-10',
			icon: 'size-5'
		},
		lg: {
			root: 'size-11',
			icon: 'size-6'
		}
	},
	themes: {
		light: {
			root: 'text-fg-quaternary hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus-ring'
		},
		dark: {
			root: 'text-fg-white/70 hover:text-fg-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus-ring'
		}
	}
});

export type ButtonUtilitySize = keyof typeof styles.sizes;
export type ButtonUtilityColor = keyof typeof styles.colors;
export type CloseButtonSize = keyof typeof closeStyles.sizes;
export type CloseButtonTheme = keyof typeof closeStyles.themes;
