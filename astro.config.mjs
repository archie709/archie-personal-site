// @ts-check
import { defineConfig } from 'astro/config';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
if (!process.env.PUBLIC_SITE_URL && !process.env.CF_PAGES_URL) {
  console.warn('[site] No PUBLIC_SITE_URL or CF_PAGES_URL: canonical/hreflang are omitted and sitemap is empty. Set the real site URL for production builds.');
}

// https://astro.build/config
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    locales: ['zh', 'en', 'ja'],
    defaultLocale: 'zh',
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    // Bridge the two CJS dependencies used by Astro's content loader on Windows.
    // Node executes the original package; this wrapper only exposes its exports to Vite.
    plugins: [{
      name: 'windows-content-commonjs',
      enforce: 'pre',
      transform(_code, id) {
        const source = ['yaml', 'picomatch'].find(name => id.replaceAll('\\', '/') === require.resolve(name).replaceAll('\\', '/'));
        if (!source) return;
        const names = Object.keys(require(source)).filter(key => key !== 'default' && /^[a-zA-Z_$][\w$]*$/.test(key));
        return `import { createRequire } from 'node:module';
          const value = createRequire(${JSON.stringify(import.meta.url)})(${JSON.stringify(source)});
          export default value;
          ${names.map(key => `export const ${key} = value.${key};`).join('\n')}`;
      },
    }],
  },
});
