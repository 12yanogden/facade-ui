<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLLabelAttributes } from 'svelte/elements';
	import { Tooltip } from '$lib/components/base/tooltip';
	import HelpCircle from '$lib/icons/help-circle.svelte';
	import { cx } from '$lib/utils/cx';

	let {
		isInvalid,
		isRequired,
		tooltip,
		tooltipDescription,
		children,
		class: className,
		...rest
	}: HTMLLabelAttributes & {
		isInvalid?: boolean;
		isRequired?: boolean;
		tooltip?: string;
		tooltipDescription?: string;
		children?: Snippet;
	} = $props();
</script>

<label
	data-label="true"
	class={cx(
		'flex cursor-default items-center gap-0.5 text-sm font-medium text-secondary',
		className
	)}
	{...rest}
>
	{@render children?.()}
	<span
		class={cx(
			'hidden text-brand-tertiary',
			isRequired && 'block',
			typeof isRequired === 'undefined' && 'group-required:block',
			isInvalid && 'text-error-primary',
			typeof isInvalid === 'undefined' && 'group-invalid:text-error-primary'
		)}
	>
		*
	</span>
	{#if tooltip}
		<Tooltip title={tooltip} description={tooltipDescription}>
			{#snippet child({ props })}
				<button
					{...props}
					type="button"
					class="cursor-pointer text-fg-quaternary transition duration-200 hover:text-fg-quaternary_hover focus:text-fg-quaternary_hover"
					aria-label={tooltip}
				>
					<HelpCircle data-icon="help" class="size-4" />
				</button>
			{/snippet}
		</Tooltip>
	{/if}
</label>
