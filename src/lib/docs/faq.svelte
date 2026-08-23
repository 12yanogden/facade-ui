<script lang="ts">
	import type { Snippet } from 'svelte';
	import { slugifyHeading } from './catalog';

	export type FaqItem = {
		question: string;
		answer: string | Snippet;
	};

	let { items }: { items: FaqItem[] } = $props();
</script>

<section class="mt-16" aria-labelledby="faqs">
	<h2 id="faqs" class="text-lg font-semibold text-primary">FAQs</h2>
	<p class="mt-2 text-tertiary">Common questions about this page.</p>

	<dl class="mt-8 divide-y divide-secondary border-t border-secondary">
		{#each items as item (item.question)}
			{@const id = `faq-${slugifyHeading(item.question)}`}
			<div class="py-6">
				<dt>
					<h3 {id} class="text-md font-semibold text-primary">{item.question}</h3>
				</dt>
				<dd class="mt-2 text-md text-tertiary">
					{#if typeof item.answer === 'string'}
						{item.answer}
					{:else}
						{@render item.answer()}
					{/if}
				</dd>
			</div>
		{/each}
	</dl>
</section>
