/**
 * Static catalog / nav overlay. Glob discovery still finds new pages;
 * this file supplies Untitled labels, order, groups, and card meta.
 */

export type CatalogGroupId = 'documentation' | 'base' | 'foundations';

export type CatalogItem = {
	id: string;
	href: string;
	label: string;
	group: CatalogGroupId;
	/** Sidebar + catalog label already set; this is the Untitled variant hint. */
	hint?: string;
	/** Registry item for `npx facade-ui add <name>`. Omit when not a registry item. */
	registryName?: string;
	/** One-line catalog / page description. */
	description?: string;
	/** Render a live mini-preview on the catalog card. */
	preview?: boolean;
	/** Show in sidebar even if the route file is not discovered yet. */
	showWithoutPage?: boolean;
};

export const groupLabels: Record<CatalogGroupId, string> = {
	documentation: 'Documentation',
	base: 'Base components',
	foundations: 'Foundations'
};

export const groupOrder: CatalogGroupId[] = ['documentation', 'base', 'foundations'];

export const documentationNav: CatalogItem[] = [
	{
		id: 'introduction',
		href: '/docs/introduction',
		label: 'Introduction',
		group: 'documentation',
		description: 'What Facade UI is and how it differs from a dependency library.'
	},
	{
		id: 'installation',
		href: '/docs/install',
		label: 'Installation',
		group: 'documentation',
		description: 'Initialize tokens and add components with the Facade UI CLI.'
	},
	{
		id: 'theming',
		href: '/docs/theming',
		label: 'Theming',
		group: 'documentation',
		description: 'Remap the Untitled UI brand scale to your product colors.'
	},
	{
		id: 'dark-mode',
		href: '/docs/dark-mode',
		label: 'Dark mode',
		group: 'documentation',
		description: 'Toggle .dark-mode on html with the theme helper.'
	},
	{
		id: 'icons',
		href: '/docs/icons',
		label: 'Icons',
		group: 'documentation',
		description: 'Untitled UI line icons as Svelte 5 wrappers.'
	},
	{
		id: 'typography',
		href: '/docs/typography',
		label: 'Typography',
		group: 'documentation',
		description: 'Type scale and prose styles shipped with Facade UI.'
	},
	{
		id: 'cli',
		href: '/docs/cli',
		label: 'CLI',
		group: 'documentation',
		description: 'npx facade-ui init and add commands.'
	}
];

