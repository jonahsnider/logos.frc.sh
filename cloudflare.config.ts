import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'logos-frc-sh',
		entrypoint: '@tanstack/react-start/server-entry',
		compatibilityDate: '2026-05-07',
		compatibilityFlags: ['nodejs_compat'],
		domains: ['logos.frc.sh'],
		workersDev: false,
		assets: {
			htmlHandling: 'drop-trailing-slash',
			notFoundHandling: '404-page',
		},
	},
});
