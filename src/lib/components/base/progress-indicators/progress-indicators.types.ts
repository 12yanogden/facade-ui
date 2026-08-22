export type ProgressBarLabelPosition = 'right' | 'bottom' | 'top-floating' | 'bottom-floating';

export type ProgressBarProps = {
	value: number;
	min?: number;
	max?: number;
	class?: string;
	progressClassName?: string;
	valueFormatter?: (value: number, valueInPercentage: number) => string | number;
};

export type ProgressBarWithTextProps = ProgressBarProps & {
	labelPosition?: ProgressBarLabelPosition;
};

export type ProgressCircleSize = 'xxs' | 'xs' | 'sm' | 'md' | 'lg';

export type ProgressCircleProps = {
	value: number;
	min?: number;
	max?: number;
	size: ProgressCircleSize;
	label?: string;
	valueFormatter?: (value: number, valueInPercentage: number) => string | number;
};
