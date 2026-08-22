<script lang="ts">
	import { Slider } from '$lib/components/base/slider';
	import Preview from '$lib/docs/preview.svelte';

	let single = $state(50);
	let range = $state([20, 70]);
	let bottom = $state(40);
	let floating = $state(65);
	let rangeFloating = $state([15, 55]);
</script>

<svelte:head>
	<title>Slider — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Slider</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI slider on Bits UI. Single
		<code class="text-secondary">bind:value</code>
		as a number, or a
		<code class="text-secondary">number[]</code>
		range, with label positions
		<code class="text-secondary">default</code>,
		<code class="text-secondary">bottom</code>, and
		<code class="text-secondary">top-floating</code>.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Single</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Single">
			<div class="w-full max-w-xs">
				<Slider bind:value={single} />
			</div>
		</Preview>
		<Preview title="Single" dark={true}>
			<div class="w-full max-w-xs">
				<Slider bind:value={single} />
			</div>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Range</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Range">
			<div class="w-full max-w-xs">
				<Slider bind:value={range} />
			</div>
		</Preview>
		<Preview title="Range" dark={true}>
			<div class="w-full max-w-xs">
				<Slider bind:value={range} />
			</div>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Bottom label</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Bottom label">
			<div class="w-full max-w-xs pb-8">
				<Slider bind:value={bottom} labelPosition="bottom" />
			</div>
		</Preview>
		<Preview title="Bottom label" dark={true}>
			<div class="w-full max-w-xs pb-8">
				<Slider bind:value={bottom} labelPosition="bottom" />
			</div>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Top floating</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Top floating">
			<div class="w-full max-w-xs pt-10">
				<Slider bind:value={floating} labelPosition="top-floating" />
			</div>
		</Preview>
		<Preview title="Top floating" dark={true}>
			<div class="w-full max-w-xs pt-10">
				<Slider bind:value={floating} labelPosition="top-floating" />
			</div>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Range with labels</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Range top floating">
			<div class="w-full max-w-xs pt-10">
				<Slider bind:value={rangeFloating} labelPosition="top-floating" />
			</div>
		</Preview>
		<Preview title="Range top floating" dark={true}>
			<div class="w-full max-w-xs pt-10">
				<Slider bind:value={rangeFloating} labelPosition="top-floating" />
			</div>
		</Preview>
	</div>
</div>
