import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAr79125hnMAbZUN0SiEBkTTJLcxWX3SMI",
  authDomain: "latviancodehub.firebaseapp.com",
  projectId: "latviancodehub",
  storageBucket: "latviancodehub.appspot.com",
  messagingSenderId: "304217265485",
  appId: "1:304217265485:web:077509c0031e9d7847d304",
  measurementId: "G-MC3PXJ0MTX"
};

export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const auth = getAuth();