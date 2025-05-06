import { getAuth, GoogleAuthProvider } from "firebase/auth"; // extra added from ms
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getEvn } from "./getEnv";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: getEvn("VITE_FIREBASE_API"), //added from env
  authDomain: "yt-mern-blog-eea91.firebaseapp.com",
  projectId: "yt-mern-blog-eea91",
  storageBucket: "yt-mern-blog-eea91.firebasestorage.app",
  messagingSenderId: "982370153014",
  appId: "1:982370153014:web:e9493e942401ad9bcc1e97",
  measurementId: "G-JJ5VLZXSGZ",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// extra form ms
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export { auth, provider };
