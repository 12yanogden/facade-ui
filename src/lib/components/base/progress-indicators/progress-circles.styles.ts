import { sortCx } from '$lib/utils/sort-cx';
import type { ProgressCircleSize } from './progress-indicators.types';

export type { ProgressCircleSize };

/**
 * Untitled UI progress circle size tokens (MIT).
 * Ported from untitleduico/react `components/base/progress-indicators/progress-circles.tsx`.
 */
export const sizes = sortCx({
	xxs: {
		strokeWidth: 6,
		radius: 29,
		valueClass: 'text-sm font-semibold text-primary',
		labelClass: 'text-xs font-medium text-tertiary',
		halfCircleTextPosition: 'absolute bottom-0.5 text-center'
	},
	xs: {
		strokeWidth: 16,
		radius: 72,
		valueClass: 'text-display-xs font-semibold text-primary',
		labelClass: 'text-xs font-medium text-tertiary',
		halfCircleTextPosition: 'absolute bottom-0.5 text-center'
	},
	sm: {
		strokeWidth: 20,
		radius: 90,
		valueClass: 'text-display-sm font-semibold text-primary',
		labelClass: 'text-xs font-medium text-tertiary',
		halfCircleTextPosition: 'absolute bottom-2 text-center'
	},
	md: {
		strokeWidth: 24,
		radius: 108,
		valueClass: 'text-display-md font-semibold text-primary',
		labelClass: 'text-sm font-medium text-tertiary',
		halfCircleTextPosition: 'absolute bottom-1 text-center'
	},
	lg: {
		strokeWidth: 28,
		radius: 126,
		valueClass: 'text-display-lg font-semibold text-primary',
		labelClass: 'text-sm font-medium text-tertiary',
		halfCircleTextPosition: 'absolute bottom-0 text-center'
	}
});
