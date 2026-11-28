import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import { resolve } from 'node:path';
import VueMacros from 'unplugin-vue-macros/vite';
import dts from 'vite-plugin-dts';
import { defineConfig } from 'vitest/config';

export default defineConfig({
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
      // web_core, zod and the UI libraries stay dependencies of the host app
      external: (id) =>
        id === 'vue' ||
        /^(@a2ui\/web_core|zod|ant-design-vue|@ant-design\/icons-vue)(\/|$)/.test(
          id,
        ),
      output: {
        globals: {
          vue: 'Vue',
        },
      },
    },
    outDir: 'dist',
  },
});
