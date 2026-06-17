import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebase";
import { Book } from "./GoogleAPI";

export type BookStatus = "read" | "reading" | "readlist";

export interface UserBook {
  bookId: string;
  status: BookStatus;
  rating?: number;
  review?: string;
  dateAdded: any;
  book: Book;
  liked?: boolean;
}

export async function addBookToList(
  uid: string,
  book: Book,
  status: BookStatus,
) {
  try {
    const ref = doc(db, "userBooks", uid, "books", book.id);
    await setDoc(ref, {
      bookId: book.id,
      status,
      dateAdded: new Date(),
      book,
    });
  } catch (e) {
    console.warn("addBookToList error", e);
  }
}

export async function removeBookFromList(uid: string, bookId: string) {
  try {
    const ref = doc(db, "userBooks", uid, "books", bookId);
    await deleteDoc(ref);
  } catch (e) {
    console.warn("removeBookFromList error", e);
  }
}

export async function getUserBook(uid: string): Promise<UserBook[]> {
  try {
    const ref = collection(db, "userBooks", uid, "books");
    const snap = await getDocs(ref);
    return snap.docs.map((d) => d.data() as UserBook);
  } catch (e) {
    console.warn("getUserBook error", e);
    return [];
  }
}

export async function getBookStatus(
  uid: string,
  bookId: string,
): Promise<BookStatus | null> {
  try {
    const ref = doc(db, "userBooks", uid, "books", bookId);
    const snap = await getDoc(ref);
    if (snap.exists()) return snap.data().status as BookStatus;
    return null;
  } catch (e) {
    console.warn("getBooksStatus error", e);
    return null;
  }
}

export async function toggleLike(uid: string, book: Book, liked: boolean) {
  try {
    const ref = doc(db, "userBooks", uid, "books", book.id);
    await setDoc(
      ref,
      {
        bookId: book.id,
        liked,
        dateAdded: new Date(),
        book,
      },
      { merge: true },
    );
  } catch (e) {
    console.warn("toogleLike error", e);
  }
}

export async function addReview(
  uid: string,
  book: Book,
  rating: number,
  review: string,
) {
  try {
    const ref = doc(db, "userBooks", uid, "books", book.id);
    await setDoc(
      ref,
      {
        bookId: book.id,
        rating,
        review,
        dateAdded: new Date(),
        book,
      },
      { merge: true },
    );
  } catch (e) {
    console.warn("addReview error", e);
  }
}

export async function deleteReview(uid: string, bookId: string) {
  try {
    const ref = doc(db, "userBooks", uid, "books", bookId);
    await updateDoc(ref, {
      review: "",
      rating: null,
    });
  } catch (e) {
    console.warn("deleteReview error", e);
  }
}
