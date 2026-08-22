import type { IconSource } from '$lib/icons/types';
import type { SelectSize } from './select.styles';

export type SelectItemType = {
	id: string;
	label: string;
	supportingText?: string;
	avatarUrl?: string;
	icon?: IconSource;
	isDisabled?: boolean;
};

export type SelectSelectionIndicator = 'checkmark' | 'checkbox' | 'none';
export type SelectSelectionIndicatorAlign = 'left' | 'right';

export type SelectCommonProps = {
	hint?: string;
	label?: string;
	tooltip?: string;
	size?: SelectSize;
	placeholder?: string;
	hideRequiredIndicator?: boolean;
	isDisabled?: boolean;
	isInvalid?: boolean;
	isRequired?: boolean;
};
