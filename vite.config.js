import { existsSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { RESUME } from './src/lib/site.js';

function ssrCssNoop() {
  return {
    name: 'ssr-css-noop',
    transform(code, id, options) {
      if (options?.ssr && /\.(scss|sass|css)$/.test(id)) {
        return { code: 'export default {}', map: null };
      }
      return null;
    }
  };
}

export default defineConfig({
  plugins: [react(), ssrCssNoop()],
  base: '/', // absolute asset paths, so nested routes such as /ramblett/build/ find them
  define: {
    // The résumé link only appears when the file is really in public/.
    __HAS_RESUME__: JSON.stringify(existsSync(new URL(`./public/${RESUME}`, import.meta.url)))
  }
});
