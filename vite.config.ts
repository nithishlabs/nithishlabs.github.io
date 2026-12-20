import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'es2020',
    sourcemap: false,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three') || id.includes('@react-three')) {
            return 'three-vendor';
          }
          if (id.includes('node_modules/motion') || id.includes('@animate-ui')) {
            return 'motion-vendor';
          }
          if (id.includes('node_modules/react-router')) {
            return 'router-vendor';
          }
        },
      },
    },
  },
  ssr: {
    noExternal: ['lenis', 'motion', '@animate-ui/react'],
  },
});
