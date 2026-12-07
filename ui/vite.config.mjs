import basicSsl from '@vitejs/plugin-basic-ssl';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

const env = {
  BALROG_ROOT_URL: 'https://localhost:9011',
  AUTH0_CLIENT_ID: 'GlZhJQfx52b7MLQ19AjuTJHieiB4oh1j',
  AUTH0_DOMAIN: 'balrog-localdev.auth0.com',
  AUTH0_AUDIENCE: 'balrog-localdev',
  AUTH0_SCOPE: 'full-user-credentials openid profile email',
  AUTH0_REDIRECT_URI: 'https://localhost:9000/login',
  GCS_NIGHTLY_HISTORY_BUCKET:
    'https://www.googleapis.com/storage/v1/b/balrog-prod-nightly-history-v1/o',
  GCS_RELEASES_HISTORY_BUCKET:
    'https://www.googleapis.com/storage/v1/b/balrog-prod-release-history-v1/o',
};

export default defineConfig({
  root: import.meta.dirname,
  plugins: [react({ jsxRuntime: 'classic' }), basicSsl()],
  define: Object.fromEntries(
    Object.entries(env).map(([name, value]) => [
      `import.meta.env.${name}`,
      JSON.stringify(process.env[name] ?? value),
    ]),
  ),
  server: {
    host: process.env.HOST || 'localhost',
    port: Number(process.env.PORT) || 9000,
    strictPort: true,
    headers: {
      'Content-Security-Policy':
        "default-src 'none'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; img-src 'self' https://*.gravatar.com https://*.githubusercontent.com https://i1.wp.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; connect-src https://localhost:9011 'self' https://balrog-localdev.auth0.com https://www.googleapis.com/; frame-src https://balrog-localdev.auth0.com; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
      'X-Frame-Options': 'SAMEORIGIN',
      'X-Content-Type-Options': 'nosniff',
      'X-XSS-Protection': '1; mode=block',
      'Referrer-Policy': 'no-referrer',
      'Strict-Transport-Security':
        'max-age=31536000; includeSubDomains; always;',
    },
  },
  build: {
    outDir: 'build',
  },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['test/**/*{_test,_spec,.test,.spec}.{mjs,js,jsx}'],
    bail: 1,
  },
});
