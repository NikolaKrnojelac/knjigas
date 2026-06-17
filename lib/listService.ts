import {
  addDoc,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "./firebase";
import { Book } from "./GoogleAPI";

export interface BookList {
  id: string;
  title: string;
  description: string;
  uid: string;
  isPrivate: boolean;
  createdAt: any;
  books: Book[];
}

export async function createList(
  uid: string,
  title: string,
  description: string,
  isPrivate: boolean,
  books: Book[] = [],
): Promise<string> {
  try {
    const ref = await addDoc(collection(db, "lists"), {
      uid,
      title,
      description,
      isPrivate,
      books,
      createdAt: new Date(),
    });
    return ref.id;
  } catch (e) {
    console.warn("createList error", e);
    return "";
  }
}

export async function getUsersLists(uid: string): Promise<BookList[]> {
  try {
    const q = query(collection(db, "lists"), where("uid", "==", uid));
    const snap = await getDocs(q);

    return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as BookList);
  } catch (e) {
    console.warn("getUsetsLists error", e);
    return [];
  }
}

export async function addBookToList(listId: string, book: Book) {
  try {
    const ref = doc(db, "lists", listId);
    await updateDoc(ref, {
      books: arrayUnion(book),
    });
  } catch (e) {
    console.warn("addBookToList error", e);
  }
}

export async function updateList(
  listId: string,
  title: string,
  description: string,
  isPrivate: boolean,
  books: Book[],
) {
  try {
    const ref = doc(db, "lists", listId);
    await updateDoc(ref, { title, description, isPrivate, books });
  } catch (e) {
    console.warn("updateList error", e);
  }
}

export async function getList(listId: string): Promise<BookList | null> {
  try {
    const ref = doc(db, "lists", listId);
    const snap = await getDoc(ref);
    if (snap.exists()) return { id: snap.id, ...snap.data() } as BookList;
    return null;
  } catch (e) {
    console.warn("getList error", e);
    return null;
  }
}

export async function deleteList(listId: string) {
  try {
    const ref = doc(db, "lists", listId);
    await deleteDoc(ref);
  } catch (e) {
    console.warn("deleeList error", e);
  }
}