/** Untitled Base section order, PRO items omitted. */
export const baseCatalog: CatalogItem[] = [
	{
		id: 'overview',
		href: '/components',
		label: 'Overview',
		group: 'base',
		description: 'Base component catalog.',
		showWithoutPage: true
	},
	{
		id: 'avatars',
		href: '/components/avatar',
		label: 'Avatars',
		group: 'base',
		hint: '3 components + 11 variants',
		registryName: 'avatar',
		description: 'User avatars, labels, and profile photos.',
		preview: true
	},
	{
		id: 'badge-groups',
		href: '/components/badge-groups',
		label: 'Badge groups',
		group: 'base',
		hint: '1 component + 20 variants',
		registryName: 'badges',
		description: 'Badge groups for labels and status.',
		preview: true
	},
	{
		id: 'badges',
		href: '/components/badges',
		label: 'Badges',
		group: 'base',
		hint: '1 component + 25 variants',
		registryName: 'badges',
		description: 'Color, pill, and icon badges.',
		preview: true
	},
	{
		id: 'button-groups',
		href: '/components/button-group',
		label: 'Button groups',
		group: 'base',
		hint: '1 component + 6 variants',
		registryName: 'button-group',
		description: 'Segmented button groups.',
		preview: true
	},
	{
		id: 'buttons',
		href: '/components/button',
		label: 'Buttons',
		group: 'base',
		hint: '1 component + 13 variants',
		registryName: 'button',
		description: 'Primary, secondary, link, and destructive buttons.',
		preview: true
	},
	{
		id: 'checkboxes',
		href: '/components/checkbox',
		label: 'Checkboxes',
		group: 'base',
		hint: '1 component + 5 variants',
		registryName: 'checkbox',
		description: 'Checkboxes with labels and hints.',
		preview: true
	},
	{
		id: 'dropdowns',
		href: '/components/dropdown',
		label: 'Dropdowns',
		group: 'base',
		hint: '1 component + 3 variants',
		registryName: 'dropdown',
		description: 'Dropdown menus on Bits UI.',
		preview: true
	},
	{
		id: 'featured-icons',
		href: '/components/foundations/featured-icon',
		label: 'Featured icons',
		group: 'base',
		hint: '1 component + 6 variants',
		registryName: 'featured-icon',
		description: 'Featured icon frames for empty states and features.',
		preview: true
	},
	{
		id: 'inputs',
		href: '/components/input',
		label: 'Inputs',
		group: 'base',
		hint: '1 component + 10 variants',
		registryName: 'input',
		description: 'Text, number, date, payment, and file inputs.',
		preview: true
	},
	{
		id: 'app-store-buttons',
		href: '/components/app-store-buttons',
		label: 'Mobile app store buttons',
		group: 'base',
		hint: '9 named buttons',
		registryName: 'app-store-buttons',
		description: 'App Store, Google Play, Galaxy Store, and AppGallery buttons.',
		preview: true
	},
	{
		id: 'progress-indicators',
		href: '/components/progress-indicators',
		label: 'Progress indicators',
		group: 'base',
		hint: '2 components + 9 variants',
		registryName: 'progress-indicators',
		description: 'Linear and circular progress bars.',
		preview: true
	},
	{
		id: 'radio-buttons',
		href: '/components/radio-buttons',
		label: 'Radio buttons',
		group: 'base',
		hint: '1 component + 5 variants',
		registryName: 'radio-buttons',
		description: 'Radio groups and radio buttons.',
		preview: true
	},
	{
		id: 'rating-badge-and-stars',
		href: '/components/foundations/rating-badge',
		label: 'Rating badge and stars',
		group: 'base',
		hint: '3 components',
		registryName: 'rating-badge',
		description: 'Rating badges and star ratings.',
		preview: true
	},
	{
		id: 'select',
		href: '/components/select',
		label: 'Select',
		group: 'base',
		hint: '1 component + 7 variants',
		registryName: 'select',
		description: 'Select, native select, and combobox.',
		preview: true
	},
	{
		id: 'multi-select',
		href: '/components/multi-select',
		label: 'Multi select',
		group: 'base',
		hint: '1 component + 4 variants',
		registryName: 'multi-select',
		description: 'Multi-select with tags.',
		preview: true
	},
	{
		id: 'sliders',
		href: '/components/slider',
		label: 'Sliders',
		group: 'base',
		hint: '1 component + 4 variants',
		registryName: 'slider',
		description: 'Range sliders with labels.',
		preview: true
	},
	{
		id: 'social-buttons',
		href: '/components/social-buttons',
		label: 'Social buttons',
		group: 'base',
		hint: '1 component + 12 variants',
		registryName: 'social-buttons',
		description: 'Sign-in buttons for social providers.',
		preview: true
	},
	{
		id: 'tags',
		href: '/components/tags',
		label: 'Tags',
		group: 'base',
		hint: '1 component + variants',
		registryName: 'tags',
		description: 'Tags, tag groups, and closable chips.',
		preview: true
	},
	{
		id: 'textareas',
		href: '/components/textarea',
		label: 'Textareas',
		group: 'base',
		hint: '1 component + 3 variants',
		registryName: 'textarea',
		description: 'Multi-line text fields.',
		preview: true
	},
	{
		id: 'toggles',
		href: '/components/toggle',
		label: 'Toggles',
		group: 'base',
		hint: '1 component + 7 variants',
		registryName: 'toggle',
		description: 'Switch toggles with labels.',
		preview: true
	},
	{
		id: 'tooltips',
		href: '/components/tooltip',
		label: 'Tooltips',
		group: 'base',
		hint: '1 component + 11 variants',
		registryName: 'tooltip',
		description: 'Tooltips on Bits UI.',
		preview: true
	},
	{
		id: 'utility-buttons',
		href: '/components/button-utility',
		label: 'Utility buttons',
		group: 'base',
		hint: '2 components + 5 variants',
		registryName: 'button-utility',
		description: 'Icon utility and close buttons.',
		preview: true
	},
	{
		id: 'verification-code-inputs',
		href: '/components/pin-input',
		label: 'Verification code inputs',
		group: 'base',
		hint: '1 component + 4 variants',
		registryName: 'pin-input',
		description: 'PIN and OTP inputs.',
		preview: true
	}
];

