import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// This config safely reads the secret keys from your .env.local file
// and makes them available to your app without exposing them.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Initialize Firebase with your configuration
const app = initializeApp(firebaseConfig);

// Get a reference to the authentication service and export it
// so our Login page can use it.
export const auth = getAuth(app);