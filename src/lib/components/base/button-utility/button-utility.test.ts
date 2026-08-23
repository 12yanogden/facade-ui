import { describe, expect, it } from 'vitest';
import { closeStyles, styles } from './button-utility.styles';

describe('button utility styles', () => {
	it('defines Untitled UI size keys', () => {
		expect(styles.sizes).toHaveProperty('xs');
		expect(styles.sizes).toHaveProperty('sm');
	});

	it('defines Untitled UI color keys', () => {
		expect(styles.colors).toHaveProperty('secondary');
		expect(styles.colors).toHaveProperty('tertiary');
	});
});

describe('close button styles', () => {
	it('defines Untitled UI size keys', () => {
		expect(closeStyles.sizes).toHaveProperty('xs');
		expect(closeStyles.sizes).toHaveProperty('sm');
		expect(closeStyles.sizes).toHaveProperty('md');
		expect(closeStyles.sizes).toHaveProperty('lg');
	});

	it('defines Untitled UI theme keys', () => {
		expect(closeStyles.themes).toHaveProperty('light');
		expect(closeStyles.themes).toHaveProperty('dark');
	});
});
