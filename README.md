# facade-ui

Untitled UI foundations and base components, ported to Svelte 5.

Visual tokens match Untitled UI v8. Interactive behavior is rebuilt on [Bits UI](https://www.bits-ui.com/). Components are copy-paste: this repo is the source of truth, and a shadcn-svelte-compatible registry plus a thin CLI copy files into consumer apps.

This repository’s original work is Apache-2.0. Ported Untitled UI CSS and structure remain MIT — see [NOTICE](NOTICE).

## Docs site

```bash
npm install
npm run dev
```

Open the printed localhost URL. Component pages live under `/components/*` and appear in the sidebar automatically.

## Install in an app

```bash
npx facade-ui init
npx facade-ui add button
```

Or with shadcn-svelte, once the docs site is hosted:

```bash
npx shadcn-svelte@latest add https://<docs-host>/r/button.json
```

## Scope

In scope: foundations (featured icon, ratings, logos, social/payment/integration icons) and base components (button, inputs, selects, overlays, slider, progress).

Out of scope: application UI (modals, tables, date pickers, sidebars), marketing sections, page examples, and anything PRO-licensed on untitledui.com.
