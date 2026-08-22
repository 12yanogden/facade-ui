<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { HintText, Label } from '$lib/components/base/form';
	import { cx } from '$lib/utils/cx';
	import { sortCx } from '$lib/utils/sort-cx';
	import type { InputSize } from './input.styles';
	import TextField from './text-field.svelte';

	const uid = $props.id();

	let {
		size = 'md',
		prefix,
		leadingAddon,
		trailingAddon,
		label,
		hint,
		hideRequiredIndicator,
		isDisabled,
		isInvalid,
		isRequired,
		class: className,
		children,
		id,
		...rest
	}: HTMLAttributes<HTMLDivElement> & {
		size?: InputSize;
		prefix?: string;
		leadingAddon?: Snippet;
		trailingAddon?: Snippet;
		label?: string | Snippet;
		hint?: string | Snippet;
		hideRequiredIndicator?: boolean;
		isDisabled?: boolean;
		isInvalid?: boolean;
		isRequired?: boolean;
		children?: Snippet;
	} = $props();

	let hasLeading = $derived(Boolean(leadingAddon));
	let hasTrailing = $derived(Boolean(trailingAddon));
	let showRequired = $derived(hideRequiredIndicator ? false : isRequired);
	let inputId = $derived(id ?? `${uid}-input`);

	let paddings = $derived.by(() =>
		sortCx({
			sm: {
				input: cx(
					hasLeading && 'group-has-[&>select]:pr-9 group-has-[&>select]:pl-2',
					hasTrailing &&
						(prefix
							? 'group-has-[&>select]:pr-6 group-has-[&>select]:pl-0'
							: 'group-has-[&>select]:pr-6 group-has-[&>select]:pl-3')
				),
				leadingText: 'pr-1.5 pl-3'
			},
			md: {
				input: cx(
					hasLeading && 'group-has-[&>select]:pr-9 group-has-[&>select]:pl-2.5',
					hasTrailing &&
						(prefix
							? 'group-has-[&>select]:pr-6 group-has-[&>select]:pl-0'
							: 'group-has-[&>select]:pr-6 group-has-[&>select]:pl-3')
				),
				leadingText: 'pr-2 pl-3'
			},
			lg: {
				input: cx(
					hasLeading && 'group-has-[&>select]:pr-9.5 group-has-[&>select]:pl-3',
					hasTrailing &&
						(prefix
							? 'group-has-[&>select]:pr-6 group-has-[&>select]:pl-0'
							: 'group-has-[&>select]:pr-6 group-has-[&>select]:pl-3')
				),
				leadingText: 'pr-2 pl-3.5'
			}
		})
	);
</script>

<TextField
	{...rest}
	{size}
	{inputId}
	{isDisabled}
	{isInvalid}
	{isRequired}
	class={className}
	aria-label={typeof label === 'string' ? label : undefined}
	inputClassName={cx(paddings[size].input)}
	tooltipClassName={cx(hasTrailing && !hasLeading && 'group-has-[&>select]:right-0')}
	wrapperClassName={cx(
		'z-10',
		hasLeading && 'rounded-l-none',
		hasTrailing && 'rounded-r-none',
		'group-has-[&>select]:bg-transparent group-has-[&>select]:shadow-none group-has-[&>select]:ring-0 group-has-[&>select]:focus-within:ring-0'
	)}
>
	{#if label}
		<Label for={inputId} isRequired={showRequired} {isInvalid}>
			{#if typeof label === 'string'}
				{label}
			{:else}
				{@render label()}
			{/if}
		</Label>
	{/if}

	<div
		data-input-size={size}
		class={cx(
			'group relative flex h-max w-full flex-row justify-center rounded-lg bg-primary transition-all duration-100 ease-linear',
			'has-[&>select]:shadow-xs has-[&>select]:ring-1 has-[&>select]:ring-border-primary has-[&>select]:ring-inset has-[&>select]:has-[input:focus]:ring-2 has-[&>select]:has-[input:focus]:ring-border-brand',
			isDisabled && 'cursor-not-allowed',
			isInvalid &&
				'has-[&>select]:ring-border-error_subtle has-[&>select]:has-[input:focus]:ring-border-error'
		)}
	>
		{#if leadingAddon}
			<section data-leading={hasLeading || undefined} class="group-disabled:opacity-50">
				{@render leadingAddon()}
			</section>
		{/if}

		{#if prefix}
			<span class={cx('my-auto grow group-disabled:opacity-50', paddings[size].leadingText)}>
				<p class={cx('text-md text-tertiary', size === 'sm' && 'text-sm')}>{prefix}</p>
			</span>
		{/if}

		{@render children?.()}

		{#if trailingAddon}
			<section data-trailing={hasTrailing || undefined} class="group-disabled:opacity-50">
				{@render trailingAddon()}
			</section>
		{/if}
	</div>

	{#if hint}
		<HintText {isInvalid} class={cx(size === 'sm' && 'text-xs')}>
			{#if typeof hint === 'string'}
				{hint}
			{:else}
				{@render hint()}
			{/if}
		</HintText>
	{/if}
</TextField>
