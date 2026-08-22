# Facade UI — agent contract

Untitled UI v8 foundations and base components, ported to Svelte 5.

Visual tokens stay 1:1 with Untitled UI. Behavior is rebuilt on Bits UI. Source of truth is this repo; consumers copy files via the registry / CLI.

## Rules

- Svelte 5 **runes only**. No legacy slots, no `on:click`, no stores for component state.
- Kebab-case files. No shared barrel at `src/lib/components/base/index.ts`.
- Semantic tokens only (`bg-brand-solid`, `text-secondary`, `ring-primary`). Never hardcode `gray-900` or raw palettes.
- Keep Untitled UI `sortCx({ common, sizes, colors })` objects and class strings. Do not invent a new variant API.
- Format only files you own. Never `prettier .` or repo-wide lint `--fix`.
- Do not copy PRO-licensed Untitled UI from untitledui.com.
- Dark mode is `.dark-mode` on `<html>` (or a local wrapper), not Tailwind `dark:`.

## Collision-avoidance

- **No shared barrels.** Each package exports from its own `index.ts`.
- **Registry items only.** Add `registry/items/<name>.json`. Wave 4 assembles root `registry.json` and `static/r/`.
- **Docs nav is generated.** Pages live at `src/routes/components/<name>/+page.svelte` (foundations: `src/routes/components/foundations/<name>/+page.svelte`). Layout glob-discovers routes.
- **Colocate** `*.styles.ts`, `*.test.ts`, and `.svelte` inside the owned folder.
- **Append-only coordination:** `docs/agent-board.md` (claim a package) and `docs/pending-platform.md` (request shared helpers).

## Exclusive write paths

After Wave 0, do not edit platform files (`package.json`, Tailwind CSS, `cx`, theme helper, icons adapter, `AGENTS.md`, layouts, CLI).

After Wave 1, freeze `src/lib/components/base/buttons/**` and `src/lib/components/base/form/**`.

## `$props` + rest-spread

```svelte
<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cx } from '$lib/utils/cx';

	let { class: className, children, ...rest }: HTMLButtonAttributes & { class?: string } = $props();
</script>

<button {...rest} class={cx('inline-flex', className)}>
	{@render children?.()}
</button>
```

## Icons (`data-icon`)

`@untitledui/icons` is React and cannot be imported. Use `$lib/icons` Svelte wrappers, a local SVG, or a snippet.

```svelte
<script lang="ts">
	import type { IconSource } from '$lib/icons/types';
	import { isIconComponent } from '$lib/icons/types';
	import { styles } from './button.styles';

	let { iconLeading }: { iconLeading?: IconSource } = $props();
</script>

{#if iconLeading}
	{#if isIconComponent(iconLeading)}
		{@const Icon = iconLeading}
		<Icon data-icon="leading" class={styles.common.icon} />
	{:else}
		{@render iconLeading()}
	{/if}
{/if}
```

Snippets must put `data-icon` on the rendered SVG. Components receive `data-icon` from the parent.

## `sortCx` style objects

```ts
import { sortCx } from '$lib/utils/sort-cx';

export const styles = sortCx({
	common: {
		root: 'inline-flex items-center outline-brand transition duration-100 ease-linear'
	},
	sizes: {
		sm: { root: 'gap-1 rounded-lg px-3 py-2 text-sm font-semibold' }
	},
	colors: {
		primary: { root: 'bg-brand-solid text-white hover:bg-brand-solid_hover' }
	}
});
```

Copy class strings from the Untitled UI React source. Map React Aria `data-hovered` / `data-focus-visible` to native `hover:` / `focus-visible:` or Bits UI `data-state` as you port.

## Events and disabled

- `onclick` (not `on:click`).
- Disabled / loading: `disabled`, `data-loading`, `disabled:opacity-50`.
- Bindings: `bind:value` / `bind:checked`. Use `$bindable` on custom inputs.

## Compound APIs

Namespace exports matching Untitled UI (`Select.Item`) from the package `index.ts`:

```ts
export { default as Select } from './select.svelte';
export { default as SelectItem } from './select-item.svelte';
```

```ts
import Select from './select.svelte';
import SelectItem from './select-item.svelte';

export default Object.assign(Select, { Item: SelectItem });
```

## Theme

```ts
import { theme } from '$lib/theme/theme.svelte';

theme.toggle(); // toggles .dark-mode on <html>
```

## Wave 1 reference APIs

See `src/lib/components/base/buttons/button.svelte` and `src/lib/components/base/form/`.

### Button

- Sizes: `xs` | `sm` | `md` | `lg` | `xl` (default `sm`)
- Colors: `primary` | `secondary` | `tertiary` | `link-color` | `link-gray` | `primary-destructive` | `secondary-destructive` | `tertiary-destructive` | `link-destructive`
- `iconLeading` / `iconTrailing`: `IconSource` (Svelte component or snippet)
- `isLoading`, `isDisabled`, `noTextPadding`, `showTextWhileLoading`
- `href` renders `<a>` (link-as-button)
- Children via snippet; loading uses `data-loading` and hides non-spinner content

### Form field primitives

- `Label` — `src/lib/components/base/form/label.svelte` — `isRequired`, `isInvalid`, `tooltip`, `data-label`
- `HintText` — `src/lib/components/base/form/hint-text.svelte` — `isInvalid`, `size: 'sm' | 'md'`
- `Form` — thin `<form>` wrapper for SvelteKit (`src/lib/components/base/form/form.svelte`)

Inputs import these read-only. Do not restyle them.

## Registry item shape

```json
{
	"$schema": "https://shadcn-svelte.com/schema/registry-item.json",
	"name": "button",
	"title": "Button",
	"type": "registry:ui",
	"description": "Untitled UI button.",
	"registryDependencies": ["local:cx"],
	"files": [
		{
			"path": "src/lib/components/base/buttons/button.svelte",
			"type": "registry:ui"
		}
	]
}
```

## Definition of done (per package)

- Runes, kebab-case, Untitled UI class strings preserved
- Docs page with light + dark variants
- `registry/items/<name>.json`
- `svelte-autofixer` clean
- `git diff --name-only` stays inside owned paths