/** Extra free pages that are not in Untitled’s Base list. */
export const foundationsCatalog: CatalogItem[] = [
	{
		id: 'form',
		href: '/components/form',
		label: 'Form',
		group: 'foundations',
		hint: 'Label, hint, form',
		registryName: 'form',
		description: 'Label, hint text, and form wrapper.',
		preview: true
	},
	{
		id: 'file-upload-trigger',
		href: '/components/file-upload-trigger',
		label: 'File upload trigger',
		group: 'foundations',
		registryName: 'file-upload-trigger',
		description: 'Accessible file-picker trigger.',
		preview: true
	},
	{
		id: 'dot-icon',
		href: '/components/foundations/dot-icon',
		label: 'Dot icon',
		group: 'foundations',
		registryName: 'dot-icon',
		description: 'Status dot icon.',
		preview: true
	},
	{
		id: 'logo',
		href: '/components/foundations/logo',
		label: 'Logos',
		group: 'foundations',
		registryName: 'logo',
		description: 'Untitled / Facade wordmark logos.',
		preview: true
	},
	{
		id: 'payment-icons',
		href: '/components/foundations/payment-icons',
		label: 'Payment icons',
		group: 'foundations',
		registryName: 'payment-icons',
		description: 'Card brand payment icons.',
		preview: true
	},
	{
		id: 'social-icons',
		href: '/components/foundations/social-icons',
		label: 'Social icons',
		group: 'foundations',
		registryName: 'social-icons',
		description: 'Social network brand icons.',
		preview: true
	},
	{
		id: 'integration-icons',
		href: '/components/foundations/integration-icons',
		label: 'Integration icons',
		group: 'foundations',
		registryName: 'integration-icons',
		description: 'Integration and product icons.',
		preview: true
	},
	{
		id: 'play-button-icon',
		href: '/components/foundations/play-button-icon',
		label: 'Play button',
		group: 'foundations',
		registryName: 'play-button-icon',
		description: 'Play button icon.',
		preview: true
	},
	{
		id: 'rating-stars',
		href: '/components/foundations/rating-stars',
		label: 'Rating stars',
		group: 'foundations',
		registryName: 'rating-stars',
		description: 'Star rating display.',
		preview: true
	}
];

export const catalogItems: CatalogItem[] = [
	...documentationNav,
	...baseCatalog,
	...foundationsCatalog
];

const catalogByHref = new Map(catalogItems.map((item) => [item.href, item]));

export function catalogItemByHref(href: string): CatalogItem | undefined {
	return catalogByHref.get(href);
}

/** Base cards for `/components` — skip Overview. */
export function baseCatalogCards(): CatalogItem[] {
	return baseCatalog.filter((item) => item.id !== 'overview');
}

export function slugifyHeading(text: string): string {
	return text
		.toLowerCase()
		.replace(/[^a-z0-9\s-]/g, '')
		.trim()
		.replace(/\s+/g, '-');
}
