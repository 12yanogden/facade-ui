<script lang="ts">
	import { Button } from '$lib/components/base/buttons';
	import Preview from '$lib/docs/preview.svelte';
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

	let lightQuery = $state('');
	let darkQuery = $state('');

	let lightMatches = $derived(
		samples.filter((item) => item.name.toLowerCase().includes(lightQuery.trim().toLowerCase()))
	);
	let darkMatches = $derived(
		samples.filter((item) => item.name.toLowerCase().includes(darkQuery.trim().toLowerCase()))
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

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Icons</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI free line icons, wrapped as Svelte 5 components. Import PascalCase names from
		<code class="text-secondary">$lib/icons</code>
		— the same names as Untitled React (
		<code class="text-secondary">Mail01</code>,
		<code class="text-secondary">ChevronDown</code>
		).
		<code class="text-secondary">@untitledui/icons</code>
		is React and must never be imported at runtime.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Import PascalCase names</h2>
	<p class="mt-2 text-tertiary">
		Pass a wrapper as
		<code class="text-secondary">iconLeading</code>
		/
		<code class="text-secondary">iconTrailing</code>
		on Button and other
		<code class="text-secondary">IconSource</code>
		props.
	</p>
	<pre
		class="mt-3 overflow-x-auto rounded-xl border border-secondary bg-secondary p-4 text-sm text-secondary"><code
			>{`import { Mail01 } from '$lib/icons';

<Button iconLeading={Mail01}>Inbox</Button>`}</code
		></pre>

	<div class="mt-4 flex flex-col gap-4">
		<Preview title="iconLeading">
			<Button iconLeading={Mail01}>Inbox</Button>
			<Button iconLeading={Settings01} color="secondary">Settings</Button>
			<Button iconTrailing={ChevronDown} color="tertiary">More</Button>
		</Preview>
		<Preview title="iconLeading" dark={true}>
			<Button iconLeading={Mail01}>Inbox</Button>
			<Button iconLeading={Settings01} color="secondary">Settings</Button>
			<Button iconTrailing={ChevronDown} color="tertiary">More</Button>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">IconSource</h2>
	<p class="mt-2 text-tertiary">
		<code class="text-secondary">IconSource</code>
		is either a Svelte icon component (
		<code class="text-secondary">Component&lt;IconProps&gt;</code>
		) or a snippet. Components accept
		<code class="text-secondary">class</code>
		and
		<code class="text-secondary">data-icon</code>. Use
		<code class="text-secondary">isIconComponent</code>
		to tell them apart.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">data-icon</h2>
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

	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Snippet IconSource">
			<Button iconLeading={customIcon}>Custom snippet</Button>
		</Preview>
		<Preview title="Snippet IconSource" dark={true}>
			<Button iconLeading={customIcon}>Custom snippet</Button>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Sample icons</h2>
	<p class="mt-2 text-tertiary">
		A subset of the generated set. Filter each preview independently.
		<code class="text-secondary">HelpCircle</code>
		and
		<code class="text-secondary">PlaceholderIcon</code>
		stay as local aliases; regenerate wrappers with
		<code class="text-secondary">node scripts/generate-icons.mjs</code>.
	</p>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Sample icons">
			<input
				bind:value={lightQuery}
				type="search"
				placeholder="Filter sample icons"
				aria-label="Filter sample icons"
				class="w-full max-w-sm rounded-lg border border-primary bg-primary px-3 py-2 text-sm text-primary outline-focus-ring"
			/>
			{#each lightMatches as item (item.name)}
				{@const Icon = item.icon}
				<div class="flex w-24 flex-col items-center gap-2">
					<Icon class="size-6 text-fg-secondary" />
					<span class="text-center text-xs text-tertiary">{item.name}</span>
				</div>
			{/each}
		</Preview>
		<Preview title="Sample icons" dark={true}>
			<input
				bind:value={darkQuery}
				type="search"
				placeholder="Filter sample icons"
				aria-label="Filter sample icons"
				class="w-full max-w-sm rounded-lg border border-primary bg-primary px-3 py-2 text-sm text-primary outline-focus-ring"
			/>
			{#each darkMatches as item (item.name)}
				{@const Icon = item.icon}
				<div class="flex w-24 flex-col items-center gap-2">
					<Icon class="size-6 text-fg-secondary" />
					<span class="text-center text-xs text-tertiary">{item.name}</span>
				</div>
			{/each}
		</Preview>
	</div>
</div>
