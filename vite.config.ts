import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Carga las variables de entorno disponibles
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],
    // 'base: "./"' es CRUCIAL para que GitHub Pages encuentre los archivos js/css
    base: './', 
    define: {
      // Esto reemplaza "process.env.API_KEY" en tu código por el valor real
      // durante la construcción en los servidores de GitHub.
      'process.env.API_KEY': JSON.stringify(env.API_KEY || process.env.API_KEY || '')
    },
    build: {
      outDir: 'dist',
      sourcemap: false
    }
  };
});