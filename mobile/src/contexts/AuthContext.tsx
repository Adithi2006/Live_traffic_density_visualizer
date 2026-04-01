'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile,
  User as FirebaseUser,
  Auth
} from 'firebase/auth';
import { auth as firebaseAuth } from '../lib/firebase';

const auth = firebaseAuth as Auth;

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: any }) {
  const [user, setUser] = useState(null as any);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null as any);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser: FirebaseUser | null) => {
      if (fbUser) {
        setUser({
          id: fbUser.uid,
          name: fbUser.displayName || fbUser.email?.split('@')[0] || 'User',
          email: fbUser.email || '',
        });
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err: any) {
        let msg = 'Authentication failed.';
        if (err.code === 'auth/user-not-found') msg = 'No user found with this email.';
        if (err.code === 'auth/wrong-password') msg = 'Incorrect password.';
        setError(msg);
        throw new Error(msg);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    setError(null);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await updateProfile(userCredential.user, { displayName: name });
      setUser({
        id: userCredential.user.uid,
        name: name,
        email: email,
      });
    } catch (err: any) {
        let msg = 'Registration failed.';
        if (err.code === 'auth/email-already-in-use') msg = 'Email already in use.';
        setError(msg);
        throw new Error(msg);
    }
  };

  const logout = async () => {
    try {
        await signOut(auth);
    } catch (err) {
        console.error("Logout error", err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading, error }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
