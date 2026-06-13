import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAhrVM-3R4c45fOIBMVDhw5zfVWWcrR_QU",
  authDomain: "isnexam.firebaseapp.com",
  projectId: "isnexam",
  storageBucket: "isnexam.firebasestorage.app",
  messagingSenderId: "713634232992",
  appId: "1:713634232992:web:13bc923ac395cd2c95e7c5",
  measurementId: "G-EPKT7YVT87"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
