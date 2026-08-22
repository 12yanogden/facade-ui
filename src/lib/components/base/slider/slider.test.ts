import { describe, expect, it } from 'vitest';
import { styles, trackStyles } from './slider.styles';

describe('slider styles', () => {
	it('defines Untitled UI label positions', () => {
		expect(styles).toHaveProperty('default');
		expect(styles).toHaveProperty('bottom');
		expect(styles).toHaveProperty('top-floating');
	});

	it('keeps Untitled UI track tokens', () => {
		expect(trackStyles.root).toContain('relative h-6 w-full');
		expect(trackStyles.rail).toContain('bg-quaternary');
		expect(trackStyles.fill).toContain('bg-brand-solid');
		expect(trackStyles.thumb).toContain('bg-slider-handle-bg');
		expect(trackStyles.thumb).toContain('ring-slider-handle-border');
	});
});
