import { auth } from "@/utils/firebase/initializeApp";

export const getTokenId = async (): Promise<string> => {
  await auth.authStateReady();

  if (!auth.currentUser) throw new Error("User is not authenticated");

  return auth.currentUser.getIdToken();
};
