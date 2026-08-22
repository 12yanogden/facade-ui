import { getContext, hasContext, setContext } from 'svelte';

export type DropdownSelectionMode = 'none' | 'single' | 'multiple';
export type DropdownSelectionIndicator = 'checkmark' | 'checkbox' | 'radio' | 'toggle' | 'none';

const KEY = Symbol('facade-ui.dropdown-section');

export type DropdownSectionContext = {
	selectionMode: DropdownSelectionMode;
};

export function setDropdownSectionContext(value: DropdownSectionContext) {
	setContext(KEY, value);
}

export function getDropdownSectionContext(): DropdownSectionContext | undefined {
	return hasContext(KEY) ? getContext(KEY) : undefined;
}
