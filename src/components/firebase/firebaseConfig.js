// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDZ5i-d93wggfNQZ3JHzUeG0u-gFmuKhzU",
  authDomain: "vichat-fce73.firebaseapp.com",
  projectId: "vichat-fce73",
  storageBucket: "vichat-fce73.firebasestorage.app",
  messagingSenderId: "823085714593",
  appId: "1:823085714593:web:8a7ae8f8e54c241fbd74e0"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

export default firebaseConfig