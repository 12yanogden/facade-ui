import { getContext, hasContext, setContext } from 'svelte';
import type { SelectSize } from './select.styles';

const KEY = Symbol('facade-ui.select');

export type SelectContextValue = {
	size: SelectSize;
};

export function setSelectContext(value: SelectContextValue) {
	setContext(KEY, value);
}

export function getSelectContext(): SelectContextValue {
	return hasContext(KEY) ? getContext(KEY) : { size: 'md' };
}
