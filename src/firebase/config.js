import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

// Your web app's Firebase configuration
// For Firebase JS SDK v9-compat and v9
const firebaseConfig = {
  apiKey: "AIzaSyDRaECs1uPeBLkv6Rvjkr876xriuxJDfKA",
  authDomain: "mastur-b74ac.firebaseapp.com",
  projectId: "mastur-b74ac",
  storageBucket: "mastur-b74ac.firebasestorage.app",
  messagingSenderId: "707270919716",
  appId: "1:707270919716:web:5cc369d2bc545da764bab1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

export default app;
