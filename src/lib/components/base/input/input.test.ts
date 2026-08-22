import { describe, expect, it } from 'vitest';
import { styles } from './input.styles';

describe('input styles', () => {
	it('defines Untitled UI size keys', () => {
		expect(styles.sizes).toHaveProperty('sm');
		expect(styles.sizes).toHaveProperty('md');
		expect(styles.sizes).toHaveProperty('lg');
	});

	it('keeps leading and trailing padding tokens', () => {
		expect(styles.sizes.sm.leading).toContain('pl-9');
		expect(styles.sizes.md.leading).toContain('pl-10');
		expect(styles.sizes.lg.leading).toContain('pl-10.5');
	});
});
