import { getContext, hasContext, setContext } from 'svelte';
import type { RadioSize } from './radio-buttons.styles';

const KEY = Symbol('facade-ui.radio-group');

export type RadioGroupContextValue = {
	size: RadioSize;
};

export function setRadioGroupContext(value: RadioGroupContextValue) {
	setContext(KEY, value);
}

export function getRadioGroupContext(): RadioGroupContextValue | undefined {
	return hasContext(KEY) ? getContext(KEY) : undefined;
}
