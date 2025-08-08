import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'), // 👈 루트 src 경로로 단축
      '@types': resolve(__dirname, 'src/@types'),
      '@core': resolve(__dirname, 'src/@core'),
      '@modules': resolve(__dirname, 'src/modules'),
      '@components': resolve(__dirname, 'src/@core/components'),
      '@utils': resolve(__dirname, 'src/@core/utils'),
      '@const': resolve(__dirname, 'src/@core/const'),
    },
  },
});
