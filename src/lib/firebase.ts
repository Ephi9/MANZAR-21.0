import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, UserCredential, Auth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'AIzaSyDemoFakeKeyForManzarLocalDev2026',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'manzar-21.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'manzar-21',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'manzar-21.appspot.com',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '1234567890',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '1:1234567890:web:abcdef123456',
};

export const isFirebaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY !== 'AIzaSyDemoFakeKeyForManzarLocalDev2026'
);

// Initialize Firebase client safely (prevent duplicate apps across re-renders)
export const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);

let clientAuth: Auth | null = null;
if (typeof window !== 'undefined') {
  try {
    clientAuth = getAuth(firebaseApp);
  } catch (err) {
    console.warn('Firebase Auth client initialization note:', err);
  }
}

export const firebaseAuth = clientAuth as Auth;
export const googleProvider = new GoogleAuthProvider();

// Configure Google provider defaults
googleProvider.setCustomParameters({
  prompt: 'select_account',
});

export interface GoogleAuthResult {
  success: boolean;
  email?: string;
  name?: string;
  photoURL?: string;
  idToken?: string;
  error?: string;
}

/**
 * Sign in using Firebase Google Popup according to Firebase Auth Web SDK guidelines.
 * Returns the verified user credentials and ID token for secure server session generation.
 */
export async function signInWithGooglePopup(): Promise<GoogleAuthResult> {
  try {
    if (typeof window === 'undefined') {
      throw new Error('Firebase Auth is not available in server environment.');
    }

    if (!firebaseAuth) {
      throw new Error('Firebase Auth client is not initialized in the browser.');
    }

    const result: UserCredential = await signInWithPopup(firebaseAuth, googleProvider);
    const user = result.user;
    const idToken = await user.getIdToken();

    return {
      success: true,
      email: user.email || '',
      name: user.displayName || user.email?.split('@')[0] || 'Festival Delegate',
      photoURL: user.photoURL || '',
      idToken,
    };
  } catch (error: any) {
    const code = error?.code || '';
    let message = 'Google sign-in could not be completed.';

    if (code === 'auth/popup-closed-by-user') {
      message = 'Google sign-in was closed before completing.';
    } else if (code === 'auth/unauthorized-domain') {
      message = 'Domain is not authorized in Firebase Console (Authentication > Settings > Authorized Domains).';
    } else if (code === 'auth/cancelled-popup-request') {
      message = 'Another sign-in window is already active.';
    } else if (code === 'auth/popup-blocked') {
      message = 'Sign-in popup was blocked by your browser. Please allow popups for this site.';
    } else if (code === 'auth/api-key-not-valid' || code === 'auth/invalid-api-key') {
      message = 'Firebase API key is not configured or invalid in environment settings.';
    } else if (error?.message) {
      message = error.message;
    }

    return {
      success: false,
      error: message,
    };
  }
}
