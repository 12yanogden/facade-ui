import type { Component, Snippet } from 'svelte';

export type IconProps = {
	class?: string;
	'data-icon'?: string;
};

export type IconComponent = Component<IconProps>;

export type IconSource = IconComponent | Snippet<[]>;

/**
 * Svelte 5 components are invoked with (anchor, props).
 * Snippets are invoked with (anchor, ...args). Treat 2-arity as a component.
 */
export function isIconComponent(icon: IconSource): icon is IconComponent {
	return typeof icon === 'function' && icon.length >= 2;
}
