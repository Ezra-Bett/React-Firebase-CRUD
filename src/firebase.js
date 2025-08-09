// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
//import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyD8dA6sM0kwqZ5VfqxzvxSeTegY11jBv8I",
    authDomain: "react-firebase-1fc5b.firebaseapp.com",
    projectId: "react-firebase-1fc5b",
    storageBucket: "react-firebase-1fc5b.firebasestorage.app",
    messagingSenderId: "54575218699",
    appId: "1:54575218699:web:7bd1085f7089b9eda7c70e",
    measurementId: "G-NDF6WH1L0C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };