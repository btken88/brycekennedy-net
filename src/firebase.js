import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCfiezBYoh8fdMSaXadgnC3zXYi5sIH5xI",
  authDomain: "brycekennedy-net.firebaseapp.com",
  projectId: "brycekennedy-net",
  storageBucket: "brycekennedy-net.appspot.com",
  messagingSenderId: "635182932070",
  appId: "1:635182932070:web:92f349b8cfd837e1b60da7",
  measurementId: "G-DRW3N82STM",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
