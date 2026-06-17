const BASE_URL = "https://www.googleapis.com/books/v1";
const API_KEY = process.env.EXPO_PUBLIC_GOOGLE_BOOKS_API_KEY;

export interface Book {
  id: string;
  title: string;
  author: string;
  cover: string | null;
  description: string;
  rating: number | null;
  pageCount: number | null;
  publishedDate: string | null;
  categories: string[];
}

function mapBook(item: any): Book {
  const info = item.volumeInfo;
  return {
    id: item.id,
    title: info.title ?? "Unknown Title",
    author: info.authors?.[0] ?? "Unknown Author",
    cover: info.imageLinks?.thumbnail?.replace("http://", "https://") ?? null,
    description: info.description ?? "",
    rating: info.averageRating ?? null,
    pageCount: info.pageCount ?? null,
    publishedDate: info.publishedDate ?? null,
    categories: info.categories ?? [],
  };
}

const GENRES = [
  "fiction",
  "mystery",
  "thriller",
  "romance",
  "science fiction",
  "fantasy",
  "historical fiction",
  "biography",
];

function getCurrentGenre(): string {
  const now = new Date();
  const period = Math.floor(now.getTime() / (1000 * 60 * 60 * 24 * 3));
  return GENRES[period % GENRES.length];
}

let cache: { books: Book[]; timestamp: number } | null = null;
const CACHE_DURATION = 1000 * 60 * 30; // 30 minuta

export async function fetchPopularBooks(): Promise<Book[]> {
  if (cache && Date.now() - cache.timestamp < CACHE_DURATION) {
    return cache.books;
  }

  const genre = getCurrentGenre();
  try {
    const res = await fetch(
      `${BASE_URL}/volumes?q=subject:${encodeURIComponent(genre)}&orderBy=newest&maxResults=10&langRestrict=en&key=${API_KEY}`,
    );
    const data = await res.json();

    if (data.error) {
      console.warn("Google API error!", data.error.message);
      return [];
    }

    const books = (data.items ?? []).map(mapBook);
    cache = { books, timestamp: Date.now() };
    return books;
  } catch (error) {
    console.warn("Fetch failed:", error);
    return [];
  }
}

export async function searchBooks(query: string): Promise<Book[]> {
  try {
    const res = await fetch(
      `${BASE_URL}/volumes?q=${encodeURIComponent(query)}&maxResults=20&langRestrict=en&key=${API_KEY}`,
    );
    const data = await res.json();

    if (data.error) {
      console.warn("Search error!", data.error.message);
      return [];
    }

    return (data.items ?? []).map(mapBook);
  } catch (error) {
    console.warn("Search failed:", error);
    return [];
  }
}

export async function booksByAuthor(authorName: string): Promise<Book[]> {
  try {
    const res = await fetch(
      `${BASE_URL}/volumes?q=inauthor:${encodeURIComponent(authorName)}&maxResults=6&key=${API_KEY}`,
    );

    const data = await res.json();

    if (data.error) {
      console.warn("fetchBooksByAuthor error:", data.error.message);
      return [];
    }

    return (data.items ?? []).map(mapBook);
  } catch (e) {
    console.warn("Error booksByAuthor", e);
    return [];
  }
}

export async function fetchBooksByYear(year: string): Promise<Book[]> {
  try {
    const res = await fetch(
      `${BASE_URL}/volumes?q=intitle:*+publishedDate:${year}&maxResults=20&printType=books&key=${API_KEY}`,
    );
    const data = await res.json();

    if (data.error) {
      console.warn("fetchBooksByYear error:", data.error.message);
      return [];
    }

    return (data.items ?? []).map(mapBook);
  } catch (e) {
    console.warn("fetchBooksByYear error", e);
    return [];
  }
}
