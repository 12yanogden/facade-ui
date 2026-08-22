# Pending platform requests

Append-only. Parallel agents add one heading per request and keep going with a local workaround.

<!--
## [package-name] short title

- Agent:
- Need:
- Workaround used:
-->

## [display] badges/tags should import foundations Dot

- Agent: wave-2-display
- Need: shared foundations `Dot` for badge and tag leading indicators
- Workaround used: private `badge-dot.svelte` and `tag-dot.svelte` copied from Untitled UI `dot-icon.tsx`

## [button-group] selected: Tailwind variant

- Agent: wave-2-actions
- Need: Tailwind `@custom-variant selected` (and `group-selected`) matching React Aria `[data-selected]`, so Untitled UI `selected:bg-primary_hover` / `group-selected/button-group:` class strings apply without rewriting.
- Workaround used: `aria-pressed:` and `group-aria-pressed/button-group:` locally (original `selected:` strings kept alongside).

## [input-textarea] Tooltip overlay and group-invalid variants

- Agent: wave-2-input-textarea
- Need: Tooltip overlay (Wave 3) for the Input help icon; optional `group-invalid` / `group-disabled` / `group-required` custom variants mapping to `data-invalid` / `data-disabled` / `data-required` so Label/HintText group fallbacks work on a wrapper `div`.
- Workaround used: Native `title` + HelpCircle on the trailing icon; always pass `isInvalid` / `isRequired` / `isDisabled` into Label and HintText; set the same states as `data-*` on the field wrapper.

## [qa] Playwright browsers for component tests

- Agent: wave-5-qa
- Need: `npx playwright install` so the Vitest client/browser project can run the scaffold `Welcome.svelte.spec.ts`
- Workaround used: `npm test` / `test:unit` run `--project server` only. Use `npm run test:browser` after installing Playwright browsers.

## [overlays] Bits menu selection and tooltip asChild

- Agent: wave-3-overlays
- Need: RAC-style `selectionMode` / `selectedKeys` on a shared menu primitive; Untitled `in-placement-*` Tailwind variants; a Tooltip asChild helper that merges trigger props onto an arbitrary child without a nested button.
- Workaround used: `Dropdown.Section` wraps Bits `CheckboxGroup` / `RadioGroup`; tooltip/dropdown enter animations use `data-[side=*]` instead of `in-placement-*`; `Tooltip` / `Dropdown.Trigger` expose a `child` snippet for Button-as-trigger.

## [select] FeaturedIcon for multi-select empty state

- Agent: wave-3-select
- Need: foundations FeaturedIcon (Search, gray/modern) for Untitled UI multi-select empty state.
- Workaround used: text-only empty state (title, description, Clear search) without the featured icon.
