// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCbmkO39Sy-6etFvaRtYY8f32B2iLgH5hI",
  authDomain: "vite-contact-f34cd.firebaseapp.com",
  projectId: "vite-contact-f34cd",
  storageBucket: "vite-contact-f34cd.firebasestorage.app",
  messagingSenderId: "1029482919367",
  appId: "1:1029482919367:web:22ec29373660f4144155e2",
  measurementId: "G-R52C719Q0X"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);