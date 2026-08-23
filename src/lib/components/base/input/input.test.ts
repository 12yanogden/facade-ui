import { describe, expect, it } from 'vitest';
import { detectCardType, formatCardNumber } from './card-number';
import { numberStyles, styles } from './input.styles';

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

describe('number styles', () => {
	it('defines stepper size keys', () => {
		expect(numberStyles.sizes).toHaveProperty('sm');
		expect(numberStyles.sizes).toHaveProperty('md');
		expect(numberStyles.sizes).toHaveProperty('lg');
	});
});

describe('card number', () => {
	it('formats digits in groups of four', () => {
		expect(formatCardNumber('4242424242424242')).toBe('4242 4242 4242 4242');
	});

	it('detects Visa from a leading 4', () => {
		expect(detectCardType('4242424242424242').card).toBe('visa');
	});
});
