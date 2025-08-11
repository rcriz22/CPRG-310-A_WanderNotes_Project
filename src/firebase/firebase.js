// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD-v6E_oVYjlLXT4sJ7MWNuCgmcnhdCy-Y",
  authDomain: "wander-notes-login.firebaseapp.com",
  projectId: "wander-notes-login",
  storageBucket: "wander-notes-login.appspot.com",
  messagingSenderId: "1084789245268",
  appId: "1:1084789245268:web:4627773235cb23b2f274c1",
  measurementId: "G-Y29FY3C8XM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const GoogleAuth = new GoogleAuthProvider();
export const db = getFirestore(app);
