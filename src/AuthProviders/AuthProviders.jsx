import React, { createContext, useEffect, useState } from "react";
import {
  GithubAuthProvider,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import app, { isFirebaseConfigured } from "../Firebase/firebase.config";

export const AuthContext = createContext(null);

const DEMO_STORAGE_KEY = "newsdragon_demo_user";
const DEMO_USER = {
  uid: "demo-reader",
  displayName: "Demo Reader",
  email: "demo@newsdragon.app",
  photoURL: null,
  isDemo: true,
};

const readDemoSession = () => {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage.getItem(DEMO_STORAGE_KEY) ? DEMO_USER : null;
  } catch {
    return null;
  }
};

const saveDemoSession = (enabled) => {
  if (typeof window === "undefined") return;
  try {
    if (enabled) {
      window.sessionStorage.setItem(DEMO_STORAGE_KEY, "1");
    } else {
      window.sessionStorage.removeItem(DEMO_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
};

const auth = app ? getAuth(app) : null;
const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

const AuthProviders = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);

  const createUser = (email, password) => {
    if (!auth) {
      return Promise.reject(
        new Error("Firebase authentication is not configured.")
      );
    }
    saveDemoSession(false);
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password).finally(() =>
      setLoading(false)
    );
  };

  const signIn = (email, password) => {
    if (!auth) {
      return Promise.reject(
        new Error("Firebase authentication is not configured.")
      );
    }
    saveDemoSession(false);
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password).finally(() =>
      setLoading(false)
    );
  };

  const signInWithGoogle = () => {
    if (!auth) {
      return Promise.reject(
        new Error("Firebase authentication is not configured.")
      );
    }
    saveDemoSession(false);
    setLoading(true);
    return signInWithPopup(auth, googleProvider).finally(() =>
      setLoading(false)
    );
  };

  const signInWithGithub = () => {
    if (!auth) {
      return Promise.reject(
        new Error("Firebase authentication is not configured.")
      );
    }
    saveDemoSession(false);
    setLoading(true);
    return signInWithPopup(auth, githubProvider).finally(() =>
      setLoading(false)
    );
  };

  const signInAsDemo = () => {
    saveDemoSession(true);
    setUser(DEMO_USER);
    setLoading(false);
    return Promise.resolve({ user: DEMO_USER });
  };

  const updateUserProfile = (name, photoURL) => {
    if (!auth?.currentUser) {
      return Promise.reject(
        new Error("No authenticated user available to update profile.")
      );
    }
    return updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photoURL || null,
    });
  };

  const logOut = () => {
    if (user?.isDemo || !auth?.currentUser) {
      saveDemoSession(false);
      setUser(null);
      setLoading(false);
      return Promise.resolve();
    }
    saveDemoSession(false);
    setLoading(true);
    return signOut(auth).finally(() => setLoading(false));
  };

  useEffect(() => {
    if (!auth) {
      setUser(readDemoSession());
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, (loggedUser) => {
      if (loggedUser) {
        saveDemoSession(false);
        setUser(loggedUser);
      } else {
        setUser(readDemoSession());
      }
      setLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const authInfo = {
    user,
    setUser,
    createUser,
    signIn,
    signInWithGoogle,
    signInWithGithub,
    signInAsDemo,
    updateUserProfile,
    logOut,
    loading,
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProviders;
