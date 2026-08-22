import { getContext, setContext } from 'svelte';
import type { TagSelectionMode, TagSize } from './tag.styles';

export type TagGroupContext = {
	selectionMode: TagSelectionMode;
	size: TagSize;
	selected: string[];
	isSelected: (id: string) => boolean;
	toggle: (id: string) => void;
};

const KEY = Symbol('facade-tag-group');

const fallback: TagGroupContext = {
	selectionMode: 'none',
	size: 'sm',
	selected: [],
	isSelected: () => false,
	toggle: () => {}
};

export function setTagGroup(context: TagGroupContext) {
	setContext(KEY, context);
}

export function getTagGroup(): TagGroupContext {
	return getContext<TagGroupContext>(KEY) ?? fallback;
}

export type TagItem = {
	id: string;
	label: string;
	count?: number;
	avatarSrc?: string;
	avatarContrastBorder?: boolean;
	dot?: boolean;
	dotClassName?: string;
	isDisabled?: boolean;
	onClose?: (id: string) => void;
};
