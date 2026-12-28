import { getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type Auth,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  getFirestore,
  runTransaction,
  serverTimestamp,
  type Firestore,
} from 'firebase/firestore/lite';
import { firebaseConfig, firebaseEnabled, GUIDE_SLUG } from './firebaseConfig';

export interface FirebaseServices {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
  googleProvider: GoogleAuthProvider;
  onAuthStateChanged: typeof onAuthStateChanged;
  signInWithEmailAndPassword: typeof signInWithEmailAndPassword;
  createUserWithEmailAndPassword: typeof createUserWithEmailAndPassword;
  sendPasswordResetEmail: typeof sendPasswordResetEmail;
  signInWithPopup: typeof signInWithPopup;
  signOut: typeof signOut;
  doc: typeof doc;
  getDoc: typeof getDoc;
  runTransaction: typeof runTransaction;
  serverTimestamp: typeof serverTimestamp;
}

export function getGuideDocRef(svc: FirebaseServices, uid: string) {
  return svc.doc(svc.db, 'users', uid, 'guides', GUIDE_SLUG);
}

let cachedServices: FirebaseServices | null = null;

// Static named imports allow Rollup to tree-shake Firebase Auth + Firestore Lite cleanly;
// useGuideProgress.tsx remains the sole dynamic import('../lib/firebase') lazy boundary.
export async function getFirebaseServices(): Promise<FirebaseServices | null> {
  if (!firebaseEnabled) return null;
  if (cachedServices) return cachedServices;

  const app = getApps().length > 0 ? getApps()[0]! : initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  const googleProvider = new GoogleAuthProvider();
  googleProvider.setCustomParameters({ prompt: 'select_account' });

  cachedServices = {
    app,
    auth,
    db,
    googleProvider,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    sendPasswordResetEmail,
    signInWithPopup,
    signOut,
    doc,
    getDoc,
    runTransaction,
    serverTimestamp,
  };
  return cachedServices;
}
