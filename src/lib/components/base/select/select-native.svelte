<script lang="ts">
	import type { HTMLSelectAttributes } from 'svelte/elements';
	import { HintText, Label } from '$lib/components/base/form';
	import { cx } from '$lib/utils/cx';
	import ChevronDown from './chevron-down.svelte';
	import { nativeSizes, styles, type SelectSize } from './select.styles';

	const uid = $props.id();

	let {
		value = $bindable(''),
		label,
		hint,
		options = [],
		size = 'md',
		isDisabled = false,
		isInvalid = false,
		isRequired = false,
		class: className,
		selectClassName,
		id,
		disabled: _disabled,
		required: _required,
		...rest
	}: Omit<HTMLSelectAttributes, 'size' | 'class'> & {
		value?: string;
		label?: string;
		hint?: string;
		options?: { label: string; value: string; disabled?: boolean }[];
		size?: SelectSize;
		isDisabled?: boolean;
		isInvalid?: boolean;
		isRequired?: boolean;
		class?: string;
		selectClassName?: string;
	} = $props();

	let selectId = $derived(id ?? `${uid}-native`);
	let hintId = $derived(`${uid}-hint`);
</script>

<div class={cx('w-full in-data-input-wrapper:w-max', className)}>
	{#if label}
		<Label for={selectId} {isRequired} {isInvalid} class="mb-1.5">
			{label}
		</Label>
	{/if}

	<div class="relative grid w-full items-center">
		<select
			{...rest}
			id={selectId}
			bind:value
			disabled={isDisabled}
			required={isRequired}
			aria-describedby={hint ? hintId : undefined}
			aria-invalid={isInvalid ? true : undefined}
			class={cx(
				styles.common.native,
				nativeSizes[size].root,
				'in-data-input-wrapper:flex in-data-input-wrapper:h-full in-data-input-wrapper:gap-1 in-data-input-wrapper:bg-inherit in-data-input-wrapper:px-3 in-data-input-wrapper:py-2 in-data-input-wrapper:font-normal in-data-input-wrapper:text-tertiary in-data-input-wrapper:shadow-none in-data-input-wrapper:ring-transparent in-data-input-wrapper:in-data-[size=sm]:text-sm',
				'in-data-input-wrapper:group-disabled:pointer-events-none in-data-input-wrapper:group-disabled:cursor-not-allowed in-data-input-wrapper:group-disabled:bg-transparent',
				'in-data-input-wrapper:in-data-leading:rounded-r-none in-data-input-wrapper:in-data-trailing:rounded-l-none in-data-input-wrapper:in-data-[input-size=lg]:py-2.5 in-data-input-wrapper:in-data-[input-size=md]:py-2 in-data-input-wrapper:in-data-[input-size=md]:pl-3 in-data-input-wrapper:in-data-[input-size=sm]:text-sm',
				'in-data-input-wrapper:in-data-leading:pr-4.5 in-data-input-wrapper:in-data-leading:in-data-[input-size=lg]:pl-3.5 in-data-input-wrapper:in-data-leading:in-data-[input-size=md]:pr-4.5 in-data-input-wrapper:in-data-leading:in-data-[input-size=md]:pl-3 in-data-input-wrapper:in-data-leading:in-data-[input-size=sm]:pr-3.5',
				'in-data-input-wrapper:in-data-trailing:in-data-[input-size=lg]:pr-8 in-data-input-wrapper:in-data-trailing:in-data-[input-size=md]:pr-7.5 in-data-input-wrapper:in-data-trailing:in-data-[input-size=sm]:pr-6.5',
				selectClassName
			)}
		>
			{#each options as option (option.value)}
				<option value={option.value} disabled={option.disabled}>{option.label}</option>
			{/each}
		</select>

		<ChevronDown
			class={cx(
				styles.common.nativeIcon,
				nativeSizes[size].icon,
				'in-data-input-wrapper:right-0 in-data-input-wrapper:size-4 in-data-input-wrapper:stroke-[2.625px]',
				'in-data-input-wrapper:in-data-trailing:in-data-[input-size=md]:right-3 in-data-input-wrapper:in-data-trailing:in-data-[input-size=sm]:right-3'
			)}
		/>
	</div>

	{#if hint}
		<HintText {isInvalid} class="mt-2" id={hintId}>
			{hint}
		</HintText>
	{/if}
</div>
