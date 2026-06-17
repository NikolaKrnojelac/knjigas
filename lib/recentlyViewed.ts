import AsyncStorage from "@react-native-async-storage/async-storage";
import { Book } from "./GoogleAPI";

const STORAGE_KEY = "recently_viewed_books";

export const addToRecentlyViewed = async (book: Book) => {
  try {
    const existing = await getRecentlyViewed();
    const filtered = existing.filter((item) => item.id !== book.id);
    const newHistory = [book, ...filtered].slice(0, 3);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
  } catch (e) {
    console.warn("addToRecentlyViewed error", e);
  }
};

export const getRecentlyViewed = async (): Promise<Book[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.warn("getRecentlyViewed error", e);
    return [];
  }
};

export const clearRecentlyViewed = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.warn("clearRecentlyViewed error", e);
  }
};
