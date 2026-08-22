export type TooltipPlacement =
	| 'top'
	| 'bottom'
	| 'left'
	| 'right'
	| 'top left'
	| 'top right'
	| 'top start'
	| 'top end'
	| 'bottom left'
	| 'bottom right'
	| 'bottom start'
	| 'bottom end'
	| 'left top'
	| 'left bottom'
	| 'right top'
	| 'right bottom';

export type TooltipSide = 'top' | 'right' | 'bottom' | 'left';
export type TooltipAlign = 'start' | 'center' | 'end';

const LEFT_PLACEMENTS = new Set(['top left', 'top end', 'bottom left', 'bottom end']);
const RIGHT_PLACEMENTS = new Set(['top right', 'top start', 'bottom right', 'bottom start']);

/**
 * Map Untitled UI / React Aria placement strings to Bits UI side + align.
 * Cross-offset matches Untitled UI tooltip.tsx for corner placements.
 */
export function placementToFloating(placement: TooltipPlacement): {
	side: TooltipSide;
	align: TooltipAlign;
	alignOffset: number;
} {
	const [sideToken, alignToken] = placement.split(' ') as [TooltipSide, string | undefined];
	const side: TooltipSide = sideToken ?? 'top';

	let align: TooltipAlign = 'center';
	if (alignToken === 'left' || alignToken === 'start' || alignToken === 'top') {
		align = 'start';
	} else if (alignToken === 'right' || alignToken === 'end' || alignToken === 'bottom') {
		align = 'end';
	}

	const alignOffset = LEFT_PLACEMENTS.has(placement)
		? -12
		: RIGHT_PLACEMENTS.has(placement)
			? 12
			: 0;

	return { side, align, alignOffset };
}
