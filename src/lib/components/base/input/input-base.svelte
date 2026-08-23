<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { Tooltip } from '$lib/components/base/tooltip';
	import HelpCircle from '$lib/icons/help-circle.svelte';
	import type { IconSource } from '$lib/icons/types';
	import { isIconComponent } from '$lib/icons/types';
	import { cx } from '$lib/utils/cx';
	import { styles, type InputSize } from './input.styles';
	import { getTextFieldContext } from './text-field-context';

	const uid = $props.id();

	let {
		size = 'md',
		isInvalid,
		isDisabled,
		isRequired,
		icon,
		tooltip,
		shortcut,
		iconClassName,
		inputClassName,
		wrapperClassName,
		tooltipClassName,
		type = 'text',
		placeholder,
		value = $bindable(''),
		id,
		class: _className,
		disabled: _disabled,
		required: _required,
		...rest
	}: Omit<HTMLInputAttributes, 'size'> & {
		size?: InputSize;
		isInvalid?: boolean;
		isDisabled?: boolean;
		isRequired?: boolean;
		icon?: IconSource;
		tooltip?: string;
		shortcut?: string | boolean;
		iconClassName?: string;
		inputClassName?: string;
		wrapperClassName?: string;
		tooltipClassName?: string;
		value?: string;
	} = $props();

	const context = getTextFieldContext();

	let inputSize = $derived(context.size || size);
	let disabled = $derived(Boolean(isDisabled || context.isDisabled));
	let invalid = $derived(Boolean(isInvalid || context.isInvalid));
	let required = $derived(Boolean(isRequired || context.isRequired));
	let hasLeadingIcon = $derived(Boolean(icon));
	let hasTrailingIcon = $derived(Boolean(tooltip || invalid));
	let isPassword = $derived(type === 'password');
	let isPasswordVisible = $state(false);
	let resolvedType = $derived(isPassword && isPasswordVisible ? 'text' : type);
	let inputId = $derived(id ?? context.inputId ?? `${uid}-input`);
	let sizeStyles = $derived(styles.sizes[inputSize]);

	let wrapperClass = $derived(
		cx(
			styles.common.wrapper,
			!disabled && !invalid && 'focus-within:ring-2 focus-within:ring-brand',
			disabled && 'cursor-not-allowed opacity-50',
			invalid && 'ring-error_subtle',
			invalid && 'focus-within:ring-2 focus-within:ring-error',
			context.wrapperClassName,
			wrapperClassName
		)
	);

	let fieldClass = $derived(
		cx(
			styles.common.input,
			sizeStyles.root,
			hasLeadingIcon && sizeStyles.leading,
			hasTrailingIcon && sizeStyles.trailing,
			context.inputClassName,
			inputClassName
		)
	);
</script>

<div class={wrapperClass} data-invalid={invalid || undefined} data-disabled={disabled || undefined}>
	{#if icon}
		{#if isIconComponent(icon)}
			{@const Icon = icon}
			<Icon
				data-icon="leading"
				class={cx(
					styles.common.iconLeading,
					sizeStyles.iconLeading,
					context.iconClassName,
					iconClassName
				)}
			/>
		{:else}
			<span
				class={cx(
					styles.common.iconLeading,
					sizeStyles.iconLeading,
					context.iconClassName,
					iconClassName
				)}
			>
				{@render icon()}
			</span>
		{/if}
	{/if}

	<input
		{...rest}
		id={inputId}
		bind:value
		type={resolvedType}
		{placeholder}
		{disabled}
		{required}
		aria-invalid={invalid || undefined}
		class={fieldClass}
	/>

	{#if tooltip && !isPassword}
		<Tooltip title={tooltip}>
			{#snippet child({ props })}
				<button
					{...props}
					type="button"
					class={cx(
						styles.common.tooltip,
						invalid && 'hidden',
						sizeStyles.iconTrailing,
						context.tooltipClassName,
						tooltipClassName
					)}
					aria-label={tooltip}
				>
					<HelpCircle data-icon="help" class="size-4 stroke-[2.25px]" />
				</button>
			{/snippet}
		</Tooltip>
	{/if}

	{#if !isPassword}
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			data-icon="invalid"
			class={cx(
				styles.common.invalidIcon,
				invalid && 'block',
				sizeStyles.iconTrailing,
				context.tooltipClassName,
				tooltipClassName
			)}
		>
			<circle cx="12" cy="12" r="10" />
			<path d="M12 16v-4" />
			<path d="M12 8h.01" />
		</svg>
	{/if}

	{#if isPassword}
		<button
			type="button"
			aria-label="Toggle password visibility"
			aria-pressed={isPasswordVisible}
			onclick={() => (isPasswordVisible = !isPasswordVisible)}
			class={cx(styles.common.passwordButton, sizeStyles.iconTrailing)}
		>
			{#if isPasswordVisible}
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="size-4 stroke-[2.25px]"
					data-icon="eye-off"
				>
					<path
						d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"
					/>
					<path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
					<path
						d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"
					/>
					<path d="m2 2 20 20" />
				</svg>
			{:else}
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="size-4 stroke-[2.25px]"
					data-icon="eye"
				>
					<path
						d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"
					/>
					<circle cx="12" cy="12" r="3" />
				</svg>
			{/if}
		</button>
	{/if}

	{#if shortcut}
		<div class={cx(styles.common.shortcutWrap, sizeStyles.shortcut)}>
			<span aria-hidden="true" class={styles.common.shortcutKey}>
				{typeof shortcut === 'string' ? shortcut : '⌘K'}
			</span>
		</div>
	{/if}
</div>
