import { defineConfig } from 'astro/config';

export default defineConfig({
	site: 'https://virtualtruck.cz',
	i18n: {
		defaultLocale: 'cs',
		locales: ['cs', 'en'],
		routing: { prefixDefaultLocale: false },
	},
});
