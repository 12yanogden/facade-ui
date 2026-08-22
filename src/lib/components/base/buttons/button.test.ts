import { describe, expect, it } from 'vitest';
import { styles } from './button.styles';

describe('button styles', () => {
	it('defines Untitled UI size keys', () => {
		expect(styles.sizes).toHaveProperty('xs');
		expect(styles.sizes).toHaveProperty('sm');
		expect(styles.sizes).toHaveProperty('md');
		expect(styles.sizes).toHaveProperty('lg');
		expect(styles.sizes).toHaveProperty('xl');
	});

	it('defines Untitled UI color keys', () => {
		expect(styles.colors).toHaveProperty('primary');
		expect(styles.colors).toHaveProperty('link-destructive');
	});
});
