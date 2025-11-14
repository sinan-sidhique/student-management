
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";  // <-- MUST ADD THIS

const firebaseConfig = {
 apiKey: "AIzaSyAjH-3ethaaZfPkpCnSLwcJZvdiat45CfY",
  authDomain: "student-app-81caa.firebaseapp.com",
  projectId: "student-app-81caa",
  storageBucket: "student-app-81caa.firebasestorage.app",
  messagingSenderId: "216766682916",
  appId: "1:216766682916:web:0c313ca3f0443164cd45b1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firestore database
export const db = getFirestore(app);
