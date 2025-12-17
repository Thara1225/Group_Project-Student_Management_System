import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Firebase configuration
// Replace these values with your actual Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyAVltSDcsz--c0M7dg8UHz3FKVDdOsVMG0",
    authDomain: "smstore-16f19.firebaseapp.com",
    projectId: "smstore-16f19",
    storageBucket: "smstore-16f19.firebasestorage.app",
    messagingSenderId: "694613403563",
    appId: "1:694613403563:web:513d41f7b50cea83b7d4ee",
    measurementId: "G-35D48ZRXQN"
  };
  

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
