import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

base: '/venus/',

  server: {
    port: 5174,
    strictPort: false
  }
});