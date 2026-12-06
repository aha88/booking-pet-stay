import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCc8Ml7R4MbM6enbI2ZUEjTO3l5ggtD18Y",
  authDomain: "booking-pet-2e08d.firebaseapp.com",
  projectId: "booking-pet-2e08d",
  storageBucket: "booking-pet-2e08d.firebasestorage.app",
  messagingSenderId: "366899893441",
  appId: "1:366899893441:web:643af9efe1b4d86e5b7040",
  measurementId: "G-5DLN6C5L1M"
};
// Initialize Firebase app once
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);
