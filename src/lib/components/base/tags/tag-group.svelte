<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cx } from '$lib/utils/cx';
	import { setTagGroup } from './tag-context';
	import type { TagSelectionMode, TagSize } from './tag.styles';

	type Props = {
		label: string;
		size?: TagSize;
		selectionMode?: TagSelectionMode;
		selected?: string[];
		children?: Snippet;
		class?: string;
	} & HTMLAttributes<HTMLDivElement>;

	let {
		label,
		selectionMode = 'none',
		size = 'sm',
		selected = $bindable([]),
		children,
		class: className,
		...rest
	}: Props = $props();

	setTagGroup({
		get size() {
			return size;
		},
		get selectionMode() {
			return selectionMode;
		},
		get selected() {
			return selected;
		},
		isSelected(id: string) {
			return selected.includes(id);
		},
		toggle(id: string) {
			if (selectionMode === 'none') return;
			const isOn = selected.includes(id);
			if (selectionMode === 'single') {
				selected = isOn ? [] : [id];
				return;
			}
			selected = isOn ? selected.filter((value) => value !== id) : [...selected, id];
		}
	});
</script>

<div
	{...rest}
	class={cx(className)}
	aria-label={label}
	role={selectionMode === 'none' ? 'group' : 'listbox'}
	aria-multiselectable={selectionMode === 'multiple' ? true : undefined}
>
	{@render children?.()}
</div>
