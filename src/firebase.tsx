// firebase.tsx

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCDy1CG3ky41SPNe29E2n-Kl240hvd5jW4",
  authDomain: "test-7c1d7.firebaseapp.com",
  projectId: "test-7c1d7",
  storageBucket: "test-7c1d7.firebasestorage.app",
  messagingSenderId: "446017411578",
  appId: "1:446017411578:web:3c685929ed84079494ac43",
  measurementId: "G-2W0F8226D8"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// ✅ create auth
export const auth = getAuth(app);