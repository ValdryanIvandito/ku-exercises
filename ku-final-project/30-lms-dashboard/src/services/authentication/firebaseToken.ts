import {
  firebaseAuthUrl,
  firebaseConfig,
  firebaseCredential,
} from "@/config/firebase";
import type { FirebaseToken } from "@/types/authentication/FirebaseToken";

export const requestFirebaseToken = async (): Promise<FirebaseToken> => {
  const url = `${firebaseAuthUrl}${firebaseConfig.apiKey}`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: firebaseCredential.email,
      password: firebaseCredential.password,
      returnSecureToken: true,
    }),
  });

  if (!res.ok)
    throw new Error(`Firebase login failed: HTTP Status Code ${res.status}`);

  const json = await res.json();
  return json;
};
