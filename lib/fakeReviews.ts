import { Review } from "../components/BookReview";

export const FAKE_REVIEWS: Review[] = [
  {
    id: "1",
    book_title: "The Picture of Dorian Gray",
    book_author: "Oscar Wilde",
    book_cover: "https://covers.openlibrary.org/b/id/8739161-M.jpg",
    reviewText:
      "Oscar Wilde brilliantly blends philosophy, a Gothic atmosphere, and social critique, making the work highly powerful and provocative even today.",
    rating: 5,
  },
  {
    id: "2",
    book_title: "The Idiot",
    book_author: "Fyodor Dostoevsky",
    book_cover: "https://covers.openlibrary.org/b/id/8231781-M.jpg",
    reviewText:
      "A profound and emotional novel that, through Prince Myshkin, explores the clash between purity and the hypocrisy and corruption of society.",
    rating: 5,
  },
  {
    id: "3",
    book_title: "1984",
    book_author: "George Orwell",
    book_cover: "https://covers.openlibrary.org/b/id/7222246-M.jpg",
    reviewText: "Not my cup of tea.",
    rating: 2,
  },
  {
    id: "4",
    book_title: "Na Drini ćuprija",
    book_author: "Ivo Andrić",
    book_cover: "https://covers.openlibrary.org/b/id/8741575-M.jpg",
    reviewText: "Excellent.",
    rating: 5,
  },
];
