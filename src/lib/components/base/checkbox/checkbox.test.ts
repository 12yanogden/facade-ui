import { describe, expect, it } from 'vitest';
import { styles } from './checkbox.styles';

describe('checkbox styles', () => {
	it('defines Untitled UI size keys', () => {
		expect(styles.sizes).toHaveProperty('sm');
		expect(styles.sizes).toHaveProperty('md');
	});

	it('keeps Untitled UI box tokens', () => {
		expect(styles.common.box).toContain('bg-primary');
		expect(styles.common.box).toContain('data-checked:bg-brand-solid');
	});
});
