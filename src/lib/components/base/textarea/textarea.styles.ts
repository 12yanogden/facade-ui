import { sortCx } from '$lib/utils/sort-cx';

export type TextareaSize = 'sm' | 'md';

function getResizeHandleBg(color: string) {
	const svg = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 2L2 10" stroke="${color}" stroke-linecap="round"/><path d="M11 7L7 11" stroke="${color}" stroke-linecap="round"/></svg>`;
	return `url(data:image/svg+xml;base64,${btoa(svg)})`;
}

export const resizeHandleVars = {
	'--resize-handle-bg': getResizeHandleBg('#D5D7DA'),
	'--resize-handle-bg-dark': getResizeHandleBg('#373A41')
};

/**
 * Untitled UI textarea class strings (MIT).
 * Ported from untitleduico/react `components/base/textarea/textarea.tsx`.
 */
export const styles = sortCx({
	common: {
		wrapper: 'group flex h-max w-full flex-col items-start justify-start gap-1.5',
		root: [
			'w-full scroll-py-3 rounded-lg bg-primary text-primary shadow-xs ring-1 ring-primary transition duration-100 ease-linear ring-inset placeholder:text-placeholder autofill:rounded-lg autofill:text-primary focus:outline-hidden',
			'[&::-webkit-resizer]:bg-(image:--resize-handle-bg) [&::-webkit-resizer]:bg-contain [.dark-mode_&::-webkit-resizer]:bg-(image:--resize-handle-bg-dark)'
		].join(' ')
	},
	sizes: {
		sm: { root: 'p-3 text-sm' },
		md: { root: 'px-3.5 py-3 text-md' }
	}
});
