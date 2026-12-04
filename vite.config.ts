import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The sandbox preview reaches the dev server through a rotating proxy host
// (`<port>-<sandbox id>.<domain>`). Vite also honours the platform-provided
// __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS variable; the explicit wildcard below
// only applies while BASE44_PREVIEW_MODE is exactly "1".
const previewMode = process.env.BASE44_PREVIEW_MODE === '1';
const sandboxHostDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN;

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts:
      previewMode && sandboxHostDomain ? [`.${sandboxHostDomain}`] : undefined,
  },
});
