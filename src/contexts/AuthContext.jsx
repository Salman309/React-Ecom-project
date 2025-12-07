
import React, { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider, githubProvider } from "../firebase";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loadingAuthState, setLoadingAuthState] = useState(true);

  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoadingAuthState(false);
    });
    return unsubscribe;
  }, []);

  
  const registerWithEmail = (email, password, displayName) =>
    createUserWithEmailAndPassword(auth, email, password).then((res) =>
      updateProfile(res.user, { displayName })
    );

  
  const loginWithEmail = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

  
  const loginWithGoogle = () => signInWithPopup(auth, googleProvider);

  
  const loginWithGithub = () => signInWithPopup(auth, githubProvider);

  const logout = () => signOut(auth);

  const value = {
    user,
    loadingAuthState,
    registerWithEmail,
    loginWithEmail,
    loginWithGoogle,
    loginWithGithub,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
