import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCwnFbZpkz2gDk2B5bfz-WGMl6vDlwQ4XA",
  authDomain: "gestor-tareas-pwa-40d46.firebaseapp.com",
  projectId: "gestor-tareas-pwa-40d46",
  storageBucket: "gestor-tareas-pwa-40d46.firebasestorage.app",
  messagingSenderId: "436504298090",
  appId: "1:436504298090:web:4a0fc3927d66448f43c013",
  measurementId: "G-WEKD9Q5FQF"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);