// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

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
    oxc: { jsx: { runtime: 'automatic', importSource: 'react' } },
    // Bridge the two CJS dependencies used by Astro's content loader on Windows.
    // Node executes the original package; this wrapper only exposes its exports to Vite.
    plugins: [tailwindcss(), {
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
