export interface HistoryItem {
  id: string;
  type: "rated" | "reviewed";
  bookTitle: string;
  rating?: number;
  timeAgo: string;
}

export const FAKE_HISTORY: HistoryItem[] = [
  {
    id: "1",
    type: "rated",
    bookTitle: "Frankenstein",
    rating: 4,
    timeAgo: "1d",
  },
  {
    id: "2",
    type: "reviewed",
    bookTitle: "Idiot",
    timeAgo: "1w",
  },
  {
    id: "3",
    type: "rated",
    bookTitle: "1984",
    rating: 5,
    timeAgo: "2w",
  },
];
