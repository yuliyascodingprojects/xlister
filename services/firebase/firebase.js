// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";

import { getAnalytics } from "firebase/analytics";

// TODO: Add SDKs for Firebase products that you want to use

// https://firebase.google.com/docs/web/setup#available-libraries


// Your web app's Firebase configuration

// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {

  apiKey: "AIzaSyByDfPklX8ErAUOfTXNOvSH0D5NEZmN4Js",

  authDomain: "xlister-8ccf0.firebaseapp.com",

  projectId: "xlister-8ccf0",

  storageBucket: "xlister-8ccf0.firebasestorage.app",

  messagingSenderId: "829959941558",

  appId: "1:829959941558:web:4d04667f5503cb29fc6517",

  measurementId: "G-XD936CV16F"

};


// Initialize Firebase

const app = initializeApp(firebaseConfig);

const analytics = getAnalytics(app);