import { sortCx } from '$lib/utils/sort-cx';

/**
 * Untitled UI social button class strings (MIT).
 * Ported from untitleduico/react `components/base/buttons/social-button.tsx`.
 */
export const styles = sortCx({
	common: {
		root: [
			'group relative inline-flex h-max cursor-pointer items-center justify-center font-semibold whitespace-nowrap outline-focus-ring transition duration-100 ease-linear before:absolute focus-visible:outline-2 focus-visible:outline-offset-2',
			'disabled:cursor-not-allowed disabled:stroke-fg-disabled disabled:text-fg-disabled disabled:*:text-fg-disabled'
		].join(' '),
		icon: 'pointer-events-none shrink-0 transition-inherit-all'
	},
	sizes: {
		md: {
			root: 'gap-2 rounded-lg px-3.5 py-2.5 text-sm before:rounded-[7px] data-icon-only:p-3',
			icon: 'size-4'
		},
		lg: {
			root: 'gap-2.5 rounded-lg px-4 py-2.5 text-md before:rounded-[7px] data-icon-only:p-3',
			icon: 'size-5'
		}
	},
	colors: {
		gray: {
			root: 'bg-primary text-secondary shadow-xs-skeuomorphic ring-1 ring-primary ring-inset hover:bg-primary_hover hover:text-secondary_hover',
			icon: 'text-fg-quaternary group-hover:text-fg-quaternary_hover'
		},
		black: {
			root: 'bg-black text-white shadow-xs-skeuomorphic ring-1 ring-transparent ring-inset before:absolute before:inset-px before:border before:border-white/12 before:mask-b-from-0%',
			icon: ''
		},
		facebook: {
			root: 'bg-[#1877F2] text-white shadow-xs-skeuomorphic ring-1 ring-transparent ring-inset before:absolute before:inset-px before:border before:border-white/12 before:mask-b-from-0% hover:bg-[#0C63D4]',
			icon: ''
		},
		dribble: {
			root: 'bg-[#EA4C89] text-white shadow-xs-skeuomorphic ring-1 ring-transparent ring-inset before:absolute before:inset-px before:border before:border-white/12 before:mask-b-from-0% hover:bg-[#E62872]',
			icon: ''
		}
	}
});

/** Canonical Untitled social keys (`twitter` / `dribble` match the React source). */
export type SocialButtonProvider =
	'google' | 'facebook' | 'apple' | 'twitter' | 'figma' | 'dribble';

/** Public `social` values, including X / Dribbble aliases. */
export type SocialButtonSocial = SocialButtonProvider | 'x' | 'dribbble';

export type SocialButtonSize = keyof typeof styles.sizes;

/** Untitled `theme` — brand fill, gray chrome + brand mark, or gray chrome + gray mark. */
export type SocialButtonTheme = 'brand' | 'color' | 'gray';

/** Alias for `theme` so the public API is `social` + `color`. */
export type SocialButtonColor = SocialButtonTheme;

export type SocialButtonColorKey = keyof typeof styles.colors;

export const socialToColor = {
	google: 'gray',
	facebook: 'facebook',
	apple: 'black',
	twitter: 'black',
	figma: 'black',
	dribble: 'dribble'
} as const satisfies Record<SocialButtonProvider, SocialButtonColorKey>;

/**
 * Single-fill stand-ins for Untitled's colorful logos (foundation marks are `currentColor`).
 * Google / Figma official multi-color paths are not in social-icons.
 */
export const colorfulIcon = {
	google: 'text-[#4285F4]',
	facebook: 'text-[#1877F2]',
	apple: 'text-black',
	twitter: 'text-black',
	figma: 'text-[#F24E1E]',
	dribble: 'text-[#EA4C89]'
} as const satisfies Record<SocialButtonProvider, string>;

export function resolveSocial(social: SocialButtonSocial): SocialButtonProvider {
	if (social === 'x') return 'twitter';
	if (social === 'dribbble') return 'dribble';
	return social;
}
