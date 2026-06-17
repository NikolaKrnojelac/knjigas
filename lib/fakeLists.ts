export interface FakeBookList {
  id: string;
  title: string;
  author: string;
  description: string;
  books: {
    id: string;
    cover: string;
  }[];
}

export const FAKE_LISTS: FakeBookList[] = [
  {
    id: "1",
    title: "Best Books of the 20th Century",
    author: "Marija",
    description:
      "Books that shaped the 20th century, from profound psychological novels to powerful social critiques. A list of works that did not just define the literature of their time, but remain equally powerful, provocative, and unforgettable today.",
    books: [
      { id: "1", cover: "https://covers.openlibrary.org/b/id/14541703-M.jpg" },
      { id: "2", cover: "https://covers.openlibrary.org/b/id/14413159-M.jpg" },
      { id: "3", cover: "https://covers.openlibrary.org/b/id/12817290-M.jpg" },
      { id: "4", cover: "https://covers.openlibrary.org/b/id/9266671-M.jpg" },
      { id: "5", cover: "https://covers.openlibrary.org/b/id/14541703-M.jpg" },
      { id: "6", cover: "https://covers.openlibrary.org/b/id/12817290-M.jpg" },
      { id: "7", cover: "https://covers.openlibrary.org/b/id/9266671-M.jpg" },
    ],
  },
  {
    id: "2",
    title: "Books by Dostoevsky",
    author: "Uroš",
    description:
      "The most essential works of Fyodor Dostoevsky—novels that explore the human psyche, moral dilemmas, and the boundaries between faith, guilt, and redemption. Books full of depth, internal struggles, and questions that resonate deeply across generations.",
    books: [
      { id: "1", cover: "https://covers.openlibrary.org/b/id/14413159-M.jpg" },
      { id: "2", cover: "https://covers.openlibrary.org/b/id/12817290-M.jpg" },
      { id: "3", cover: "https://covers.openlibrary.org/b/id/14541703-M.jpg" },
    ],
  },
];
