import { initializeApp } from "firebase/app";
import { addDoc, collection, getFirestore, serverTimestamp } from "firebase/firestore";
import type { Locale } from "../i18n/translations";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const isConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

const app = isConfigured ? initializeApp(firebaseConfig) : null;
const db = app ? getFirestore(app) : null;

export interface PropertyInquiry {
  address: string;
  propertyType: string;
  units: number;
  livingArea: string;
  netColdRent: string;
  name: string;
  contact: string;
  locale: Locale;
}

export async function savePropertyInquiry(inquiry: PropertyInquiry): Promise<void> {
  if (!db) {
    throw new Error("Firebase is not configured. Add VITE_FIREBASE_* variables to .env.");
  }

  await addDoc(collection(db, "inquiries"), {
    ...inquiry,
    createdAt: serverTimestamp(),
  });
}
