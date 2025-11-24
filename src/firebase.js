import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCBfE6j0z0wzpFB7AiAP90F7U1SsN006ao",
  authDomain: "stopshopv1.firebaseapp.com",
  projectId: "stopshopv1",
  storageBucket: "stopshopv1.appspot.com",
  messagingSenderId: "1067291097699",
  appId: "1:1067291097699:web:1becca5b485d3c85fc9656",
  measurementId: "G-391HN1LZ6S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);