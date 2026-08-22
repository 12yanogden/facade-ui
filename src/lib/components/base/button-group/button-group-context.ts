import { createContext } from 'svelte';
import type { ButtonGroupSize } from './button-group.styles';

export type ButtonGroupSelectionMode = 'single' | 'multiple';

export type ButtonGroupContext = {
	readonly size: ButtonGroupSize;
	readonly selectionMode: ButtonGroupSelectionMode;
	readonly isDisabled: boolean;
	isSelected: (itemValue: string) => boolean;
	toggle: (itemValue: string) => void;
};

export const [getButtonGroupContext, setButtonGroupContext] = createContext<ButtonGroupContext>();
