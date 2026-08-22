<script lang="ts">
	import {
		CircleProgressBar,
		ProgressBar,
		ProgressBarCircle,
		ProgressBarHalfCircle,
		type ProgressCircleSize
	} from '$lib/components/base/progress-indicators';
	import Preview from '$lib/docs/preview.svelte';

	const circleSizes: ProgressCircleSize[] = ['xxs', 'xs', 'sm'];
</script>

<svelte:head>
	<title>Progress indicators — Facade UI</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<h1 class="text-display-sm font-semibold text-primary">Progress indicators</h1>
	<p class="mt-4 text-tertiary">
		Untitled UI progress bars and circles. Bars support
		<code class="text-secondary">right</code>,
		<code class="text-secondary">bottom</code>,
		<code class="text-secondary">top-floating</code>, and
		<code class="text-secondary">bottom-floating</code>
		labels.
	</p>

	<h2 class="mt-10 text-lg font-semibold text-primary">Default</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Default">
			<div class="w-full max-w-xs">
				<ProgressBar value={40} />
			</div>
		</Preview>
		<Preview title="Default" dark={true}>
			<div class="w-full max-w-xs">
				<ProgressBar value={40} />
			</div>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Text right</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Text right">
			<div class="w-full max-w-xs">
				<ProgressBar value={40} labelPosition="right" />
			</div>
		</Preview>
		<Preview title="Text right" dark={true}>
			<div class="w-full max-w-xs">
				<ProgressBar value={40} labelPosition="right" />
			</div>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Text bottom</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Text bottom">
			<div class="w-full max-w-xs">
				<ProgressBar value={40} labelPosition="bottom" />
			</div>
		</Preview>
		<Preview title="Text bottom" dark={true}>
			<div class="w-full max-w-xs">
				<ProgressBar value={40} labelPosition="bottom" />
			</div>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Text top floating</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Text top floating">
			<div class="w-full max-w-xs pt-12">
				<ProgressBar value={40} labelPosition="top-floating" />
			</div>
		</Preview>
		<Preview title="Text top floating" dark={true}>
			<div class="w-full max-w-xs pt-12">
				<ProgressBar value={40} labelPosition="top-floating" />
			</div>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Text bottom floating</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Text bottom floating">
			<div class="w-full max-w-xs pb-12">
				<ProgressBar value={40} labelPosition="bottom-floating" />
			</div>
		</Preview>
		<Preview title="Text bottom floating" dark={true}>
			<div class="w-full max-w-xs pb-12">
				<ProgressBar value={40} labelPosition="bottom-floating" />
			</div>
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Circle</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Circle">
			{#each circleSizes as size (size)}
				<ProgressBarCircle {size} value={40} />
			{/each}
		</Preview>
		<Preview title="Circle" dark={true}>
			{#each circleSizes as size (size)}
				<ProgressBarCircle {size} value={40} />
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Circle with label</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Circle with label">
			<ProgressBarCircle size="xxs" label="Users" value={40} />
			<ProgressBarCircle size="xs" label="Active users" value={40} />
			<ProgressBarCircle size="sm" label="Active users" value={40} />
		</Preview>
		<Preview title="Circle with label" dark={true}>
			<ProgressBarCircle size="xxs" label="Users" value={40} />
			<ProgressBarCircle size="xs" label="Active users" value={40} />
			<ProgressBarCircle size="sm" label="Active users" value={40} />
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Half circle</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Half circle">
			{#each circleSizes as size (size)}
				<ProgressBarHalfCircle {size} value={40} />
			{/each}
		</Preview>
		<Preview title="Half circle" dark={true}>
			{#each circleSizes as size (size)}
				<ProgressBarHalfCircle {size} value={40} />
			{/each}
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Half circle with label</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Half circle with label">
			<ProgressBarHalfCircle size="xxs" label="Users" value={40} />
			<ProgressBarHalfCircle size="xs" label="Active users" value={40} />
			<ProgressBarHalfCircle size="sm" label="Active users" value={40} />
		</Preview>
		<Preview title="Half circle with label" dark={true}>
			<ProgressBarHalfCircle size="xxs" label="Users" value={40} />
			<ProgressBarHalfCircle size="xs" label="Active users" value={40} />
			<ProgressBarHalfCircle size="sm" label="Active users" value={40} />
		</Preview>
	</div>

	<h2 class="mt-10 text-lg font-semibold text-primary">Simple circle</h2>
	<div class="mt-4 flex flex-col gap-4">
		<Preview title="Simple circle">
			<CircleProgressBar value={40} />
		</Preview>
		<Preview title="Simple circle" dark={true}>
			<CircleProgressBar value={40} />
		</Preview>
	</div>
</div>
