import React, { useEffect, useState } from "react";
import {
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import { auth, isFirebaseConfigured } from "../lib/firebase";
import { AuthContext, type AdminUser } from "./useAuth";

const DEMO_SESSION_KEY = "haanav_admin_demo_session";

function readDemoSession(): AdminUser | null {
  try {
    const saved = localStorage.getItem(DEMO_SESSION_KEY);
    return saved ? (JSON.parse(saved) as AdminUser) : null;
  } catch {
    localStorage.removeItem(DEMO_SESSION_KEY);
    return null;
  }
}

function mapFirebaseAuthError(err: unknown): string {
  const code = (err as { code?: string })?.code || "";
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Invalid email or password.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/too-many-requests":
      return "Too many failed attempts. Please wait a moment and try again.";
    case "auth/network-request-failed":
      return "Network error. Please check your internet connection.";
    default:
      return err instanceof Error ? err.message : "Authentication failed.";
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(() =>
    !isFirebaseConfigured ? readDemoSession() : null
  );
  const [loading, setLoading] = useState<boolean>(isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured) return;

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: User | null) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email || "admin@haanaveviors.com",
        });
      } else {
        setUser(readDemoSession());
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    const cleanEmail = email.trim();
    if (!isFirebaseConfigured) {
      if (cleanEmail === "admin@haanaveviors.com" && password === "admin123") {
        const demoUser: AdminUser = {
          uid: "demo-admin",
          email: cleanEmail,
          isDemo: true,
        };
        localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(demoUser));
        setUser(demoUser);
        return;
      }
      throw new Error("Invalid email or password.");
    }

    try {
      const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
      setUser({
        uid: cred.user.uid,
        email: cred.user.email || cleanEmail,
      });
    } catch (err: unknown) {
      throw new Error(mapFirebaseAuthError(err), { cause: err });
    }
  };

  const sendPasswordReset = async (email: string) => {
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      throw new Error("Enter your admin email address first.");
    }
    if (!isFirebaseConfigured) {
      throw new Error("Password reset requires a configured Firebase project.");
    }
    try {
      await sendPasswordResetEmail(auth, cleanEmail);
    } catch (err: unknown) {
      throw new Error(mapFirebaseAuthError(err), { cause: err });
    }
  };

  const logout = async () => {
    localStorage.removeItem(DEMO_SESSION_KEY);
    if (isFirebaseConfigured) {
      await signOut(auth).catch(() => {});
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, sendPasswordReset, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
