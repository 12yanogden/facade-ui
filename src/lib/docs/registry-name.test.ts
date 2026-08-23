import { describe, expect, it } from 'vitest';
import { componentSlugFromPath, registryNameFromPath } from './registry-name';

describe('componentSlugFromPath', () => {
	it('skips home and getting-started docs', () => {
		expect(componentSlugFromPath('/')).toBeNull();
		expect(componentSlugFromPath('/docs/install')).toBeNull();
		expect(componentSlugFromPath('/docs/icons')).toBeNull();
	});

	it('uses the last segment for hyphenated and foundations routes', () => {
		expect(componentSlugFromPath('/components/radio-buttons')).toBe('radio-buttons');
		expect(componentSlugFromPath('/components/foundations/featured-icon')).toBe('featured-icon');
	});
});

describe('registryNameFromPath', () => {
	it('maps known component routes to registry names', () => {
		expect(registryNameFromPath('/components/radio-buttons')).toBe('radio-buttons');
		expect(registryNameFromPath('/components/foundations/featured-icon')).toBe('featured-icon');
	});

	it('skips routes that are not registry items', () => {
		expect(registryNameFromPath('/')).toBeNull();
		expect(registryNameFromPath('/docs/theming')).toBeNull();
	});
});
