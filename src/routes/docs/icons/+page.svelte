<script lang="ts">
	import { Button } from '$lib/components/base/buttons';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
	import {
		AlertCircle,
		Bell01,
		Calendar,
		Check,
		ChevronDown,
		HelpCircle,
		Home01,
		Mail01,
		PlaceholderIcon,
		Plus,
		SearchLg,
		Settings01,
		User01,
		XClose
	} from '$lib/icons';
	import type { IconComponent } from '$lib/icons';

	const samples: { name: string; icon: IconComponent }[] = [
		{ name: 'Mail01', icon: Mail01 },
		{ name: 'ChevronDown', icon: ChevronDown },
		{ name: 'Home01', icon: Home01 },
		{ name: 'Settings01', icon: Settings01 },
		{ name: 'User01', icon: User01 },
		{ name: 'Bell01', icon: Bell01 },
		{ name: 'SearchLg', icon: SearchLg },
		{ name: 'Plus', icon: Plus },
		{ name: 'XClose', icon: XClose },
		{ name: 'Check', icon: Check },
		{ name: 'AlertCircle', icon: AlertCircle },
		{ name: 'Calendar', icon: Calendar },
		{ name: 'HelpCircle', icon: HelpCircle },
		{ name: 'PlaceholderIcon', icon: PlaceholderIcon }
	];

	let query = $state('');
	let matches = $derived(
		samples.filter((item) => item.name.toLowerCase().includes(query.trim().toLowerCase()))
	);
</script>

