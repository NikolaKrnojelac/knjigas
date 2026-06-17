import { create } from "zustand";
import { Book } from "../lib/GoogleAPI";

interface BookStore {
  selectedBook: Book | null;
  setSelectedBook: (book: Book) => void;

  pickedBooks: Book[];
  addPickedBooks: (book: Book) => void;
  clearPickedBooks: () => void;
  removePickedBook: (bookId: string) => void;

  favouriteBooks: (Book | null)[];
  addFavouriteBook: (book: Book, slot: number) => void;
  removeFavouriteBook: (slot: number) => void;
  clearFavouriteBooks: () => void;

  selectedFavouriteSlot: number | null;
  setSelectedFavouriteSlot: (slot: number | null) => void;
}

export const useBookStore = create<BookStore>((set) => ({
  selectedBook: null,
  setSelectedBook: (book) => set({ selectedBook: book }),

  pickedBooks: [],
  addPickedBooks: (book) =>
    set((state) => ({
      pickedBooks: [...state.pickedBooks.filter((b) => b.id !== book.id), book],
    })),
  clearPickedBooks: () => set({ pickedBooks: [] }),
  removePickedBook: (bookId) =>
    set((state) => ({
      pickedBooks: state.pickedBooks.filter((b) => b.id !== bookId),
    })),

  favouriteBooks: [null, null, null, null],
  addFavouriteBook: (book, slot) =>
    set((state) => {
      const newFavourites = [...state.favouriteBooks];
      newFavourites[slot] = book;
      return { favouriteBooks: newFavourites };
    }),
  removeFavouriteBook: (slot) =>
    set((state) => {
      const newFavourites = [...state.favouriteBooks];
      newFavourites[slot] = null;
      return { favouriteBooks: newFavourites };
    }),
  clearFavouriteBooks: () => set({ favouriteBooks: [null, null, null, null] }),

  selectedFavouriteSlot: null,
  setSelectedFavouriteSlot: (slot) => set({ selectedFavouriteSlot: slot }),
}));
