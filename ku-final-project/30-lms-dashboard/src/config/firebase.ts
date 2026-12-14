export const firebaseAuthUrl = import.meta.env.VITE_FIREBASE_AUTH_URL_V1;

export const firebaseCredential = {
  email: import.meta.env.VITE_EMAIL,
  password: import.meta.env.VITE_PASSWORD,
};

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: import.meta.env.VITE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_APP_ID,
  measurementId: import.meta.env.VITE_MEASUREMENT_ID,
};
