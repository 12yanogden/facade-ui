import { describe, expect, it } from 'vitest';
import { itemSizes, nativeSizes, searchSizes, sizes, styles } from './select.styles';

describe('select styles', () => {
	it('defines Untitled UI trigger size keys', () => {
		expect(sizes).toHaveProperty('sm');
		expect(sizes).toHaveProperty('md');
		expect(sizes).toHaveProperty('lg');
	});

	it('keeps Untitled UI trigger tokens', () => {
		expect(styles.common.trigger).toContain('rounded-lg');
		expect(styles.common.trigger).toContain('bg-primary');
		expect(styles.common.trigger).toContain('shadow-xs');
		expect(styles.common.trigger).toContain('ring-1 ring-primary');
		expect(styles.common.triggerOpen).toContain('ring-2 ring-brand');
	});

	it('keeps Untitled UI item size class strings', () => {
		expect(itemSizes.sm.root).toContain('p-2 pr-2.5 gap-2');
		expect(itemSizes.md.text).toBe('text-md');
		expect(itemSizes.lg.check).toBe('size-5');
	});

	it('keeps Untitled UI search and native sizes', () => {
		expect(searchSizes.sm.root).toContain('px-3 py-2 gap-2');
		expect(nativeSizes.lg.icon).toContain('size-5');
	});

	it('keeps Untitled UI combobox trigger tokens', () => {
		expect(styles.common.comboTrigger).toContain('rounded-lg');
		expect(styles.common.comboTrigger).toContain('bg-primary');
		expect(styles.common.comboInput).toContain('text-transparent');
		expect(styles.common.shortcutKey).toContain('text-quaternary');
	});
});
