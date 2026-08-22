#!/usr/bin/env node
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const cwd = process.cwd();
const [command, ...args] = process.argv.slice(2);

function usage() {
	console.log(`facade-ui

Usage:
  npx facade-ui init
  npx facade-ui add <name>

Also:
  npx shadcn-svelte@latest add https://<docs-host>/r/<name>.json
`);
}

function copyFile(fromRel, toRel = fromRel) {
	const from = join(repoRoot, fromRel);
	const to = join(cwd, toRel);
	if (!existsSync(from)) {
		throw new Error(`Missing source file: ${fromRel}`);
	}
	mkdirSync(dirname(to), { recursive: true });
	cpSync(from, to);
	console.log(`  + ${toRel}`);
}

function init() {
	console.log('Initializing Facade UI tokens and helpers…');
	copyFile('src/lib/styles/theme.css');
	copyFile('src/lib/styles/typography.css');
	copyFile('src/lib/styles/globals.css');
	copyFile('src/lib/utils/cx.ts');
	copyFile('src/lib/utils/sort-cx.ts');
	copyFile('src/lib/theme/theme.svelte.ts');
	copyFile('components.json');

	const pkgPath = join(cwd, 'package.json');
	if (existsSync(pkgPath)) {
		const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
		pkg.dependencies ??= {};
		for (const dep of ['bits-ui', 'tailwind-merge', 'clsx', 'tailwindcss-animate', '@fontsource-variable/inter']) {
			pkg.dependencies[dep] ??= '*';
		}
		writeFileSync(pkgPath, `${JSON.stringify(pkg, null, '\t')}\n`);
		console.log('  ~ package.json (added Facade UI runtime deps — run npm install)');
	}

	console.log(`
Import styles from src/lib/styles/globals.css in your root layout.
Toggle dark mode with:

  import { theme } from '$lib/theme/theme.svelte';
  theme.toggle();
`);
}

function add(name) {
	if (!name) {
		usage();
		process.exit(1);
	}

	const itemPath = join(repoRoot, 'registry/items', `${name}.json`);
	if (!existsSync(itemPath)) {
		console.error(`Unknown component "${name}". See registry/items/.`);
		process.exit(1);
	}

	const item = JSON.parse(readFileSync(itemPath, 'utf8'));
	console.log(`Adding ${item.title ?? name}…`);

	for (const dep of item.registryDependencies ?? []) {
		if (dep.startsWith('local:')) {
			const depName = dep.slice('local:'.length);
			if (depName !== name) {
				console.log(`→ dependency ${depName}`);
				add(depName);
			}
		}
	}

	for (const file of item.files ?? []) {
		copyFile(file.path, file.target ?? file.path);
	}
}

try {
	if (command === 'init') init();
	else if (command === 'add') add(args[0]);
	else usage();
} catch (error) {
	console.error(error instanceof Error ? error.message : error);
	process.exit(1);
}
