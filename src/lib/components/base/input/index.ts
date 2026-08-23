import InputGroupRoot from './input-group.svelte';
import InputPrefix from './input-prefix.svelte';

export { default as Input } from './input.svelte';
export { default as InputBase } from './input-base.svelte';
export { default as InputDate } from './input-date.svelte';
export { default as InputFile } from './input-file.svelte';
export { default as InputNumber } from './input-number.svelte';
export { default as InputPayment } from './input-payment.svelte';
export { default as InputPrefix } from './input-prefix.svelte';
export { default as InputTags } from './input-tags.svelte';
export { default as InputTagsOuter } from './input-tags-outer.svelte';
export { default as TextField } from './text-field.svelte';
export { detectCardType, formatCardNumber } from './card-number';
export { numberStyles, styles as inputStyles } from './input.styles';
export type { InputNumberOrientation, InputSize } from './input.styles';
export type { PaymentCardType } from './card-number';

export const InputGroup = Object.assign(InputGroupRoot, { Prefix: InputPrefix });
