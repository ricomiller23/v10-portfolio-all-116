import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    {
      name: 'resolve-input-switch-polyfill-css',
      transform(code, id) {
        if (id.includes('input-switch-polyfill.js')) {
          return code.replace(
            "import.meta.resolve('./input-switch-polyfill.css')",
            "new URL('./input-switch-polyfill.css', import.meta.url).href"
          );
        }
        return null;
      },
    },
  ],
});
