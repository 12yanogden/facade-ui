import { getContext, hasContext, setContext } from 'svelte';
import type { InputSize } from './input.styles';

const KEY = Symbol('facade-text-field');

export type TextFieldContextValue = {
	size?: InputSize;
	inputId?: string;
	wrapperClassName?: string;
	inputClassName?: string;
	iconClassName?: string;
	tooltipClassName?: string;
	isDisabled?: boolean;
	isInvalid?: boolean;
	isRequired?: boolean;
};

export function setTextFieldContext(value: TextFieldContextValue) {
	setContext(KEY, value);
}

export function getTextFieldContext(): TextFieldContextValue {
	return hasContext(KEY) ? getContext<TextFieldContextValue>(KEY) : {};
}
