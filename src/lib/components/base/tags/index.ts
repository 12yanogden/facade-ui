import TagRoot from './tag.svelte';
import TagAvatar from './tag-avatar.svelte';
import TagGroup from './tag-group.svelte';
import TagList from './tag-list.svelte';

const Tag = Object.assign(TagRoot, {
	Group: TagGroup,
	List: TagList,
	Avatar: TagAvatar
});

export default Tag;
export { Tag, TagAvatar, TagGroup, TagList };
export { default as TagCheckbox } from './tag-checkbox.svelte';
export { default as TagCloseX } from './tag-close-x.svelte';
export { styles as tagStyles } from './tag.styles';
export type { TagItem } from './tag-context';
export type { TagSelectionMode, TagSize } from './tag.styles';
