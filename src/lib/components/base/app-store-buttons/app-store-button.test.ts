import { describe, expect, it } from 'vitest';
import { badgeSize, defaultLabel, resolveChrome, styles } from './app-store-button.styles';

describe('app store button styles', () => {
	it('defines Untitled UI size keys', () => {
		expect(styles.sizes).toHaveProperty('md');
		expect(styles.sizes).toHaveProperty('lg');
	});

	it('defines Untitled UI color keys', () => {
		expect(styles.colors).toHaveProperty('filled');
		expect(styles.colors).toHaveProperty('outline');
	});

	it('copies Untitled filled and outline class strings', () => {
		expect(styles.common.root).toContain('rounded-[7px]');
		expect(styles.common.root).toContain('outline-focus-ring');
		expect(styles.common.root).toContain('ring-inset');
		expect(styles.common.root).toContain('focus-visible:outline-2');
		expect(styles.common.root).toContain('focus-visible:outline-offset-2');
		expect(styles.colors.filled.root).toContain('bg-black');
		expect(styles.colors.filled.root).toContain('ring-app-store-badge-border');
		expect(styles.colors.outline.root).toContain('text-fg-primary');
		expect(styles.colors.outline.root).toContain('ring-fg-primary');
	});

	it('uses Untitled badge pixel sizes', () => {
		expect(badgeSize['google-play'].md).toEqual({ width: 135, height: 40 });
		expect(badgeSize['google-play'].lg).toEqual({ width: 149, height: 44 });
		expect(badgeSize['app-store'].md).toEqual({ width: 120, height: 40 });
		expect(badgeSize['app-store'].lg).toEqual({ width: 132, height: 44 });
		expect(badgeSize['galaxy-store'].md).toEqual({ width: 147, height: 40 });
		expect(badgeSize['galaxy-store'].lg).toEqual({ width: 162, height: 44 });
		expect(badgeSize['app-gallery'].md).toEqual({ width: 133, height: 40 });
		expect(badgeSize['app-gallery'].lg).toEqual({ width: 147, height: 44 });
	});

	it('maps white Google Play to filled chrome', () => {
		expect(resolveChrome('filled')).toBe('filled');
		expect(resolveChrome('white')).toBe('filled');
		expect(resolveChrome('outline')).toBe('outline');
	});

	it('uses Untitled aria-labels', () => {
		expect(defaultLabel['google-play']).toBe('Get it on Google Play');
		expect(defaultLabel['app-store']).toBe('Download on the App Store');
		expect(defaultLabel['galaxy-store']).toBe('Available on Galaxy Store');
		expect(defaultLabel['app-gallery']).toBe('Explore it on AppGallery');
	});
});
