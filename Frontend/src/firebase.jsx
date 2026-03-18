// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "morning-dispatch-a65db.firebaseapp.com",
  projectId: "morning-dispatch-a65db",
  storageBucket: "morning-dispatch-a65db.firebasestorage.app",
  messagingSenderId: "25790204037",
  appId: "1:25790204037:web:7bd18cec1490794592c1ec"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);