import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps asset paths relative so the build works with
// `npx serve dist` and on a GitHub Pages sub-folder.
export default defineConfig({
  plugins: [react()],
  base: './',
});
