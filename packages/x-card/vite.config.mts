import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import { resolve } from 'node:path';
import VueMacros from 'unplugin-vue-macros/vite';
import dts from 'vite-plugin-dts';
import { defineConfig } from 'vitest/config';

// web_core's source files, for the modules its public entry points re-export
// together with the Lit basic catalog (see src/catalogs.ts)
const webCoreSrc = resolve(__dirname, 'node_modules/@a2ui/web_core/src');

export default defineConfig({
  resolve: {
    alias: [
      { find: /^@a2ui-web-core-src\/(.*)$/, replacement: `${webCoreSrc}/$1` },
    ],
  },
  test: {
    environment: 'happy-dom',
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
  },
  plugins: [
    VueMacros({
      plugins: {
        vue: vue(),
        vueJsx: vueJsx(),
      },
    }),
    dts({
      include: ['src/**/*.ts', 'src/**/*.tsx', 'src/**/*.vue'],
      exclude: ['src/**/__tests__/**', 'src/**/*.test.ts'],
      outDir: 'dist',
    }),
  ],
  build: {
    lib: {
      entry: {
        index: resolve(__dirname, 'src/index.ts'),
        basic: resolve(__dirname, 'src/basic/index.ts'),
      },
      formats: ['es', 'cjs'],
      fileName: (format, entry) => `${entry}.${format === 'es' ? 'mjs' : 'js'}`,
    },
    rollupOptions: {
      // The parts of @a2ui/web_core x-card uses are bundled in: its entry points
      // re-export the Lit basic catalog, which some bundlers (Rolldown) fail to
      // drop. Vue and the UI libraries stay dependencies of the host app.
      external: (id) =>
        id === 'vue' ||
        /^(ant-design-vue|@ant-design\/icons-vue)(\/|$)/.test(id),
      output: {
        globals: {
          vue: 'Vue',
        },
      },
    },
    outDir: 'dist',
  },
});
