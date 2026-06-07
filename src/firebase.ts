/**
 * Firebase configuration for Quokka Web App
 *
 * This enables cross-platform authentication:
 * - When user taps NFC on mobile, Firebase Auth updates
 * - Web app listens to auth state changes and auto-logs in
 */

import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth';
import type { User } from 'firebase/auth';

// Firebase configuration from Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyBcs5kc2nZD_BX2XYIMubwcNPab499lStM",
  authDomain: "quokka-auth-3498f.firebaseapp.com",
  projectId: "quokka-auth-3498f",
  storageBucket: "quokka-auth-3498f.firebasestorage.app",
  messagingSenderId: "86312403072",
  appId: "1:86312403072:web:7c5f4da011c098ff752665"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

/**
 * Listen to Firebase auth state changes
 * This is the key to auto-login when mobile authenticates
 */
export const listenToAuthState = (callback: (user: User | null) => void): (() => void) => {
  return onAuthStateChanged(auth, callback);
};

/**
 * Get the current Firebase user
 */
export const getCurrentUser = (): User | null => {
  return auth.currentUser;
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = (): boolean => {
  return !!auth.currentUser;
};

/**
 * Get Firebase ID token for API calls
 */
export const getIdToken = async (): Promise<string | null> => {
  const user = auth.currentUser;
  if (!user) return null;

  try {
    return await user.getIdToken();
  } catch (error) {
    console.error('[Firebase] Failed to get ID token:', error);
    return null;
  }
};

/**
 * Sign out from Firebase
 */
export const signOutFromFirebase = async (): Promise<void> => {
  try {
    await signOut(auth);
    console.log('[Firebase] Signed out');
  } catch (error) {
    console.error('[Firebase] Sign out failed:', error);
  }
};

export { auth, app };
