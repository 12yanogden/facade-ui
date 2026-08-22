import { describe, expect, it } from 'vitest';
import { styles } from './radio-buttons.styles';

describe('radio button styles', () => {
	it('defines Untitled UI size keys', () => {
		expect(styles.sizes).toHaveProperty('sm');
		expect(styles.sizes).toHaveProperty('md');
	});

	it('keeps Untitled UI box tokens', () => {
		expect(styles.common.box).toContain('rounded-full');
		expect(styles.common.box).toContain('data-checked:bg-brand-solid');
	});
});
