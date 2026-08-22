import { getContext, hasContext, setContext } from 'svelte';

const KEY = Symbol('facade-ui.tooltip');

export type TooltipContext = {
	ownsTrigger: boolean;
};

export function setTooltipContext(value: TooltipContext) {
	setContext(KEY, value);
}

export function getTooltipContext(): TooltipContext | undefined {
	return hasContext(KEY) ? getContext(KEY) : undefined;
}
