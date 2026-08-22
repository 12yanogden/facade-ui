<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cx } from '$lib/utils/cx';
	import type { InputSize } from './input.styles';
	import { setTextFieldContext } from './text-field-context';

	let {
		size = 'md',
		inputId,
		isDisabled,
		isInvalid,
		isRequired,
		inputClassName,
		wrapperClassName,
		iconClassName,
		tooltipClassName,
		class: className,
		children,
		...rest
	}: HTMLAttributes<HTMLDivElement> & {
		size?: InputSize;
		inputId?: string;
		isDisabled?: boolean;
		isInvalid?: boolean;
		isRequired?: boolean;
		inputClassName?: string;
		wrapperClassName?: string;
		iconClassName?: string;
		tooltipClassName?: string;
		children?: Snippet;
	} = $props();

	setTextFieldContext({
		get size() {
			return size;
		},
		get inputId() {
			return inputId;
		},
		get inputClassName() {
			return inputClassName;
		},
		get wrapperClassName() {
			return wrapperClassName;
		},
		get iconClassName() {
			return iconClassName;
		},
		get tooltipClassName() {
			return tooltipClassName;
		},
		get isDisabled() {
			return isDisabled;
		},
		get isInvalid() {
			return isInvalid;
		},
		get isRequired() {
			return isRequired;
		}
	});
</script>

<div
	data-input-wrapper
	data-input-size={size}
	data-invalid={isInvalid || undefined}
	data-disabled={isDisabled || undefined}
	data-required={isRequired || undefined}
	class={cx('group flex h-max w-full flex-col items-start justify-start gap-1.5', className)}
	{...rest}
>
	{@render children?.()}
</div>
