"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Leaf, LogIn } from 'lucide-react';
import { auth, googleProvider, isConfigured } from '@/lib/firebase';
import { signInWithPopup, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { useState, useEffect } from 'react';

/**
 * Navbar component with NutriScan branding, navigation links,
 * and Google Sign-In / Sign-Out functionality via Firebase Auth.
 */
export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (!isConfigured || !auth) return;
    const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsubscribe();
  }, []);

  /**
   * Initiates Google sign-in popup via Firebase Auth.
   */
  const handleSignIn = async () => {
    if (!auth || !googleProvider) return;
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      // sign-in cancelled or failed — silently handled
    }
  };

  /**
   * Signs the user out of Firebase Auth.
   */
  const handleSignOut = async () => {
    if (!auth) return;
    await signOut(auth);
  };

  return (
    <nav
      className="sticky top-0 z-50 w-full glass border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 transition-transform hover:scale-105 active:scale-95">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl tracking-tight text-foreground">NutriScan</span>
        </Link>
        <div className="flex items-center space-x-4">
          <Link href="/tracker">
            <Button variant="ghost" className="text-sm font-medium transition-colors hover:text-primary">
              Tracker
            </Button>
          </Link>
          <Link href="/workout">
            <Button variant="ghost" className="text-sm font-medium transition-colors hover:text-primary">
              Workout
            </Button>
          </Link>
          {user ? (
            <Button
              variant="outline"
              onClick={handleSignOut}
              className="text-sm font-medium"
            >
              {user.displayName?.split(' ')[0] || 'Sign Out'}
            </Button>
          ) : (
            <Button
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-primary/25 transition-all"
              onClick={handleSignIn}
              aria-label="Sign in with Google"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Sign In
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
