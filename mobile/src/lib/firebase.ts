import { initializeApp, getApps, getApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getDatabase } from "firebase/database";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

// Reusing your Mission Drona configuration
const firebaseConfig = {
  apiKey: "AIzaSyCpBbjxD2-69M5zZl_5JZOPpT2uaxQgRYI",
  authDomain: "mission-drona.firebaseapp.com",
  databaseURL: "https://mission-drona-default-rtdb.firebaseio.com",
  projectId: "mission-drona",
  storageBucket: "mission-drona.firebasestorage.app",
  messagingSenderId: "54745068229",
  appId: "1:54745068229:web:19cd11359f232938eef6ac",
  measurementId: "G-XPBDTSZEXJ"
};

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Auth for React Native needs persistence
let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
  });
} catch (e) {
  // If already initialized
  auth = getAuth(app);
}

const database = getDatabase(app);

export { app, auth, database };
