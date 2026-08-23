import { sortCx } from '$lib/utils/sort-cx';

/**
 * Untitled UI mobile app store button class strings (MIT).
 * Ported from untitleduico/react `components/base/buttons/app-store-buttons.tsx`
 * and `app-store-buttons-outline.tsx`. Size only changes badge pixel dimensions.
 */
export const styles = sortCx({
	common: {
		root: 'rounded-[7px] outline-focus-ring ring-inset focus-visible:outline-2 focus-visible:outline-offset-2'
	},
	sizes: {
		md: { root: '' },
		lg: { root: '' }
	},
	colors: {
		filled: {
			root: 'bg-black ring-1 ring-app-store-badge-border'
		},
		outline: {
			root: 'text-fg-primary ring-1 ring-fg-primary'
		}
	}
});

export type AppStore = 'google-play' | 'app-store' | 'galaxy-store' | 'app-gallery';

export type AppStoreButtonSize = keyof typeof styles.sizes;

/** Filled black badge, outline currentColor, or Google Play white-on-black mark. */
export type AppStoreButtonColor = 'filled' | 'outline' | 'white';

export type AppStoreButtonChrome = keyof typeof styles.colors;

export const defaultHref = '#';

export const defaultLabel: Record<AppStore, string> = {
	'google-play': 'Get it on Google Play',
	'app-store': 'Download on the App Store',
	'galaxy-store': 'Available on Galaxy Store',
	'app-gallery': 'Explore it on AppGallery'
};

/** Untitled badge pixel sizes (md / lg). */
export const badgeSize: Record<
	AppStore,
	Record<AppStoreButtonSize, { width: number; height: number }>
> = {
	'google-play': {
		md: { width: 135, height: 40 },
		lg: { width: 149, height: 44 }
	},
	'app-store': {
		md: { width: 120, height: 40 },
		lg: { width: 132, height: 44 }
	},
	'galaxy-store': {
		md: { width: 147, height: 40 },
		lg: { width: 162, height: 44 }
	},
	'app-gallery': {
		md: { width: 133, height: 40 },
		lg: { width: 147, height: 44 }
	}
};

/** White Google Play uses the filled black chrome. */
export function resolveChrome(color: AppStoreButtonColor): AppStoreButtonChrome {
	return color === 'outline' ? 'outline' : 'filled';
}
