
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAw0tWnqSle8r3WHYY-u081yx4k6NKWgLI",
  authDomain: "reactecom-aae16.firebaseapp.com",
  projectId: "reactecom-aae16",
  storageBucket: "reactecom-aae16.firebasestorage.app",
  messagingSenderId: "983942818024",
  appId: "1:983942818024:web:19e50bacc4b11e44a0415d",
  measurementId: "G-2FYLYZ2Z9L"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();
export default app;
