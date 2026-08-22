import { sortCx } from '$lib/utils/sort-cx';

export type ToggleSize = 'sm' | 'md';

/**
 * Untitled UI toggle class strings (MIT).
 * Ported from untitleduico/react `components/base/toggle/toggle.tsx`.
 */
export const styles = sortCx({
	common: {
		track: [
			'cursor-pointer rounded-full bg-tertiary ring-[0.5px] ring-secondary outline-focus-ring transition duration-150 ease-linear ring-inset',
			'data-checked:bg-brand-solid data-checked:group-hover:bg-brand-solid_hover',
			'bits-disabled:cursor-not-allowed bits-disabled:opacity-50',
			'group-focus-visible:outline-2 group-focus-visible:outline-offset-2'
		].join(' '),
		thumb: 'rounded-full bg-fg-white shadow-sm',
		slimTrack: 'ring-1 data-checked:ring-transparent',
		slimThumb:
			'shadow-xs border border-toggle-border data-checked:border-toggle-slim-border_pressed data-checked:group-hover:border-toggle-slim-border_pressed-hover'
	},
	sizes: {
		sm: {
			track: 'h-5 w-9 p-0.5',
			thumb: 'size-4 data-checked:translate-x-4',
			slimTrack: 'h-4 w-8',
			slimThumb: 'size-4 data-checked:translate-x-4',
			root: 'gap-2',
			textWrapper: '',
			label: 'text-sm font-medium',
			hint: 'text-sm'
		},
		md: {
			track: 'h-6 w-11 p-0.5',
			thumb: 'size-5 data-checked:translate-x-5',
			slimTrack: 'h-5 w-10',
			slimThumb: 'size-5 data-checked:translate-x-5',
			root: 'gap-3',
			textWrapper: 'gap-0.5',
			label: 'text-md font-medium',
			hint: 'text-md'
		}
	}
});

export const thumbTransition =
	'transform 0.15s ease-in-out, translate 0.15s ease-in-out, border-color 0.1s linear, background-color 0.1s linear';
