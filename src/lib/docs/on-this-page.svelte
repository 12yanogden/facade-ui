<script lang="ts">
	import { page } from '$app/state';
	import { cx } from '$lib/utils/cx';

	type Heading = { id: string; text: string; level: number };

	let headings = $state<Heading[]>([]);
	let activeId = $state('');

	function collectHeadings() {
		const root = document.getElementById('docs-article');
		if (!root) {
			headings = [];
			return;
		}

		const nodes = root.querySelectorAll('h2[id]');
		const seen = new Set<string>();
		headings = [...nodes]
			.map((node) => ({
				id: node.id,
				text: node.textContent?.trim() ?? '',
				level: 2
			}))
			.filter((heading) => {
				if (!heading.id || seen.has(heading.id)) return false;
				seen.add(heading.id);
				return true;
			});
		activeId = headings[0]?.id ?? '';
	}

	function syncActive(container: HTMLElement) {
		let current = headings[0]?.id ?? '';
		for (const heading of headings) {
			const el = document.getElementById(heading.id);
			if (!el) continue;
			if (el.getBoundingClientRect().top <= 120) current = heading.id;
		}
		if (!current && container.scrollTop > 0) {
			current = headings.at(-1)?.id ?? '';
		}
		activeId = current;
	}

	$effect(() => {
		void page.url.pathname;

		const frame = requestAnimationFrame(() => {
			collectHeadings();
			const container = document.getElementById('docs-scroll');
			if (container) syncActive(container);
		});

		const container = document.getElementById('docs-scroll');
		function onScroll() {
			if (container) syncActive(container);
		}
		container?.addEventListener('scroll', onScroll, { passive: true });

		return () => {
			cancelAnimationFrame(frame);
			container?.removeEventListener('scroll', onScroll);
		};
	});
</script>

{#if headings.length > 0}
	<nav aria-label="On this page" class="flex flex-col gap-3">
		<p class="text-xs font-semibold text-tertiary">On this page</p>
		<ul class="flex flex-col gap-2">
			{#each headings as heading (heading.id)}
				<li>
					<a
						href="#{heading.id}"
						class={cx(
							'block text-sm',
							heading.level === 3 && 'pl-3',
							activeId === heading.id ? 'font-semibold text-brand-secondary' : 'text-tertiary'
						)}
					>
						{heading.text}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
{/if}
