import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";

/** Firebase configuration sourced from environment variables. */
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

/** Whether Firebase has a valid API key configured. */
const isConfigured = !!firebaseConfig.apiKey;

/** Singleton Firebase app — only initialized when API key is present. */
let app: FirebaseApp | undefined;
/** Firebase Auth instance (undefined if not configured). */
let auth: Auth | undefined;
/** Firestore database instance (undefined if not configured). */
let db: Firestore | undefined;
/** Google Auth provider for sign-in (undefined if not configured). */
let googleProvider: GoogleAuthProvider | undefined;

if (isConfigured) {
  app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
  auth = getAuth(app);
  db = getFirestore(app);
  googleProvider = new GoogleAuthProvider();
}

export { app, auth, db, googleProvider, isConfigured };
