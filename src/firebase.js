// import firebase from "firebase/app"
// import "firebase/auth"
import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth";

// console.log(process.env.REACT_APP_FIREBASE_API_KEY)
// const app = firebase.initializeApp({
const app = initializeApp({
  /* apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID */
  apiKey: "AIzaSyDQ58iWeOkxWxAKTuh97MGDLxqgDcqAQTk",
  authDomain: "auth-development-a2eb6.firebaseapp.com",
  projectId: "auth-development-a2eb6",
  storageBucket: "auth-development-a2eb6.firebasestorage.app",
  messagingSenderId: "734007136697",
  appId: "1:734007136697:web:7262157eb3bc3dea04e668"
})

export const auth = getAuth(app)
export default app