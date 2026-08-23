import { describe, expect, it } from 'vitest';
import { resolveSocial, socialToColor, styles } from './social-button.styles';

describe('social button styles', () => {
	it('defines Untitled UI size keys', () => {
		expect(styles.sizes).toHaveProperty('md');
		expect(styles.sizes).toHaveProperty('lg');
	});

	it('defines Untitled UI color keys', () => {
		expect(styles.colors).toHaveProperty('gray');
		expect(styles.colors).toHaveProperty('black');
		expect(styles.colors).toHaveProperty('facebook');
		expect(styles.colors).toHaveProperty('dribble');
	});

	it('maps brand socials to Untitled color keys', () => {
		expect(socialToColor.google).toBe('gray');
		expect(socialToColor.facebook).toBe('facebook');
		expect(socialToColor.apple).toBe('black');
		expect(socialToColor.twitter).toBe('black');
		expect(socialToColor.figma).toBe('black');
		expect(socialToColor.dribble).toBe('dribble');
	});

	it('resolves X and Dribbble aliases', () => {
		expect(resolveSocial('x')).toBe('twitter');
		expect(resolveSocial('dribbble')).toBe('dribble');
		expect(resolveSocial('google')).toBe('google');
	});
});
