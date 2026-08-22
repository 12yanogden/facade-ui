import { describe, expect, it } from 'vitest';
import { styles } from './textarea.styles';

describe('textarea styles', () => {
	it('defines Untitled UI size keys', () => {
		expect(styles.sizes).toHaveProperty('sm');
		expect(styles.sizes).toHaveProperty('md');
	});
});
