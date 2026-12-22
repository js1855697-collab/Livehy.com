import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDKKqKvYh-QSYvXL0HxPZ_Aeo155BgKb14",
  authDomain: "livehy-7103a.firebaseapp.com",
  projectId: "livehy-7103a",
  storageBucket: "livehy-7103a.firebasestorage.app",
  messagingSenderId: "421772001831",
  appId: "1:421772001831:web:8be4b0fb4bf92429f50402"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