{#snippet customIcon()}
	<svg
		data-icon="leading"
		class="size-5"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<circle cx="12" cy="12" r="10" />
		<path d="M8 12h8" />
	</svg>
{/snippet}

<svelte:head>
	<title>Icons — Facade UI</title>
</svelte:head>

<PageHeader
	title="Untitled UI Icons"
	badge={null}
	description="Untitled UI Icons are a clean, consistent, and neutral icon library crafted for modern UI design. Facade UI wraps the free line set as Svelte 5 components."
/>

<section class="max-w-3xl">
	<h2 id="installation" class="mt-10 text-lg font-semibold text-primary">Installation</h2>
	<p class="mt-3 text-tertiary">
		Icons ship with this repo as
		<code class="text-secondary">$lib/icons</code>
		Svelte wrappers. Do not import
		<code class="text-secondary">@untitledui/icons</code>
		at runtime—that package is React.
	</p>
	<p class="mt-3 text-tertiary">
		After
		<code class="text-secondary">npx facade-ui add icons</code>
		(or copying
		<code class="text-secondary">src/lib/icons</code>
		), import PascalCase names—the same names as Untitled React.
	</p>

	<h2 id="using-untitled-ui-icons" class="mt-10 text-lg font-semibold text-primary">
		Using Untitled UI Icons
	</h2>
	<h3 id="main-module-import-recommended" class="mt-6 text-md font-semibold text-primary">
		Main module import (recommended)
	</h3>
	<p class="mt-2 text-tertiary">
		For Vite / SvelteKit, import icons from the package root. Tree-shaking keeps unused icons out of
		the bundle.
	</p>
	<pre
		class="mt-3 overflow-x-auto rounded-xl border border-secondary bg-secondary p-4 text-sm text-secondary"><code
			>{`import { Mail01, Settings01, ChevronDown } from '$lib/icons';

<Button iconLeading={Mail01}>Inbox</Button>`}</code
		></pre>

	<ExampleFrame title="Icon leading and trailing">
		<Button iconLeading={Mail01}>Inbox</Button>
		<Button iconLeading={Settings01} color="secondary">Settings</Button>
		<Button iconTrailing={ChevronDown} color="tertiary">More</Button>
	</ExampleFrame>

	<h3 id="iconsource" class="mt-6 text-md font-semibold text-primary">IconSource</h3>
	<p class="mt-2 text-tertiary">
		<code class="text-secondary">IconSource</code>
		is either a Svelte icon component or a snippet. Components accept
		<code class="text-secondary">class</code>
		and
		<code class="text-secondary">data-icon</code>. Use
		<code class="text-secondary">isIconComponent</code>
		to tell them apart.
	</p>

	<h3 id="data-icon" class="mt-6 text-md font-semibold text-primary">data-icon</h3>
	<p class="mt-2 text-tertiary">
		Parents pass
		<code class="text-secondary">data-icon</code>
		(
		<code class="text-secondary">leading</code>,
		<code class="text-secondary">trailing</code>,
		<code class="text-secondary">loading</code>
		) onto icon components. Snippets must put
		<code class="text-secondary">data-icon</code>
		on the rendered SVG themselves.
	</p>
	<pre
		class="mt-3 overflow-x-auto rounded-xl border border-secondary bg-secondary p-4 text-sm text-secondary"><code
			>{`{#snippet customIcon()}
	<svg data-icon="leading" class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
		<circle cx="12" cy="12" r="10" />
	</svg>
{/snippet}

<Button iconLeading={customIcon}>Custom</Button>`}</code
		></pre>

	<ExampleFrame title="Snippet IconSource">
		<Button iconLeading={customIcon}>Custom snippet</Button>
	</ExampleFrame>

	<h2 id="styling-untitled-ui-icons" class="mt-10 text-lg font-semibold text-primary">
		Styling Untitled UI Icons
	</h2>
	<p class="mt-3 text-tertiary">
		Wrappers accept standard SVG attributes. Size and color with utility classes (
		<code class="text-secondary">size-5</code>,
		<code class="text-secondary">text-fg-secondary</code>).
	</p>

	<h2 id="sample-icons" class="mt-10 text-lg font-semibold text-primary">Sample icons</h2>
	<p class="mt-3 text-tertiary">
		A subset of the generated set.
		<code class="text-secondary">HelpCircle</code>
		and
		<code class="text-secondary">PlaceholderIcon</code>
		stay as local aliases; regenerate wrappers with
		<code class="text-secondary">node scripts/generate-icons.mjs</code>.
	</p>
	<ExampleFrame center={false}>
		<input
			bind:value={query}
			type="search"
			placeholder="Filter sample icons"
			aria-label="Filter sample icons"
			class="w-full max-w-sm rounded-lg border border-primary bg-primary px-3 py-2 text-sm text-primary outline-focus-ring"
		/>
		<div class="flex flex-wrap gap-3">
			{#each matches as item (item.name)}
				{@const Icon = item.icon}
				<div class="flex w-24 flex-col items-center gap-2">
					<Icon class="size-6 text-fg-secondary" />
					<span class="text-center text-xs text-tertiary">{item.name}</span>
				</div>
			{/each}
		</div>
	</ExampleFrame>
</section>

<Faq
	items={[
		{
			question: 'What are Untitled UI Icons?',
			answer:
				'A clean, consistent line icon set designed for modern UI. Facade UI wraps the free line style as Svelte components.'
		},
		{
			question: 'Are Untitled UI Icons free?',
			answer:
				'The free line style can be used in unlimited personal and commercial projects. Facade UI does not ship Untitled UI Icons PRO (duocolor, duotone, solid).'
		},
		{
			question: 'Can I customize the color and size of the icons?',
			answer:
				'Yes. Use text and size utilities (text-brand-secondary, size-6). Pass class and standard SVG attributes to the wrapper.'
		},
		{
			question: 'Do I need to import icons individually to optimize bundle size?',
			answer:
				'Not with Vite. Named imports from $lib/icons tree-shake. Avoid importing the React package @untitledui/icons.'
		},
		{
			question: 'How do I pass an icon to Button?',
			answer:
				'Pass a component to iconLeading or iconTrailing, or a snippet whose SVG has data-icon.'
		}
	]}
/>
