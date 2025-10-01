// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCoU_9JP3eKJcDl9_GAtcJ7-2VV003goJU",
    authDomain: "zerostage-815c4.firebaseapp.com",
    projectId: "zerostage-815c4",
    storageBucket: "zerostage-815c4.firebasestorage.app",
    messagingSenderId: "163599705422",
    appId: "1:163599705422:web:ea5fe1529428b8ceeaea1f",
    measurementId: "G-Q4BMPYL7WL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Auth & Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();