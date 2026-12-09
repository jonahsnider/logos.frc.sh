import path from 'node:path';
import { cloudflare } from '@cloudflare/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { devtools } from '@tanstack/devtools-vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig } from 'vite-plus';
import { cropLogoDirectory, teamLogosPlugin } from './src/vite/logos-plugin.ts';

const config = defineConfig(({ command }) => ({
	oxc: {
		jsx: {
			development: command !== 'build',
		},
	},
	staged: {
		'*': 'vp check --fix',
	},
	fmt: {
		useTabs: true,
		singleQuote: true,
		printWidth: 120,
		ignorePatterns: ['src/components/**/*', '**/routeTree.gen.ts', '.output/**/*', '.nitro/**/*', '.cloudflare/**/*'],
	},
	lint: {
		ignorePatterns: ['src/components/**/*', '**/routeTree.gen.ts', '.output/**/*', '.nitro/**/*', '.cloudflare/**/*'],
	},
	resolve: {
		tsconfigPaths: true,
	},
	plugins: [
		teamLogosPlugin(),
		devtools(),
		cloudflare({ viteEnvironment: { name: 'ssr' } }),
		{
			name: 'logos-frc-sh:crop-logos',
			apply: 'build',
			async writeBundle(options) {
				if (this.environment.name !== 'client' || !options.dir) return;
				const cropped = await cropLogoDirectory(path.join(options.dir, 'logos'));
				if (cropped > 0) {
					console.log(`Cropped transparent padding from ${cropped} logo${cropped === 1 ? '' : 's'}.`);
				}
			},
		},
		tailwindcss(),
		tanstackStart(),
		viteReact(),
	],
}));

export default config;
