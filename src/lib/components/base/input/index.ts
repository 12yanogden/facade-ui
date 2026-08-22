import InputGroupRoot from './input-group.svelte';
import InputPrefix from './input-prefix.svelte';

export { default as Input } from './input.svelte';
export { default as InputBase } from './input-base.svelte';
export { default as InputPrefix } from './input-prefix.svelte';
export { default as TextField } from './text-field.svelte';
export { styles as inputStyles } from './input.styles';
export type { InputSize } from './input.styles';

export const InputGroup = Object.assign(InputGroupRoot, { Prefix: InputPrefix });
