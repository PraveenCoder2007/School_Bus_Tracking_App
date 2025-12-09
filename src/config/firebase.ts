import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD_5VooZimqX9IYkgrt92e5b4ViSioDUrI",
  authDomain: "school-bus-tracker-8b285.firebaseapp.com",
  projectId: "school-bus-tracker-8b285",
  storageBucket: "school-bus-tracker-8b285.firebasestorage.app",
  messagingSenderId: "1028169270236",
  appId: "1:1028169270236:web:cc09da8fe5e2e7eca64519",
  measurementId: "G-P42J45F7JC"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
