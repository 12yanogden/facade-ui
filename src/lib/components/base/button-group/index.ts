import ButtonGroupRoot from './button-group.svelte';
import ButtonGroupItem from './button-group-item.svelte';

export { ButtonGroupItem };
export { styles as buttonGroupStyles } from './button-group.styles';
export type { ButtonGroupSize } from './button-group.styles';
export type { ButtonGroupSelectionMode } from './button-group-context';

const ButtonGroup = Object.assign(ButtonGroupRoot, { Item: ButtonGroupItem });

export { ButtonGroup };
export default ButtonGroup;
