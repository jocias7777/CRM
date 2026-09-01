import { fileURLToPath } from 'node:url';

const stylesDir = fileURLToPath(new URL('./app/assets/styles', import.meta.url));

export default defineNuxtConfig({
	compatibilityDate: '2025-08-01',
	ssr: false,
	devtools: { enabled: false },
	css: ['~/assets/styles/main.scss'],
	components: [{ path: '~/components', pathPrefix: false }],
	typescript: {
		strict: true,
		typeCheck: false,
	},
	app: {
		head: {
			title: 'Loading…',
			titleTemplate: '%s · CRM',
			charset: 'utf-8',
			viewport: 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=1, viewport-fit=cover',
			meta: [
				{ name: 'format-detection', content: 'telephone=no,date=no,address=no,email=no,url=no' },
				{ name: 'color-scheme', content: 'dark light' },
				{ name: 'theme-color', content: '#017737' },
			],
		},
	},
	vite: {
		css: {
			preprocessorOptions: {
				scss: {
					loadPaths: [stylesDir],
					api: 'modern-compiler',
				},
			},
		},
	},
});
