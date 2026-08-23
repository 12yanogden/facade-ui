import SelectComboBox from './combobox.svelte';
import MultiSelectRoot from './multi-select.svelte';
import SelectRoot from './select.svelte';
import SelectItem from './select-item.svelte';
import SelectNative from './select-native.svelte';

export { default as SelectComboBox } from './combobox.svelte';
export { default as SelectItem } from './select-item.svelte';
export { default as SelectNative } from './select-native.svelte';
export { sizes as selectSizes, styles as selectStyles } from './select.styles';
export type { SelectSize } from './select.styles';
export type {
	SelectCommonProps,
	SelectItemType,
	SelectSelectionIndicator,
	SelectSelectionIndicatorAlign
} from './types';

export const Select = Object.assign(SelectRoot, {
	Item: SelectItem,
	Native: SelectNative,
	ComboBox: SelectComboBox
});

export const MultiSelect = Object.assign(MultiSelectRoot, {
	Item: SelectItem
});

export default Select;
