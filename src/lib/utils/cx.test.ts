import { describe, expect, it } from 'vitest';
import { cx } from './cx';
import { sortCx } from './sort-cx';

describe('cx', () => {
	it('merges conflicting Tailwind utilities', () => {
		expect(cx('p-2 p-4')).toBe('p-4');
	});

	it('keeps the last display type-scale class', () => {
		expect(cx('text-display-md text-display-lg')).toBe('text-display-lg');
	});

	it('concatenates unrelated classes', () => {
		expect(cx('bg-brand-solid', 'text-white')).toBe('bg-brand-solid text-white');
	});

	it('accepts clsx objects and arrays', () => {
		expect(cx(['p-2', false && 'hidden', { 'text-secondary': true }])).toBe('p-2 text-secondary');
	});
});

describe('sortCx', () => {
	it('returns the same style object', () => {
		const styles = { common: 'inline-flex', sizes: { sm: 'px-3' } };
		expect(sortCx(styles)).toBe(styles);
	});
});
