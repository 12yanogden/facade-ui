import { describe, expect, it } from 'vitest';
import { sizes } from './progress-circles.styles';

describe('progress circle styles', () => {
	it('defines Untitled UI size keys', () => {
		expect(sizes).toHaveProperty('xxs');
		expect(sizes).toHaveProperty('xs');
		expect(sizes).toHaveProperty('sm');
		expect(sizes).toHaveProperty('md');
		expect(sizes).toHaveProperty('lg');
	});

	it('keeps Untitled UI circle tokens', () => {
		expect(sizes.xxs.radius).toBe(29);
		expect(sizes.lg.valueClass).toContain('text-display-lg');
		expect(sizes.sm.labelClass).toContain('text-tertiary');
	});
});
