import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { firebaseAuthOrigin } from './src/lib/firebaseAuthDomain';

const EXPECTED_GUIDE_SLUG = 'woff';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const safeAuthOrigin = firebaseAuthOrigin(env.VITE_FIREBASE_AUTH_DOMAIN ?? '');
  const configuredSlug = (env.VITE_GUIDE_SLUG ?? EXPECTED_GUIDE_SLUG).trim();
  const isFirebaseConfigured = Boolean(
    (env.VITE_FIREBASE_API_KEY ?? '').trim() &&
      safeAuthOrigin &&
      (env.VITE_FIREBASE_PROJECT_ID ?? '').trim() &&
      (env.VITE_FIREBASE_APP_ID ?? '').trim() &&
      configuredSlug === EXPECTED_GUIDE_SLUG,
  );
  const styleSrc =
    mode === 'development'
      ? "style-src 'self' 'unsafe-inline'"
      : "style-src 'self'";

  const csp = isFirebaseConfigured
    ? `default-src 'self'; script-src 'self' https://apis.google.com/js/api.js https://apis.google.com/_/scs/ https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/; ${styleSrc}; img-src 'self'; font-src 'self'; connect-src 'self' https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com ${safeAuthOrigin}; frame-src ${safeAuthOrigin} https://accounts.google.com https://www.google.com/recaptcha/; worker-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self';`
    : `default-src 'self'; script-src 'self'; ${styleSrc}; img-src 'self'; font-src 'self'; connect-src 'self'; frame-src 'none'; worker-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self';`;

  return {
    plugins: [
      react(),
      {
        name: 'inject-scoped-firebase-csp',
        transformIndexHtml(html) {
          if (!html.includes('__CSP__')) {
            throw new Error('Missing __CSP__ placeholder in index.html');
          }
          return html.replace(/__CSP__/g, () => csp);
        },
      },
    ],
    base: '/WoFF-Guide/',
    build: {
      outDir: 'dist',
      assetsInlineLimit: 0,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (
              id.includes('node_modules/react/') ||
              id.includes('node_modules/react-dom/') ||
              id.includes('node_modules/scheduler/')
            ) {
              return 'vendor';
            }
          },
        },
      },
    },
  };
});
