import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// ⚠️ I am keeping the KEYs in the file, just because it is a test-task.
const firebaseConfig = {
  apiKey: "AIzaSyABEJ8kHB67giPsHUml4qzrDVy1yRXCpik",
  authDomain: "forsyth-barr-bbf64.firebaseapp.com",
  projectId: "forsyth-barr-bbf64",
  storageBucket: "forsyth-barr-bbf64.firebasestorage.app",
  messagingSenderId: "482958046436",
  appId: "1:482958046436:web:08907d567cb020967be8f1",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
