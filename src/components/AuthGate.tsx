import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/store/useAuthStore';
import { BadgeCheck, Loader2 } from 'lucide-react';

interface AuthGateProps {
  children: React.ReactNode;
}

/**
 * AuthGate - Wraps the app and handles authentication
 *
 * DEMO MODE: Click the "Demo Login" button to bypass NFC auth
 */
export const AuthGate: React.FC<AuthGateProps> = ({ children }) => {
  const { user, isLoading, isAuthenticating, setAuthenticating, setUser, setLoading } = useAuthStore();

  // Demo login - bypasses NFC/Firebase
  const handleDemoLogin = () => {
    // Create a fake user for demo
    setLoading(false);
    setUser({ uid: 'demo-user', email: 'demo@quokka.app' } as any);
    setAuthenticating(true);
    setTimeout(() => setAuthenticating(false), 2000);
  };

  // Check if user was authenticated before (for page refresh)
  useEffect(() => {
    if (user && !isLoading && !isAuthenticating) {
      // User is already logged in (e.g., from page refresh)
      console.log('[AuthGate] User already authenticated');
    }
  }, [user, isLoading]);

  // Handle authentication completion
  useEffect(() => {
    if (user && isAuthenticating) {
      // Wait for animation, then allow access
      const timer = setTimeout(() => {
        setAuthenticating(false);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [user, isAuthenticating]);

  // Show loading state
  if (isLoading) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-white z-[100]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-5"
        >
          <Loader2 size={48} className="text-[#8b5a46] animate-spin" />
          <p className="text-sm text-gray-500">Checking authentication...</p>
        </motion.div>
      </div>
    );
  }

  // Show NFC auth animation when mobile authenticates
  if (isAuthenticating && user) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#5c3e30] z-[100] p-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-white mb-20 tracking-tight"
        >
          You're All Set.
        </motion.h1>

        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', bounce: 0.5, delay: 0.2 }}
          className="w-48 h-48 bg-[#7a5445] rounded-full flex items-center justify-center mb-20 shadow-lg"
        >
          <BadgeCheck size={90} color="#5c3e30" fill="white" strokeWidth={1.5} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-sm text-white/90"
        >
          Your ecosystem is now harmonized.
        </motion.p>
      </div>
    );
  }

  // If not authenticated, show NFC scan screen
  if (!user) {
    return (
      <div className="fixed inset-0 flex flex-col items-center bg-white z-[100] p-6 pt-32 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-gray-900 mb-2 tracking-tight"
        >
          Welcome To Quokka.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-sm text-gray-500 mb-24"
        >
          Tap your bracelet to get started
        </motion.p>

        {/* NFC Animation */}
        <div className="relative w-64 h-64 flex items-center justify-center mb-20">
          {['#fcece6', '#e3baab', '#9a6b57', '#643d2c'].map((color, idx) => (
            <motion.div
              key={idx}
              className="absolute rounded-full"
              style={{
                width: `${100 - idx * 22}%`,
                height: `${100 - idx * 22}%`,
                backgroundColor: color,
                zIndex: idx,
              }}
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: idx * 0.15, ease: 'easeInOut' }}
            />
          ))}
          {/* Center Icon */}
          <div className="absolute z-10 w-12 h-12 flex items-center justify-center text-white">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <rect x="8" y="7" width="8" height="10" rx="3" fill="white" />
              <circle cx="12" cy="12" r="1.5" fill="#643d2c" />
            </svg>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col items-center gap-3"
        >
          <div className="w-6 h-6 border-2 border-[#643d2c] border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500">Waiting for NFC authentication...</p>

          {/* DEMO BUTTON */}
          <button
            onClick={handleDemoLogin}
            className="mt-4 px-6 py-2 bg-[#5c3e30] text-white text-sm rounded-full font-semibold hover:bg-[#4a2b1e] transition-colors shadow-md"
          >
            🎉 Demo Login (No NFC)
          </button>
        </motion.div>
      </div>
    );
  }

  // User is authenticated, render the app
  return <>{children}</>;
};