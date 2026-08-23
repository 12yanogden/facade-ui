import { describe, expect, it } from 'vitest';
import { styles } from './pin-input.styles';

describe('pin-input styles', () => {
	it('defines Untitled UI size keys', () => {
		expect(styles.sizes).toHaveProperty('xxxs');
		expect(styles.sizes).toHaveProperty('xxs');
		expect(styles.sizes).toHaveProperty('xs');
		expect(styles.sizes).toHaveProperty('sm');
		expect(styles.sizes).toHaveProperty('md');
		expect(styles.sizes).toHaveProperty('lg');
	});

	it('keeps Untitled UI slot tokens', () => {
		expect(styles.common.slot).toContain('bg-primary');
		expect(styles.common.slot).toContain('ring-primary');
		expect(styles.common.slotActive).toContain('ring-brand');
		expect(styles.common.slotFilled).toContain('text-brand-tertiary_alt');
		expect(styles.common.separator).toContain('text-utility-neutral-300');
	});
});
