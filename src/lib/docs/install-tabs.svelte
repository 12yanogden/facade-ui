<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cx } from '$lib/utils/cx';

	let {
		item,
		manual
	}: {
		item: string;
		manual?: Snippet;
	} = $props();

	let tab = $state<'cli' | 'manual'>('cli');
	let command = $derived(`npx facade-ui add ${item}`);
	let copied = $state(false);

	async function copyCommand() {
		if (!navigator.clipboard) return;
		await navigator.clipboard.writeText(command);
		copied = true;
		window.setTimeout(() => {
			copied = false;
		}, 2000);
	}
</script>

<section class="mt-10" aria-labelledby="installation">
	<h2 id="installation" class="text-lg font-semibold text-primary">Installation</h2>
	<p class="mt-2 text-tertiary">
		You can add this component using our CLI or manually:
	</p>

	<div class="mt-4 flex gap-1 rounded-lg bg-secondary p-1">
		<button
			type="button"
			class={cx(
				'rounded-md px-3 py-1.5 text-sm font-semibold',
				tab === 'cli' ? 'bg-primary text-primary shadow-xs' : 'text-tertiary hover:text-secondary'
			)}
			aria-pressed={tab === 'cli'}
			onclick={() => (tab = 'cli')}
		>
			CLI
		</button>
		<button
			type="button"
			class={cx(
				'rounded-md px-3 py-1.5 text-sm font-semibold',
				tab === 'manual'
					? 'bg-primary text-primary shadow-xs'
					: 'text-tertiary hover:text-secondary'
			)}
			aria-pressed={tab === 'manual'}
			onclick={() => (tab = 'manual')}
		>
			Manual
		</button>
	</div>

	{#if tab === 'cli'}
		<div
			class="mt-3 flex items-center justify-between gap-3 overflow-x-auto rounded-xl border border-secondary bg-secondary px-4 py-3"
		>
			<pre class="text-sm text-secondary"><code>{command}</code></pre>
			<button
				type="button"
				class="shrink-0 text-sm font-semibold text-brand-secondary"
				onclick={copyCommand}
			>
				{copied ? 'Copied' : 'Copy'}
			</button>
		</div>
	{:else if manual}
		<div class="mt-3">{@render manual()}</div>
	{:else}
		<div class="mt-3 rounded-xl border border-secondary bg-secondary p-4 text-sm text-tertiary">
			Copy the component files from this repo into your app, or add the registry URL:
			<pre class="mt-2 overflow-x-auto text-secondary"><code
					>npx shadcn-svelte@latest add https://&lt;docs-host&gt;/r/{item}.json</code
				></pre>
		</div>
	{/if}
</section>
