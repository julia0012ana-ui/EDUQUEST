import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAreRxD3neyPB3Zr-5_xfs1wJ_HnDUitDQ",
  authDomain: "eduquest-v2-f8b06.firebaseapp.com",
  projectId: "eduquest-v2-f8b06",
  storageBucket: "eduquest-v2-f8b06.firebasestorage.app",
  messagingSenderId: "488558905857",
  appId: "1:488558905857:web:374e8689380c920588ce00",
  measurementId: "G-F3BS0NBFME"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
