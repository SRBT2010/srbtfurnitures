import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAgXikdu4qprWE8pIte6zA8mGXHQgrZyV8",
  authDomain: "srbt-furniture.firebaseapp.com",
  projectId: "srbt-furniture",
  storageBucket: "srbt-furniture.firebasestorage.app",
  messagingSenderId: "956786768702",
  appId: "1:956786768702:web:aa08cf668b707fd612ca6f",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
