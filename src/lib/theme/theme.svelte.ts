import { browser } from '$app/environment';

const STORAGE_KEY = 'facade-ui-theme';

function readStored(): boolean {
	if (!browser) return false;
	const stored = localStorage.getItem(STORAGE_KEY);
	if (stored === 'dark') return true;
	if (stored === 'light') return false;
	return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function apply(dark: boolean) {
	if (!browser) return;
	document.documentElement.classList.toggle('dark-mode', dark);
	localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
}

/**
 * App-level theme helper. Toggles `.dark-mode` on `<html>` (Untitled UI convention).
 * Do not use Svelte stores for this — class fields with `$state` stay runes-only.
 */
class Theme {
	dark = $state(false);

	constructor() {
		this.dark = readStored();
		apply(this.dark);
	}

	setDark(next: boolean) {
		this.dark = next;
		apply(this.dark);
	}

	toggle() {
		this.setDark(!this.dark);
	}
}

export const theme = new Theme();
