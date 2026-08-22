export type DropdownPlacement =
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

export type DropdownSide = 'top' | 'right' | 'bottom' | 'left';
export type DropdownAlign = 'start' | 'center' | 'end';

export function placementToFloating(placement: DropdownPlacement): {
	side: DropdownSide;
	align: DropdownAlign;
} {
	const [sideToken, alignToken] = placement.split(' ') as [DropdownSide, string | undefined];
	const side: DropdownSide = sideToken ?? 'bottom';

	let align: DropdownAlign = 'center';
	if (alignToken === 'left' || alignToken === 'start' || alignToken === 'top') {
		align = 'start';
	} else if (alignToken === 'right' || alignToken === 'end' || alignToken === 'bottom') {
		align = 'end';
	}

	return { side, align };
}
