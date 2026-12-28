import { firebaseAuthOrigin } from './firebaseAuthDomain';

export const GUIDE_SLUG = 'woff' as const;
const configuredSlug = (import.meta.env.VITE_GUIDE_SLUG ?? GUIDE_SLUG).trim();

export const firebaseConfig = {
  apiKey: (import.meta.env.VITE_FIREBASE_API_KEY ?? '').trim(),
  authDomain: (import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? '').trim(),
  projectId: (import.meta.env.VITE_FIREBASE_PROJECT_ID ?? '').trim(),
  appId: (import.meta.env.VITE_FIREBASE_APP_ID ?? '').trim(),
};

export const firebaseEnabled = Boolean(
  configuredSlug === GUIDE_SLUG &&
    firebaseConfig.apiKey &&
    firebaseAuthOrigin(firebaseConfig.authDomain) &&
    firebaseConfig.projectId &&
    firebaseConfig.appId,
);
