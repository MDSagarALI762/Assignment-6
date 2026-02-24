// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDhV22kxN5d9zYusRCduxMqpN-PyqUCx24",
  authDomain: "assignment-6-9e89a.firebaseapp.com",
  projectId: "assignment-6-9e89a",
  storageBucket: "assignment-6-9e89a.firebasestorage.app",
  messagingSenderId: "870800985760",
  appId: "1:870800985760:web:34e2a4750d8d507dd4c3c5",
  measurementId: "G-ZBLL3ZZLVX",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
