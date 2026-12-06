import type { FirebaseApp } from "firebase/app";
import type { AppCheck } from "firebase/app-check";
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

let appCheckPromise: Promise<AppCheck | null> | null = null;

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

async function getFirebaseApp(): Promise<FirebaseApp> {
  if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
    throw new Error("Firebase is not configured. Add VITE_FIREBASE_* variables to .env.");
  }

  const { getApp, getApps, initializeApp } = await import("firebase/app");
  return getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
}

export function initAppCheck(): Promise<AppCheck | null> {
  if (!recaptchaSiteKey) {
    if (import.meta.env.DEV) {
      console.warn(
        "[AppCheck] VITE_FIREBASE_RECAPTCHA_SITE_KEY is missing. Restart the Vite dev server if you recently added it to .env.",
      );
    }
    return Promise.resolve(null);
  }

  if (!appCheckPromise) {
    appCheckPromise = (async () => {
      const [app, { getToken, initializeAppCheck, ReCaptchaEnterpriseProvider }] = await Promise.all([
        getFirebaseApp(),
        import("firebase/app-check"),
      ]);

      const appCheck = initializeAppCheck(app, {
        provider: new ReCaptchaEnterpriseProvider(recaptchaSiteKey),
        isTokenAutoRefreshEnabled: false,
      });

      await getToken(appCheck);
      return appCheck;
    })().catch((error) => {
      appCheckPromise = null;
      throw error;
    });
  }

  return appCheckPromise;
}

export async function savePropertyInquiry(inquiry: PropertyInquiry): Promise<void> {
  const [app, appCheck, { addDoc, collection, getFirestore, serverTimestamp }] = await Promise.all([
    getFirebaseApp(),
    initAppCheck(),
    import("firebase/firestore"),
  ]);

  if (appCheck) {
    const { getToken } = await import("firebase/app-check");
    await getToken(appCheck);
  }

  const db = getFirestore(app);

  await addDoc(collection(db, "inquiries"), {
    ...inquiry,
    createdAt: serverTimestamp(),
  });
}
