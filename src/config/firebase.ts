import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyD_5VooZimqX9IYkgrt92e5b4ViSioDUrI",
  authDomain: "school-bus-tracker-8b285.firebaseapp.com",
  projectId: "school-bus-tracker-8b285",
  storageBucket: "school-bus-tracker-8b285.firebasestorage.app",
  messagingSenderId: "1089088088888",
  appId: "1:1089088088888:web:e0e0e0e0e0e0e0e0e0e0e0",
  databaseURL: "https://school-bus-tracker-8b285-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);
