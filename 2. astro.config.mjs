import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://albayyinahinstitute.com',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'bn',
    locales: ['bn', 'en'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'bn',
        locales: {
          bn: 'bn',
          en: 'en',
        },
      },
      filter: (page) => page !== 'https://albayyinahinstitute.com',
    }),
  ],
});
