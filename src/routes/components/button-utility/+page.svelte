<script lang="ts">
	import {
		ButtonUtility,
		CloseButton,
		type ButtonUtilitySize,
		type CloseButtonSize
	} from '$lib/components/base/button-utility';
	import ExampleFrame from '$lib/docs/example-frame.svelte';
	import Faq from '$lib/docs/faq.svelte';
	import InstallTabs from '$lib/docs/install-tabs.svelte';
	import PageHeader from '$lib/docs/page-header.svelte';
	import { Mail01 } from '$lib/icons';

	const utilitySizes: ButtonUtilitySize[] = ['xs', 'sm'];
	const closeSizes: CloseButtonSize[] = ['xs', 'sm', 'md', 'lg'];

	let dismissible = $state(true);
	let dismissibleDark = $state(true);
</script>

<svelte:head>
	<title>Utility buttons — Facade UI</title>
</svelte:head>

<PageHeader
	title="Utility button components"
	copyText="npx facade-ui add button-utility"
	description="Free and open-source Svelte utility buttons built with Bits UI patterns and Tailwind CSS."
/>

<ExampleFrame>
	<ButtonUtility size="xs" icon={Mail01} tooltip="Send email" />
	<ButtonUtility icon={Mail01} tooltip="Send email" />
</ExampleFrame>

<InstallTabs item="button-utility" />

<section class="max-w-3xl">
	<h2 id="utility-button-examples" class="mt-10 text-lg font-semibold text-primary">
		Utility button examples
	</h2>
	<p class="mt-2 text-tertiary">
		Below are examples and variations of this utility button component:
	</p>
</section>

<ExampleFrame title="Secondary">
	<ButtonUtility size="xs" icon={Mail01} tooltip="Send email" />
	<ButtonUtility icon={Mail01} tooltip="Send email" />
</ExampleFrame>

<ExampleFrame title="Tertiary">
	<ButtonUtility color="tertiary" size="xs" icon={Mail01} tooltip="Send email" />
	<ButtonUtility color="tertiary" icon={Mail01} tooltip="Send email" />
</ExampleFrame>

<ExampleFrame title="Sizes">
	{#each utilitySizes as size (size)}
		<ButtonUtility {size} icon={Mail01} tooltip={size} />
	{/each}
</ExampleFrame>

<ExampleFrame title="Disabled">
	<ButtonUtility isDisabled icon={Mail01} tooltip="Send email" />
	<ButtonUtility isDisabled color="tertiary" icon={Mail01} tooltip="Send email" />
</ExampleFrame>

<ExampleFrame title="Close X">
	{#each closeSizes as size (size)}
		<CloseButton {size} />
	{/each}
	{#if dismissible}
		<div class="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2">
			<span class="text-sm text-secondary">Dismissible</span>
			<CloseButton
				size="xs"
				onclick={() => {
					dismissible = false;
				}}
			/>
		</div>
	{/if}
</ExampleFrame>

<ExampleFrame title="Close X dark">
	<div class="flex flex-wrap items-center gap-3 rounded-xl bg-brand-solid p-6">
		{#each closeSizes as size (size)}
			<CloseButton theme="dark" {size} />
		{/each}
		{#if dismissibleDark}
			<CloseButton
				theme="dark"
				size="xs"
				onclick={() => {
					dismissibleDark = false;
				}}
			/>
		{/if}
	</div>
</ExampleFrame>

<Faq
	items={[
		{
			question: 'What colors are available for utility buttons?',
			answer:
				'ButtonUtility supports secondary and tertiary. The default color is secondary. These are icon-only controls, not the full Button color set.'
		},
		{
			question: 'What sizes are available for utility buttons?',
			answer:
				'ButtonUtility supports xs and sm. CloseButton adds md and lg. The default size is sm.'
		},
		{
			question: 'How do I add a tooltip to a utility button?',
			answer:
				'Pass tooltip with the label text. The string is also used as aria-label. Use tooltipPlacement to move the overlay; the default is top.'
		},
		{
			question: 'How do I disable a utility button?',
			answer:
				'Set isDisabled. The button uses disabled styling and does not fire onclick. Link variants also stop navigation when href is set.'
		},
		{
			question: 'Can I use utility buttons for navigation?',
			answer:
				'Yes. Pass href to render an anchor that keeps utility-button styles. Use onclick for actions that are not navigation.'
		},
		{
			question: 'How do I use CloseButton?',
			answer:
				'Import CloseButton from the same package. It renders an X control. Handle dismiss with onclick. Set theme="dark" when the button sits on a brand or overlay background.'
		},
		{
			question: 'Can I use custom icons?',
			answer:
				'Pass a Svelte icon component or a snippet with data-icon to icon. Icons size to the button. Always provide tooltip or aria-label so the control stays accessible.'
		}
	]}
/>
