import { describe, expect, it } from 'vitest';
import { styles } from './toggle.styles';

describe('toggle styles', () => {
	it('defines Untitled UI size keys', () => {
		expect(styles.sizes).toHaveProperty('sm');
		expect(styles.sizes).toHaveProperty('md');
	});

	it('keeps Untitled UI track tokens', () => {
		expect(styles.common.track).toContain('bg-tertiary');
		expect(styles.common.track).toContain('data-checked:bg-brand-solid');
	});
});
