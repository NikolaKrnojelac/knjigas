import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "./firebase";
import { Book } from "./GoogleAPI";

export interface AppUserProfile {
  firstName: string;
  lastName: string;
  email: string;
  bio?: string;
  createdAt: any;
  favourites?: Book[];
}

export async function getUserProfile(
  uid: string,
): Promise<AppUserProfile | null> {
  try {
    const docRef = doc(db, "users", uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return docSnap.data() as AppUserProfile;
    }
    return null;
  } catch (error) {
    console.warn("getUserProfileError", error);
    return null;
  }
}

export async function updateUserProfile(
  uid: string,
  data: Partial<AppUserProfile>,
) {
  try {
    const docRef = doc(db, "users", uid);
    await updateDoc(docRef, data);
  } catch (error) {
    console.warn("updateUserProfiileError", error);
    return null;
  }
}
