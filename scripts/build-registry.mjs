import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const itemsDir = join(root, 'registry/items');
const outDir = join(root, 'static/r');

function resolveLocalDep(dep) {
	if (dep.startsWith('local:')) return `./${dep.slice('local:'.length)}.json`;
	return dep;
}

function loadItem(name) {
	const source = JSON.parse(readFileSync(join(itemsDir, `${name}.json`), 'utf8'));
	const files = (source.files ?? []).map((file) => {
		const abs = join(root, file.path);
		return {
			...file,
			content: readFileSync(abs, 'utf8')
		};
	});

	return {
		$schema: source.$schema ?? 'https://shadcn-svelte.com/schema/registry-item.json',
		name: source.name,
		title: source.title,
		type: source.type,
		description: source.description,
		dependencies: source.dependencies,
		registryDependencies: source.registryDependencies?.map(resolveLocalDep),
		files
	};
}

const names = readdirSync(itemsDir)
	.filter((file) => file.endsWith('.json'))
	.map((file) => file.replace(/\.json$/, ''))
	.sort();

mkdirSync(outDir, { recursive: true });

const items = names.map((name) => {
	const item = loadItem(name);
	writeFileSync(join(outDir, `${name}.json`), `${JSON.stringify(item, null, '\t')}\n`);
	return {
		name: item.name,
		title: item.title,
		type: item.type,
		description: item.description,
		dependencies: item.dependencies,
		registryDependencies: item.registryDependencies,
		files: item.files.map(({ content: _content, ...file }) => file)
	};
});

const registry = {
	$schema: 'https://shadcn-svelte.com/schema/registry.json',
	name: 'facade-ui',
	homepage: 'https://facade-ui.local',
	items
};

writeFileSync(join(root, 'registry.json'), `${JSON.stringify(registry, null, '\t')}\n`);
writeFileSync(join(outDir, 'registry.json'), `${JSON.stringify(registry, null, '\t')}\n`);

console.log(`Built ${items.length} registry items → static/r/ and registry.json`);
