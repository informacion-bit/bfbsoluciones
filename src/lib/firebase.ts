
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Singleton References
let app: FirebaseApp | undefined;
let auth: Auth | undefined;

// logic to check for valid config
const isConfigured = !!firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.includes("mock_key") &&
    !!process.env.NEXT_PUBLIC_FIREBASE_API_KEY; // Ensure env is loaded

if (isConfigured) {
    try {
        app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
        auth = getAuth(app);
    } catch (e) {
        console.warn("Firebase Init Error:", e);
    }
}


export { app, auth, isConfigured };
