/**
 * Firebase Auth Store for Quokka Web App
 *
 * Manages authentication state based on Firebase Auth changes.
 * When mobile app authenticates via NFC, this store updates automatically.
 */

import { create } from 'zustand';
import type { User } from 'firebase/auth';
import { listenToAuthState } from '@/firebase';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticating: boolean; // Show "authenticating..." animation

  // Actions
  initAuthListener: () => void;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setAuthenticating: (authenticating: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  isAuthenticating: false,

  initAuthListener: () => {
    // Listen to Firebase auth state changes
    // This runs whenever mobile app authenticates via NFC
    listenToAuthState((user) => {
      console.log('[AuthStore] Firebase auth state changed:', user ? 'logged in' : 'logged out');
      set({ user, isLoading: false });

      if (user) {
        // User just logged in via mobile NFC tap!
        set({ isAuthenticating: true });
        // Show "authenticating" animation for 2 seconds
        setTimeout(() => set({ isAuthenticating: false }), 2000);
      }
    });
  },

  setUser: (user) => set({ user }),
  setLoading: (isLoading) => set({ isLoading }),
  setAuthenticating: (isAuthenticating) => set({ isAuthenticating }),
}));

// Initialize the auth listener when the store is created
useAuthStore.getState().initAuthListener();
