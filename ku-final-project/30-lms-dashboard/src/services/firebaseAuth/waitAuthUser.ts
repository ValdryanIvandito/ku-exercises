import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/utils/firebase/initializeApp";
import type { User } from "firebase/auth";

export const waitAuthUser = (): Promise<User | null> => {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(user);
    });
  });
};
