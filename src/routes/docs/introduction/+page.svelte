<script lang="ts">
	import Faq from '$lib/docs/faq.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
</script>

<svelte:head>
	<title>Introduction — Facade UI</title>
</svelte:head>

<PageHeader
	title="Introduction"
	badge={null}
	description="Welcome to Facade UI. This library is a collection of UI components based on Untitled UI—the world's largest Figma UI kit—ported to Svelte 5."
/>

<section class="max-w-3xl" aria-labelledby="what-is-facade-ui">
	<h2 id="what-is-facade-ui" class="mt-10 text-lg font-semibold text-primary">
		What is Facade UI?
	</h2>
	<p class="mt-3 text-tertiary">
		Facade UI is a collection of open-source Svelte 5 components built with Tailwind CSS v4.3 and
		Bits UI. Visual tokens stay 1:1 with Untitled UI. Behavior is rebuilt on Bits UI—not React Aria.
		Just copy, paste, and build.
	</p>
	<p class="mt-3 text-tertiary">
		Skip months of design and development with pixel-perfect, production-ready components. It's the
		starting point for SvelteKit apps that want Untitled UI's look without a React runtime.
	</p>

	<h2 id="tech-stack" class="mt-10 text-lg font-semibold text-primary">Tech stack</h2>
	<p class="mt-3 text-tertiary">We've kept the stack minimal so you can focus on building:</p>
	<ul class="mt-3 list-disc space-y-1 pl-5 text-tertiary">
		<li>Svelte 5 (runes) and SvelteKit</li>
		<li>Tailwind CSS v4.3</li>
		<li>TypeScript</li>
		<li>Bits UI</li>
	</ul>

	<h2 id="accessibility" class="mt-10 text-lg font-semibold text-primary">Accessibility</h2>
	<p class="mt-3 text-tertiary">
		Accessibility isn't optional—it's the baseline for any modern build. Interactive components use
		Bits UI primitives so focus, keyboard, and ARIA behavior stay consistent.
	</p>

	<h2 id="how-is-this-different-from-a-library" class="mt-10 text-lg font-semibold text-primary">
		How is this different from a library?
	</h2>
	<p class="mt-3 text-tertiary">
		Unlike traditional component libraries that you install as a dependency, Facade UI gives you the
		source code. When you add a component, its files are copied into your project. No vendor lock-in
		—you own the code and can modify it.
	</p>

	<h2 id="whats-in-scope" class="mt-10 text-lg font-semibold text-primary">What's in scope</h2>
	<p class="mt-3 text-tertiary">
		This port covers Untitled UI's free <strong class="font-semibold text-primary">base</strong> and
		<strong class="font-semibold text-primary">foundations</strong> components. Application UI,
		marketing sections, page examples, and PRO-licensed components (context menus, credit cards,
		illustrations, QR codes, radio groups, rich text, video players, dashboards) are out of scope.
	</p>

	<h2 id="next-steps" class="mt-10 text-lg font-semibold text-primary">Next steps</h2>
	<p class="mt-3 text-tertiary">
		Check out the
		<a href="/docs/install" class="font-semibold text-brand-secondary">installation guide</a>
		to get started, or browse
		<a href="/components" class="font-semibold text-brand-secondary">base components</a>.
	</p>
</section>

<Faq
	items={[
		{
			question: 'What is Facade UI?',
			answer:
				'Facade UI is a Svelte 5 port of Untitled UI’s free base and foundations components. Tokens stay 1:1 with Untitled UI. Interactive behavior uses Bits UI instead of React Aria.'
		},
		{
			question: 'Is Facade UI free and open-source?',
			answer:
				'Yes. The components in this repo follow Untitled UI’s MIT-licensed open-source set. You can use them in unlimited commercial projects. We do not ship Untitled UI PRO.'
		},
		{
			question: 'What tech stack does Facade UI use?',
			answer:
				'Svelte 5, SvelteKit, Tailwind CSS v4.3, TypeScript, and Bits UI. You own the copied source, so you can extend it without waiting on a third-party package.'
		},
		{
			question: 'Does this work with React?',
			answer:
				'No. Use Untitled UI React for React. Facade UI is Svelte-only—React Aria and @untitledui/icons cannot be imported at runtime.'
		},
		{
			question: 'Can I contribute?',
			answer:
				'Yes. Open an issue or pull request on the Facade UI GitHub repository. Keep new work inside the free base and foundations set.'
		}
	]}
/>
