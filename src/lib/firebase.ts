import type { Locale } from "../i18n/translations";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const recaptchaSiteKey = import.meta.env.VITE_FIREBASE_RECAPTCHA_SITE_KEY;

let appCheckInitialized = false;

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
  if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
    throw new Error("Firebase is not configured. Add VITE_FIREBASE_* variables to .env.");
  }

  const [{ getApp, getApps, initializeApp }, { addDoc, collection, getFirestore, serverTimestamp }] =
    await Promise.all([import("firebase/app"), import("firebase/firestore")]);

  const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

  if (recaptchaSiteKey && !appCheckInitialized) {
    const { initializeAppCheck, ReCaptchaV3Provider } = await import("firebase/app-check");
    initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(recaptchaSiteKey),
      isTokenAutoRefreshEnabled: true,
    });
    appCheckInitialized = true;
  }

  const db = getFirestore(app);

  await addDoc(collection(db, "inquiries"), {
    ...inquiry,
    createdAt: serverTimestamp(),
  });
}
