<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cx } from '$lib/utils/cx';
	import { setButtonGroupContext } from './button-group-context';
	import type { ButtonGroupSelectionMode } from './button-group-context';
	import type { ButtonGroupSize } from './button-group.styles';

	type ButtonGroupValue = string | string[] | undefined;

	let {
		size = 'md',
		selectionMode = 'single',
		value = $bindable(),
		isDisabled = false,
		onValueChange,
		class: className,
		children,
		...rest
	}: {
		size?: ButtonGroupSize;
		selectionMode?: ButtonGroupSelectionMode;
		value?: ButtonGroupValue;
		isDisabled?: boolean;
		onValueChange?: (value: ButtonGroupValue) => void;
		class?: string;
		children?: Snippet;
	} & HTMLAttributes<HTMLDivElement> = $props();

	function selectedValues(): string[] {
		if (Array.isArray(value)) return value;
		if (typeof value === 'string' && value !== '') return [value];
		return [];
	}

	function commit(next: ButtonGroupValue) {
		value = next;
		onValueChange?.(next);
	}

	setButtonGroupContext({
		get size() {
			return size;
		},
		get selectionMode() {
			return selectionMode;
		},
		get isDisabled() {
			return isDisabled;
		},
		isSelected(itemValue: string) {
			return selectedValues().includes(itemValue);
		},
		toggle(itemValue: string) {
			if (selectionMode === 'multiple') {
				const current = selectedValues();
				commit(
					current.includes(itemValue)
						? current.filter((entry) => entry !== itemValue)
						: [...current, itemValue]
				);
				return;
			}

			commit(selectedValues()[0] === itemValue ? undefined : itemValue);
		}
	});
</script>

<div
	{...rest}
	class={cx('relative z-0 inline-flex w-max -space-x-px rounded-lg shadow-xs', className)}
	role="group"
	aria-disabled={isDisabled ? true : undefined}
>
	{@render children?.()}
</div>
