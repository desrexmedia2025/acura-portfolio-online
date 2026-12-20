import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { devApi } from './api/_lib/dev-api.js';

export default defineConfig(({ mode }) => {
  // Expose admin credentials to the dev API the same way Vercel would.
  const env = loadEnv(mode, process.cwd(), '');
  if (!process.env.ADMIN_PASSWORD && env.ADMIN_PASSWORD) {
    process.env.ADMIN_PASSWORD = env.ADMIN_PASSWORD;
  }
  if (!process.env.DATABASE_URL && env.DATABASE_URL) {
    process.env.DATABASE_URL = env.DATABASE_URL;
  }

  return {
    plugins: [
      react(),
      {
        name: 'acurastudio-dev-api',
        configureServer(server) {
          server.middlewares.use(devApi());
        },
      },
    ],
    server: {
      host: '0.0.0.0',
      port: 5173,
      strictPort: true,
      allowedHosts: true,
    },
    preview: {
      host: '0.0.0.0',
      port: 4173,
      strictPort: true,
      allowedHosts: true,
    },
  };
});
