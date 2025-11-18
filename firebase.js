import { initializeApp, getApps } from "firebase/app";
import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyAbjcaRjZHB1fleyjmqkpzJERc4SZKQ85M",
  authDomain: "loginhomework-faa5c.firebaseapp.com",
  projectId: "loginhomework-faa5c",
  storageBucket: "loginhomework-faa5c.appspot.com", 
  messagingSenderId: "907110781036",
  appId: "1:907110781036:web:ef27175d8332d489978849",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch {
  auth = getAuth();
}

export { app, auth };
