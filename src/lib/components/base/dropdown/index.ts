import DropdownRoot from './dropdown.svelte';
import DropdownCheckboxGroup from './dropdown-checkbox-group.svelte';
import DropdownDotsButton from './dropdown-dots-button.svelte';
import DropdownItem from './dropdown-item.svelte';
import DropdownMenu from './dropdown-menu.svelte';
import DropdownPopover from './dropdown-popover.svelte';
import DropdownRadioGroup from './dropdown-radio-group.svelte';
import DropdownSection from './dropdown-section.svelte';
import DropdownSectionHeader from './dropdown-section-header.svelte';
import DropdownSeparator from './dropdown-separator.svelte';
import DropdownSub from './dropdown-sub.svelte';
import DropdownSubContent from './dropdown-sub-content.svelte';
import DropdownSubTrigger from './dropdown-sub-trigger.svelte';
import DropdownTrigger from './dropdown-trigger.svelte';

const Dropdown = Object.assign(DropdownRoot, {
	Root: DropdownRoot,
	Trigger: DropdownTrigger,
	DotsButton: DropdownDotsButton,
	Popover: DropdownPopover,
	Menu: DropdownMenu,
	Item: DropdownItem,
	Separator: DropdownSeparator,
	Section: DropdownSection,
	SectionHeader: DropdownSectionHeader,
	CheckboxGroup: DropdownCheckboxGroup,
	RadioGroup: DropdownRadioGroup,
	Sub: DropdownSub,
	SubTrigger: DropdownSubTrigger,
	SubContent: DropdownSubContent
});

export default Dropdown;
export {
	Dropdown,
	DropdownCheckboxGroup,
	DropdownDotsButton,
	DropdownItem,
	DropdownMenu,
	DropdownPopover,
	DropdownRadioGroup,
	DropdownRoot,
	DropdownSection,
	DropdownSectionHeader,
	DropdownSeparator,
	DropdownSub,
	DropdownSubContent,
	DropdownSubTrigger,
	DropdownTrigger
};
export { styles as dropdownStyles } from './dropdown.styles';
export { placementToFloating } from './placement';
export type { DropdownAlign, DropdownPlacement, DropdownSide } from './placement';
export type { DropdownSelectionIndicator, DropdownSelectionMode } from './dropdown-section-context';
