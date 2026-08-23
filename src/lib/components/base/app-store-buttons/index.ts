import AppStoreButtons from './app-store-button.svelte';
import AppGalleryButton from './app-gallery-button.svelte';
import AppGalleryButtonOutline from './app-gallery-button-outline.svelte';
import AppStoreButton from './app-store-apple-button.svelte';
import AppStoreButtonOutline from './app-store-apple-button-outline.svelte';
import GalaxyStoreButton from './galaxy-store-button.svelte';
import GalaxyStoreButtonOutline from './galaxy-store-button-outline.svelte';
import GooglePlayButton from './google-play-button.svelte';
import GooglePlayButtonOutline from './google-play-button-outline.svelte';
import GooglePlayWhiteButton from './google-play-white-button.svelte';

export {
	AppStoreButtons,
	GooglePlayButton,
	GooglePlayWhiteButton,
	AppStoreButton,
	GalaxyStoreButton,
	AppGalleryButton,
	GooglePlayButtonOutline,
	AppStoreButtonOutline,
	GalaxyStoreButtonOutline,
	AppGalleryButtonOutline
};

export default Object.assign(AppStoreButtons, {
	GooglePlay: GooglePlayButton,
	GooglePlayWhite: GooglePlayWhiteButton,
	AppStore: AppStoreButton,
	GalaxyStore: GalaxyStoreButton,
	AppGallery: AppGalleryButton,
	GooglePlayOutline: GooglePlayButtonOutline,
	AppStoreOutline: AppStoreButtonOutline,
	GalaxyStoreOutline: GalaxyStoreButtonOutline,
	AppGalleryOutline: AppGalleryButtonOutline
});

export {
	styles as appStoreButtonStyles,
	resolveChrome,
	badgeSize,
	defaultLabel
} from './app-store-button.styles';
export type {
	AppStore,
	AppStoreButtonSize,
	AppStoreButtonColor,
	AppStoreButtonChrome
} from './app-store-button.styles';
