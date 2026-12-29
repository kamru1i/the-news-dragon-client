import React, { createContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import app, { isFirebaseConfigured } from "../Firebase/firebase.config";

export const AuthContext = createContext(null);

const auth = app ? getAuth(app) : null;

const AuthProviders = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);

  const createUser = (email, password) => {
    if (!auth) {
      return Promise.reject(
        new Error("Firebase authentication is not configured.")
      );
    }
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
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password).finally(() =>
      setLoading(false)
    );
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
    if (!auth) {
      return Promise.reject(
        new Error("Firebase authentication is not configured.")
      );
    }
    setLoading(true);
    return signOut(auth).finally(() => setLoading(false));
  };

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, (loggedUser) => {
      setUser(loggedUser);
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
    updateUserProfile,
    logOut,
    loading,
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProviders;
