/**
 * Generate Svelte wrappers for the free Untitled UI line-icon set.
 *
 * Reads @untitledui/icons at generate time only. Never import that package
 * from application or component code — it is React.
 *
 *   node scripts/generate-icons.mjs
 */
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const generatedDir = join(root, 'src/lib/icons/generated');
const iconsIndexPath = join(root, 'src/lib/icons/index.ts');
const registryPath = join(root, 'registry/items/icons.json');

const BARREL_ALIASES = {
	HelpCircle: './help-circle.svelte',
	PlaceholderIcon: './placeholder.svelte',
	Icon: './icon.svelte'
};

const ATTR_MAP = {
	clipRule: 'clip-rule',
	fillRule: 'fill-rule',
	strokeWidth: 'stroke-width',
	strokeLinecap: 'stroke-linecap',
	strokeLinejoin: 'stroke-linejoin',
	className: 'class'
};

function resolveIconsDist() {
	const require = createRequire(import.meta.url);
	let entry;
	try {
		entry = require.resolve('@untitledui/icons');
	} catch {
		throw new Error(
			'@untitledui/icons is required as a generate-time devDependency. Run `npm install` and retry.'
		);
	}

	if (entry.includes('@untitledui-pro/icons')) {
		throw new Error('Refusing to read @untitledui-pro/icons. Line icons only.');
	}

	return dirname(entry);
}

function toKebab(name) {
	return name
		.replace(/([a-z0-9])([A-Z])/g, '$1-$2')
		.replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
		.replace(/([a-zA-Z])(\d)/g, '$1-$2')
		.replace(/(\d)([a-zA-Z])/g, '$1-$2')
		.toLowerCase();
}

function camelToAttr(key) {
	return ATTR_MAP[key] ?? key.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);
}

function escapeAttr(value) {
	return String(value)
		.replaceAll('&', '&amp;')
		.replaceAll('"', '&quot;')
		.replaceAll('<', '&lt;')
		.replaceAll('{', '&#123;')
		.replaceAll('}', '&#125;');
}

function parseObjectLiteral(body) {
	const props = {};
	const re = /([A-Za-z][A-Za-z0-9]*)(?::"((?:\\.|[^"\\])*)"|:(-?\d+(?:\.\d+)?))/g;
	let match;
	while ((match = re.exec(body))) {
		props[match[1]] = match[2] ?? Number(match[3]);
	}
	return props;
}

function extractPaths(source, fileName) {
	const ident = source.match(/import\*as (\w+) from"react"/)?.[1];
	if (!ident) {
		throw new Error(`Could not find React import in ${fileName}`);
	}

	const re = new RegExp(`${ident}\\.createElement\\("path",\\{([^}]*)\\}\\)`, 'g');
	const paths = [];
	let match;
	while ((match = re.exec(source))) {
		const props = parseObjectLiteral(match[1]);
		if (!props.d) {
			throw new Error(`Path without d in ${fileName}`);
		}
		paths.push(props);
	}

	if (paths.length === 0) {
		throw new Error(`No SVG paths found in ${fileName}`);
	}

	return paths;
}

function serializePath(props) {
	const attrs = Object.entries(props)
		.map(([key, value]) => [camelToAttr(key), value])
		.sort(([a], [b]) => {
			const order = ['clip-rule', 'fill-rule', 'd'];
			const ai = order.indexOf(a);
			const bi = order.indexOf(b);
			if (ai !== -1 || bi !== -1) {
				return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
			}
			return a.localeCompare(b);
		})
		.map(([attr, value]) => `${attr}="${escapeAttr(value)}"`);

	const single = `\t<path ${attrs.join(' ')} />`;
	if (single.replaceAll('\t', '  ').length <= 100) return single;

	return `\t<path\n${attrs.map((attr) => `\t\t${attr}`).join('\n')}\n\t/>`;
}

function renderIconSvelte(paths) {
	return `<script lang="ts">
	import type { IconProps } from '$lib/icons/types';
	import Icon from '../icon.svelte';

	let { class: className, 'data-icon': dataIcon }: IconProps = $props();
</script>

<Icon class={className} data-icon={dataIcon}>
${paths.map(serializePath).join('\n')}
</Icon>
`;
}

function renderIndex(names) {
	const generatedExports = names
		.filter((name) => !(name in BARREL_ALIASES))
		.map((name) => `export { default as ${name} } from './generated/${toKebab(name)}.svelte';`)
		.join('\n');

	return `export type { IconComponent, IconProps, IconSource } from './types';
export { isIconComponent } from './types';
export { default as Icon } from './icon.svelte';
export { default as HelpCircle } from './help-circle.svelte';
export { default as PlaceholderIcon } from './placeholder.svelte';

// Generated Untitled UI line icons. Do not edit — run \`node scripts/generate-icons.mjs\`.
${generatedExports}
`;
}

function renderRegistry(names) {
	const handFiles = [
		'src/lib/icons/icon.svelte',
		'src/lib/icons/types.ts',
		'src/lib/icons/index.ts',
		'src/lib/icons/help-circle.svelte',
		'src/lib/icons/placeholder.svelte'
	];

	const generatedFiles = names.map((name) => `src/lib/icons/generated/${toKebab(name)}.svelte`);

	return {
		$schema: 'https://shadcn-svelte.com/schema/registry-item.json',
		name: 'icons',
		title: 'Icons',
		type: 'registry:ui',
		description:
			'Untitled UI free line icons as Svelte wrappers. Import PascalCase names from $lib/icons; do not import @untitledui/icons at runtime.',
		files: [...handFiles, ...generatedFiles].map((path) => ({
			path,
			type: path.endsWith('.ts') ? 'registry:lib' : 'registry:ui'
		}))
	};
}

function resetGeneratedDir() {
	rmSync(generatedDir, { recursive: true, force: true });
	mkdirSync(generatedDir, { recursive: true });
}

const distDir = resolveIconsDist();
const files = readdirSync(distDir)
	.filter((file) => file.endsWith('.mjs') && file !== 'index.mjs')
	.sort();

if (files.length === 0) {
	throw new Error(`No icon modules found in ${distDir}`);
}

resetGeneratedDir();

const names = [];

for (const file of files) {
	const pascalName = file.replace(/\.mjs$/, '');
	const source = readFileSync(join(distDir, file), 'utf8');
	const displayName = source.match(/displayName="([^"]+)"/)?.[1];

	if (displayName && displayName !== pascalName) {
		throw new Error(`displayName ${displayName} does not match file ${file}`);
	}

	const paths = extractPaths(source, file);
	const kebab = toKebab(pascalName);
	writeFileSync(join(generatedDir, `${kebab}.svelte`), renderIconSvelte(paths));
	names.push(pascalName);
}

writeFileSync(iconsIndexPath, renderIndex(names));
writeFileSync(registryPath, `${JSON.stringify(renderRegistry(names), null, '\t')}\n`);

console.log(
	`Generated ${names.length} Untitled UI line icons → src/lib/icons/generated/ and registry/items/icons.json`
);
